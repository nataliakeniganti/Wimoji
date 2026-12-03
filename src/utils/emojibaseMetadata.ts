import rawEmojiData from 'emojibase-data/en/data.json';
import rawShortcodes from 'emojibase-data/en/shortcodes/emojibase.json';
import rawGroups from 'emojibase-data/meta/groups.json';
import { Emoji } from 'emojibase';
import { WimojiEmojibaseCategory, WimojiIconDef } from '../types/wimoji';

export type EmojibaseGroupSlug = Exclude<WimojiEmojibaseCategory, 'all'>;

export interface EmojibaseMeta {
  hexcode: string;
  emoji: string;
  label: string;
  tags: string[];
  shortcodes: string[];
  emoticons: string[];
  version?: number;
  order?: number;
  groupName?: string;
  subgroupName?: string;
  groupId?: number;
  groupSlug?: EmojibaseGroupSlug;
}

export interface EmojibaseCoverageEntry {
  emoji: string;
  hexcode: string;
  label: string;
  version?: number;
  groupName: string;
  isZwj: boolean;
}

export interface EmojibaseCoverageSummary {
  totalStandard: number;
  matchedCount: number;
  nonFlagTotal: number;
  nonFlagMatched: number;
  singleCodepointNonFlagTotal: number;
  singleCodepointNonFlagMatched: number;
  missingNonZwj: EmojibaseCoverageEntry[];
  missingZwjCount: number;
}

function normalizeChar(ch: string): string {
  return ch.replace(/[\uFE0E\uFE0F]/g, '');
}

function normalizeShortcode(sc: string): string {
  return sc.replace(/^:+|:+$/g, '').toLowerCase();
}

function formatGroupSlug(slug?: string): string | undefined {
  if (!slug) return undefined;
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' & ');
}

const META_BY_CHAR = new Map<string, EmojibaseMeta>();
const META_BY_HEX = new Map<string, EmojibaseMeta>();

const emojiDataset = rawEmojiData as Emoji[];
const shortcodeDataset = rawShortcodes as Record<string, string | string[]>;
const groupMap = rawGroups.groups as Record<string, string>;
const subgroupMap = rawGroups.subgroups as Record<string, string>;

for (const entry of emojiDataset) {
  const scRaw = shortcodeDataset[entry.hexcode];
  const shortcodes = Array.isArray(scRaw) ? scRaw : scRaw ? [scRaw] : [];
  const emoticons = Array.isArray(entry.emoticon)
    ? entry.emoticon
    : entry.emoticon
      ? [entry.emoticon]
      : [];

  const groupSlug =
    entry.group !== undefined
      ? (groupMap[String(entry.group)] as EmojibaseGroupSlug | undefined)
      : undefined;

  const meta: EmojibaseMeta = {
    hexcode: entry.hexcode,
    emoji: entry.emoji,
    label: entry.label,
    tags: entry.tags ?? [],
    shortcodes,
    emoticons,
    version: entry.version,
    order: entry.order,
    groupId: entry.group,
    groupSlug,
    groupName: entry.group !== undefined ? formatGroupSlug(groupMap[String(entry.group)]) : undefined,
    subgroupName:
      entry.subgroup !== undefined ? formatGroupSlug(subgroupMap[String(entry.subgroup)]) : undefined,
  };

  META_BY_HEX.set(entry.hexcode.toUpperCase(), meta);
  if (entry.emoji) {
    META_BY_CHAR.set(entry.emoji, meta);
    const norm = normalizeChar(entry.emoji);
    if (!META_BY_CHAR.has(norm)) {
      META_BY_CHAR.set(norm, meta);
    }
  }
}

export function getEmojibaseMeta(icon: WimojiIconDef): EmojibaseMeta | null {
  const direct = META_BY_CHAR.get(icon.char);
  if (direct) return direct;

  const norm = META_BY_CHAR.get(normalizeChar(icon.char));
  if (norm) return norm;

  const hex = icon.unicodeHex.replace(/^U\+/i, '').toUpperCase();
  return META_BY_HEX.get(hex) ?? null;
}

export function matchesEmojibaseQuery(
  icon: WimojiIconDef,
  q: string,
  qNorm: string
): boolean {
  const meta = getEmojibaseMeta(icon);
  if (!meta) return false;

  if (meta.label.toLowerCase().includes(q)) return true;
  if (meta.hexcode.toLowerCase().includes(q.replace(/^u\+/i, ''))) return true;
  if (meta.tags.some((t) => t.toLowerCase().includes(q))) return true;

  const qSc = normalizeShortcode(q);
  if (qSc && meta.shortcodes.some((sc) => sc.toLowerCase().includes(qSc))) {
    return true;
  }

  if (meta.emoticons.some((em) => em.toLowerCase() === q || em.toLowerCase() === qNorm)) {
    return true;
  }

  return false;
}

export function getEmojibaseCoverage(icons: WimojiIconDef[]): EmojibaseCoverageSummary {
  const charSet = new Set<string>();
  for (const icon of icons) {
    charSet.add(icon.char);
    charSet.add(normalizeChar(icon.char));
  }

  let matchedCount = 0;
  let nonFlagTotal = 0;
  let nonFlagMatched = 0;
  let singleCodepointNonFlagTotal = 0;
  let singleCodepointNonFlagMatched = 0;
  let missingZwjCount = 0;
  const missingNonZwj: EmojibaseCoverageEntry[] = [];

  for (const entry of emojiDataset) {
    const ch = entry.emoji;
    const isMatched = charSet.has(ch) || charSet.has(normalizeChar(ch));
    const isFlag = entry.group === 9;
    const isZwj = entry.hexcode.includes('-');

    if (isMatched) matchedCount++;

    if (!isFlag) {
      nonFlagTotal++;
      if (isMatched) nonFlagMatched++;

      if (!isZwj) {
        singleCodepointNonFlagTotal++;
        if (isMatched) singleCodepointNonFlagMatched++;
      }

      if (!isMatched) {
        if (isZwj) {
          missingZwjCount++;
        } else {
          missingNonZwj.push({
            emoji: ch,
            hexcode: entry.hexcode,
            label: entry.label,
            version: entry.version,
            groupName:
              entry.group !== undefined
                ? formatGroupSlug(groupMap[String(entry.group)]) ?? 'Other'
                : 'Other',
            isZwj: false,
          });
        }
      }
    }
  }

  return {
    totalStandard: emojiDataset.length,
    matchedCount,
    nonFlagTotal,
    nonFlagMatched,
    singleCodepointNonFlagTotal,
    singleCodepointNonFlagMatched,
    missingNonZwj,
    missingZwjCount,
  };
}

export const EMOJIBASE_GROUP_ORDER: EmojibaseGroupSlug[] = [
  'smileys-emotion',
  'people-body',
  'component',
  'animals-nature',
  'food-drink',
  'travel-places',
  'activities',
  'objects',
  'symbols',
  'flags',
  'extras-unicode',
];

const GROUP_RANK: Record<EmojibaseGroupSlug, number> = {
  'smileys-emotion': 0,
  'people-body': 1,
  component: 2,
  'animals-nature': 3,
  'food-drink': 4,
  'travel-places': 5,
  activities: 6,
  objects: 7,
  symbols: 8,
  flags: 9,
  'extras-unicode': 10,
};

export function resolveEmojibaseCategory(icon: WimojiIconDef): EmojibaseGroupSlug {
  const meta = getEmojibaseMeta(icon);
  if (meta?.groupSlug) {
    return meta.groupSlug;
  }

  // Non-RGI emojis (custom ZWJs like chair-facing-right, PUA/extra Unicode symbols,
  // and standalone regional indicator letters with group === undefined) live in Extras-Unicode.
  return 'extras-unicode';
}

export function sortAndCategorizeWithEmojibase(icons: WimojiIconDef[]): WimojiIconDef[] {
  const decorated = icons.map((icon, index) => {
    const category = resolveEmojibaseCategory(icon);
    const meta = getEmojibaseMeta(icon);
    const groupRank = GROUP_RANK[category];
    const hasOrder = meta?.order !== undefined;
    const order = meta?.order ?? (icon.char.codePointAt(0) ?? 0x10ffff) + 1_000_000;

    return {
      icon: {
        ...icon,
        category,
      },
      groupRank,
      hasOrder,
      order,
      index,
    };
  });

  decorated.sort((a, b) => {
    if (a.groupRank !== b.groupRank) return a.groupRank - b.groupRank;
    if (a.hasOrder !== b.hasOrder) return a.hasOrder ? -1 : 1;
    if (a.order !== b.order) return a.order - b.order;
    return a.index - b.index;
  });

  return decorated.map((item) => item.icon);
}
