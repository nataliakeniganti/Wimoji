import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

// ---- Shared helpers for full-body person emoji, drawn in a 32x32 box ----
type PersonLayer = { d: string; kind: 'shirt' | 'skin' | 'hair' | 'pants' | 'mark' | 'item'; w?: number; fill?: string };

const personCircle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const personEllipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy} A${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
// Swept hair from the 🧑 head (centre 16,17, radii 8.6 x 9.2), scaled onto this head
const personHair = (cx: number, cy: number, rx: number, ry: number) => {
  const u = rx / 8.6;
  const v = ry / 9.2;
  const m = (x: number, y: number) => `${(cx + (x - 16) * u).toFixed(2)} ${(cy + (y - 17) * v).toFixed(2)}`;
  return `M${m(7.8, 16.4)} C${m(6.8, 9.6)} ${m(10.8, 5.4)} ${m(16, 5.4)} C${m(21.2, 5.4)} ${m(25.2, 9.6)} ${m(24.2, 16.4)} C${m(23, 13.6)} ${m(20.8, 11.8)} ${m(18.4, 10.4)} C${m(16, 13)} ${m(11.6, 14.6)} ${m(7.8, 16.4)} Z`;
};

const renderPerson = (
  opts: { style?: string; strokeWidth?: number },
  layers: PersonLayer[],
  features: (ink: string, mouthFill: string, o?: boolean, s?: boolean, d?: boolean, c?: any) => string,
  id: string,
  hairColor = '#78350F',
) => {
  const c = resolveColors(opts as any, { fillPrimary: '#FB8C00', fillSecondary: '#FFCA28', stroke: '#1E293B' });
  const badge = getBadgeMarkup(opts as any);
  const sw = opts.strokeWidth ?? 2;
  const o = opts.style === 'outline';
  const d = opts.style === 'duotone';
  const s = opts.style === 'silhouette';
  const t = o ? Math.max(1.2, sw * 0.75) : 1.1;
  const colorOf = (k: PersonLayer['kind'], fill?: string) =>
    s
      ? c.primary
      : fill && !d
      ? fill
      : k === 'shirt'
      ? c.primary
      : k === 'skin'
      ? d ? c.secondary : '#FFCA28'
      : k === 'pants'
      ? d ? c.secondary : '#455A64'
      : k === 'mark'
      ? d ? c.secondary : '#94A3B8'
      : k === 'item'
      ? d ? c.secondary : '#94A3B8'
      : d ? c.primary : hairColor;
  const cover = (l: PersonLayer) =>
    l.kind === 'mark'
      ? ''
      : l.w
      ? `<path d="${l.d}" fill="none" stroke="#000" stroke-width="${l.w + t}" />`
      : `<path d="${l.d}" fill="#000" stroke="#000" stroke-width="${t}" />`;
  const draw = (l: PersonLayer) => {
    if (l.kind === 'mark') {
      return `<path d="${l.d}" fill="none" stroke="${o ? c.stroke : colorOf('mark', l.fill)}" stroke-width="${l.w}" />`;
    }
    if (o) {
      return l.w
        ? `<path d="${l.d}" fill="none" stroke="${c.stroke}" stroke-width="${l.w + t}" />`
        : `<path d="${l.d}" fill="none" stroke="${c.stroke}" stroke-width="${t}" />`;
    }
    const col = colorOf(l.kind, l.fill);
    if (s) {
      return l.w
        ? `<path d="${l.d}" fill="none" stroke="#FFFFFF" stroke-width="${l.w + 1.6}" /><path d="${l.d}" fill="none" stroke="${col}" stroke-width="${l.w}" />`
        : `<path d="${l.d}" fill="${col}" stroke="#FFFFFF" stroke-width="0.9" />`;
    }
    return l.w
      ? `<path d="${l.d}" fill="none" stroke="${c.stroke}" stroke-width="${l.w + 2 * t}" /><path d="${l.d}" fill="none" stroke="${col}" stroke-width="${l.w}" />`
      : `<path d="${l.d}" fill="${col}" stroke="${c.stroke}" stroke-width="${t}" />`;
  };
  const body = layers
    .map((l, i) => {
      const later = layers.slice(i + 1).map(cover).join('');
      const hole = o && l.w ? `<path d="${l.d}" fill="none" stroke="#000" stroke-width="${Math.max(0.5, l.w - t)}" />` : '';
      if (!o || (!later && !hole)) return draw(l);
      return `<mask id="${id}-${i}" maskUnits="userSpaceOnUse" x="-8" y="-8" width="48" height="48"><rect x="-8" y="-8" width="48" height="48" fill="#fff" />${later}${hole}</mask><g mask="url(#${id}-${i})">${draw(l)}</g>`;
    })
    .join('\n        ');
  const ink = o ? c.stroke : s ? '#FFFFFF' : '#37474F';
  const mouthFill = o ? 'none' : s ? '#FFFFFF' : '#7F1D1D';
  return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        ${body}
        ${features(ink, mouthFill, o, s, d, c)}
      </g>`;
};

const personEyes = (ink: string, pts: Array<[number, number]>, r = 0.9) =>
  pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ink}" stroke="none" />`).join('');
const personLine = (ink: string, d: string, w = 1.2) => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${w}" />`;

// ---- Full-body building blocks: tube limbs, shoes, hands and a head with swept hair ----
type Pt = [number, number];
const poly = (pts: Pt[]) => 'M' + pts.map((p) => `${p[0]} ${p[1]}`).join(' L');
const tube = (kind: PersonLayer['kind'], pts: Pt[], w: number, fill?: string): PersonLayer => ({ d: poly(pts), kind, w, fill });
const hand = (p: Pt, r = 1.6): PersonLayer => ({ d: personCircle(p[0], p[1], r), kind: 'skin' });
const shoe = (p: Pt, dir = 1): PersonLayer => ({ d: personEllipse(p[0] + dir * 0.9, p[1], 2.1, 1.1), kind: 'item', fill: '#5D4037' });
// shoulder -> elbow (sleeve) -> hand (bare forearm)
const armOf = (sh: Pt, el: Pt, hd: Pt): PersonLayer[] => [
  tube('skin', [el, hd], 2.6),
  tube('shirt', [sh, el], 3.4),
  hand(hd),
];
// hip -> knee -> foot in long trousers with a shoe
const legOf = (hip: Pt, kn: Pt, ft: Pt, dir = 1): PersonLayer[] => [tube('pants', [hip, kn, ft], 3.6), shoe(ft, dir)];
const headOf = (cx: number, cy: number, rx = 3.5, ry = 3.8): PersonLayer[] => [
  { d: personEllipse(cx, cy, rx, ry), kind: 'skin' },
  { d: personHair(cx, cy, rx, ry), kind: 'hair' },
];
// Eyes and a smile on a head looking slightly towards dir (-1 left, 0 front, 1 right)
const faceAt = (ink: string, cx: number, cy: number, dir = 0, sc = 1) => {
  const ex = cx + dir * 0.9 * sc;
  return (
    personEyes(ink, [[ex - 1.3 * sc, cy + 0.3 * sc], [ex + 1.3 * sc, cy + 0.3 * sc]], 0.75 * sc) +
    personLine(ink, `M${ex - 1 * sc} ${cy + 1.9 * sc} C${ex - 0.4 * sc} ${cy + 2.6 * sc} ${ex + 0.4 * sc} ${cy + 2.6 * sc} ${ex + 1 * sc} ${cy + 1.9 * sc}`, 0.8)
  );
};

export const transportSignsIcons: WimojiIconDef[] = [
  {
    id: 'prohibited',
    char: '🚫',
    name: 'Prohibited',
    unicodeHex: 'U+1F6AB',
    category: 'warnings',
    tags: ['prohibited', 'no entry', 'forbidden', 'banned', 'not allowed', 'stop', 'restricted', 'slash', '🚫'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth * 1.2}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="16" r="11" />
          <line x1="8.2" y1="8.2" x2="23.8" y2="23.8" />
        </g>`;
      }
      return `${badge}<g>
        <circle cx="16" cy="16" r="11" fill="none" stroke="${c.primary}" stroke-width="3" />
        <line x1="8.2" y1="8.2" x2="23.8" y2="23.8" stroke="${c.primary}" stroke-width="3" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'cigarette',
    char: '🚬',
    name: 'Cigarette',
    unicodeHex: 'U+1F6AC',
    category: 'objects-places',
    tags: ['cigarette', 'smoke', 'smoking', 'tobacco', 'nicotine', 'ash', 'cigar', '🚬'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F8FAFC', fillSecondary: '#D97706', fillAccent: '#EF4444', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="4" y="17" width="22" height="6" rx="1" />
          <line x1="10" y1="17" x2="10" y2="23" />
          <!-- Smoke Curls -->
          <path d="M26 17c1-3-1-6 2-9s-1-4 1-5" />
          <path d="M28 20c2-2 1-5 3-7" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Rising Smoke Trails -->
        <path d="M26 17c1-3-1-6 2-9s-1-4 1-5" stroke="#94A3B8" stroke-width="1.8" fill="none" />
        <path d="M28 20c2-2 1-5 3-7" stroke="#CBD5E1" stroke-width="1.5" fill="none" />
        <!-- Orange Amber Filter Tip -->
        <rect x="4" y="17" width="6" height="6" rx="1" fill="${c.secondary}" stroke="#B45309" stroke-width="0.8" />
        <!-- White Paper Roll Body -->
        <rect x="10" y="17" width="14" height="6" fill="${c.primary}" stroke="#CBD5E1" stroke-width="0.8" />
        <!-- Burning Red Ember & Grey Ash Tip -->
        <rect x="24" y="17" width="1.5" height="6" fill="${c.accent}" />
        <rect x="25.5" y="17" width="1.5" height="6" rx="0.5" fill="#64748B" />
      </g>`;
    },
  },
  {
    id: 'no-smoking',
    char: '🚭',
    name: 'No Smoking',
    unicodeHex: 'U+1F6AD',
    category: 'warnings',
    tags: ['no smoking', 'smoke-free', 'cigarette', 'banned', 'prohibited', 'health', 'sign', '🚭'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#64748B', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Cigarette -->
          <rect x="7" y="14" width="18" height="4" rx="0.5" />
          <line x1="11" y1="14" x2="11" y2="18" />
          <!-- Prohibition Circle and Slash -->
          <circle cx="16" cy="16" r="11" />
          <line x1="8.2" y1="8.2" x2="23.8" y2="23.8" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Cigarette Silhouette Behind -->
        <rect x="7" y="14" width="4.5" height="4" rx="0.5" fill="#D97706" />
        <rect x="11.5" y="14" width="11" height="4" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="0.6" />
        <rect x="22.5" y="14" width="2" height="4" fill="#DC2626" />
        <!-- Red Prohibition Ring and Slash -->
        <circle cx="16" cy="16" r="11" fill="none" stroke="${c.primary}" stroke-width="2.8" />
        <line x1="8.2" y1="8.2" x2="23.8" y2="23.8" stroke="${c.primary}" stroke-width="2.8" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'litter-in-bin-sign',
    char: '🚮',
    name: 'Litter in Bin Sign',
    unicodeHex: 'U+1F6AE',
    category: 'warnings',
    tags: ['litter in bin', 'trash', 'recycle', 'garbage', 'waste', 'clean', 'tidy', 'public', '🚮'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F8FAFC', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <circle cx="11" cy="8.6" r="${o ? 1.6 : 1.9}" fill="${o ? 'none' : ink}" stroke="${o ? ink : 'none'}" stroke-width="${o ? sw : 0}" />
        <g stroke="${ink}" stroke-width="${o ? sw : 1.9}" fill="none">
          <path d="M11 12.4v5.1l2.8 6.8" />
          <path d="M11 17.5l-2.8 6.8" />
          <path d="M11 13.7l3.6-0.9 2.6 1.7" />
        </g>
        <rect x="19.9" y="15.4" width="2" height="2" rx="0.35" transform="rotate(25 20.9 16.4)" fill="${ink}" stroke="none" />
        ${o
          ? `<path d="M18.1 19.6h5.8l-0.8 4.8h-4.2z" fill="none" stroke="${ink}" stroke-width="${sw}" />`
          : `<path d="M17.9 19.3h6.2l-1 6h-4.2z" fill="${ink}" stroke="none" />`}
      </g>`;
    },
  },
  {
    id: 'do-not-litter',
    char: '🚯',
    name: 'Do Not Litter',
    unicodeHex: 'U+1F6AF',
    category: 'warnings',
    tags: ['do not litter', 'no littering', 'trash', 'waste', 'prohibited', 'clean', 'keep clean', '🚯'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Person & Trash -->
          <circle cx="11" cy="9" r="1.8" />
          <path d="M11 11v5l2 5" />
          <path d="M11 16l-2 5" />
          <path d="M11 13l4-1 3 3" />
          <circle cx="18" cy="18" r="0.8" />
          <circle cx="20" cy="20" r="0.8" />
          <!-- Prohibition -->
          <circle cx="16" cy="16" r="11" />
          <line x1="8.2" y1="8.2" x2="23.8" y2="23.8" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Person Pictogram Dropping Trash -->
        <g stroke="#334155" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="11" cy="9" r="1.8" fill="#334155" stroke="none" />
          <path d="M11 11v5l2 5" />
          <path d="M11 16l-2 5" />
          <path d="M11 13l4-1 3 3" />
          <circle cx="18.5" cy="17.5" r="0.9" fill="#334155" stroke="none" />
          <circle cx="21" cy="19.5" r="0.9" fill="#334155" stroke="none" />
        </g>
        <!-- Red Prohibition Ring and Slash -->
        <circle cx="16" cy="16" r="11" fill="none" stroke="${c.primary}" stroke-width="2.8" />
        <line x1="8.2" y1="8.2" x2="23.8" y2="23.8" stroke="${c.primary}" stroke-width="2.8" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'potable-water',
    char: '🚰',
    name: 'Potable Water',
    unicodeHex: 'U+1F6B0',
    category: 'warnings',
    tags: ['potable water', 'drinking water', 'tap', 'faucet', 'fresh', 'glass', 'drink', '🚰'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F8FAFC', fillAccent: '#BAE6FD', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      const waterCol = o ? 'none' : (opts.style === 'silhouette' ? '#FFFFFF' : c.accent);
      const drop = 'M19.5 15.5c0 0-1.4 1.8-1.4 2.7a1.4 1.4 0 0 0 2.8 0c0-.9-1.4-2.7-1.4-2.7z';
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <path d="M7.5 10.2h9a3 3 0 0 1 3 3M10 6.9h5M12.5 6.9v3.3" stroke="${ink}" stroke-width="${o ? sw : 2}" fill="none" />
        <path d="${drop}" fill="${waterCol}" stroke="${o ? ink : 'none'}" stroke-width="${o ? Math.min(sw, 1.4) : 0}" />
        ${o
          ? `<line x1="15.8" y1="23.9" x2="23.2" y2="23.9" stroke="${ink}" stroke-width="${Math.min(sw, 1.4)}" />`
          : `<polygon points="15.6,23.9 23.4,23.9 22.8,26.4 16.2,26.4" fill="${waterCol}" stroke="none" />`}
        <polygon points="15,21.4 24,21.4 22.8,26.4 16.2,26.4" fill="none" stroke="${ink}" stroke-width="${o ? sw : 1.7}" />
      </g>`;
    },
  },
  {
    id: 'non-potable-water',
    char: '🚱',
    name: 'Non-Potable Water',
    unicodeHex: 'U+1F6B1',
    category: 'warnings',
    tags: ['non potable water', 'do not drink', 'unsafe water', 'tap', 'faucet', 'prohibited', 'sign', '🚱'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      const drop = 'M19 16.4c0 0-1.3 1.8-1.3 2.7a1.3 1.3 0 0 0 2.6 0c0-.9-1.3-2.7-1.3-2.7z';
      const fit = 'translate(16 16) scale(0.8) translate(-15.75 -17.15)';
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="16" r="12.3" />
          <g transform="${fit}">
            <path d="M8 11h8a3 3 0 0 1 3 3v1.5M10 7.5h5M12.5 7.5V11" />
            <path d="${drop}" />
            <polygon points="15,22 23,22 21.8,26.8 16.2,26.8" />
          </g>
          <line x1="7.3" y1="7.3" x2="24.7" y2="24.7" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Faucet and glass, scaled to sit inside the ring -->
        <g transform="${fit}" fill="none" stroke="#475569" stroke-width="2">
          <path d="M8 11h8a3 3 0 0 1 3 3v1.5M10 7.5h5M12.5 7.5V11" />
          <path d="${drop}" fill="#38BDF8" stroke="none" />
          <polygon points="15,22 23,22 21.8,26.8 16.2,26.8" stroke-width="1.8" />
        </g>
        <!-- Red prohibition ring and slash -->
        <circle cx="16" cy="16" r="12.3" fill="none" stroke="${c.primary}" stroke-width="2.6" />
        <line x1="7.3" y1="7.3" x2="24.7" y2="24.7" stroke="${c.primary}" stroke-width="2.6" />
      </g>`;
    },
  },
  {
    id: 'no-bicycles',
    char: '🚳',
    name: 'No Bicycles',
    unicodeHex: 'U+1F6B3',
    category: 'warnings',
    tags: ['no bicycles', 'no bikes', 'banned', 'prohibited', 'cycling', 'sign', 'traffic', '🚳'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Bike -->
          <circle cx="9" cy="19" r="3.5" />
          <circle cx="23" cy="19" r="3.5" />
          <polyline points="9,19 14,19 18,12 12,12 9,19" />
          <line x1="18" y1="12" x2="23" y2="19" />
          <!-- Prohibition -->
          <circle cx="16" cy="16" r="11" />
          <line x1="8.2" y1="8.2" x2="23.8" y2="23.8" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Bicycle Silhouette Behind -->
        <g stroke="#334155" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="9" cy="19" r="3.5" />
          <circle cx="23" cy="19" r="3.5" />
          <polyline points="9,19 14,19 18,13 12,13 9,19" />
          <line x1="18" y1="13" x2="23" y2="19" />
          <line x1="18" y1="13" x2="19" y2="10" />
        </g>
        <!-- Red Prohibition Ring and Slash -->
        <circle cx="16" cy="16" r="11" fill="none" stroke="${c.primary}" stroke-width="2.8" />
        <line x1="8.2" y1="8.2" x2="23.8" y2="23.8" stroke="${c.primary}" stroke-width="2.8" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'no-pedestrians',
    char: '🚷',
    name: 'No Pedestrians',
    unicodeHex: 'U+1F6B7',
    category: 'warnings',
    tags: ['no pedestrians', 'no walking', 'prohibited', 'restricted', 'pedestrian', 'danger', 'sign', '🚷'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="9" r="2" />
          <path d="M16 11v5l3 5" />
          <path d="M16 16l-3 5" />
          <path d="M16 13l3 2" />
          <path d="M16 13l-3 2" />
          <circle cx="16" cy="16" r="11" />
          <line x1="8.2" y1="8.2" x2="23.8" y2="23.8" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Walking Figure Behind -->
        <g stroke="#334155" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="9" r="2" fill="#334155" stroke="none" />
          <path d="M16 11v5l3 5" />
          <path d="M16 16l-3 5" />
          <path d="M16 13l3 2" />
          <path d="M16 13l-3 2" />
        </g>
        <!-- Red Prohibition Ring and Slash -->
        <circle cx="16" cy="16" r="11" fill="none" stroke="${c.primary}" stroke-width="2.8" />
        <line x1="8.2" y1="8.2" x2="23.8" y2="23.8" stroke="${c.primary}" stroke-width="2.8" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'children-crossing',
    char: '🚸',
    name: 'Children Crossing',
    unicodeHex: 'U+1F6B8',
    category: 'warnings',
    tags: ['children crossing', 'school zone', 'caution', 'warning', 'pedestrian', 'kids', 'road sign', '🚸'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#1E293B', stroke: '#B45309' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Diamond Caution Sign -->
          <polygon points="16,2 30,16 16,30 2,16" />
          <!-- Adult Stick Figure -->
          <circle cx="13" cy="10" r="1.5" />
          <path d="M13 12v5l2 5" />
          <path d="M13 17l-2 5" />
          <path d="M13 14l4 2" />
          <!-- Child Stick Figure -->
          <circle cx="20" cy="14" r="1.2" />
          <path d="M20 15.5v3.5l1.5 3" />
          <path d="M20 19l-1.5 3" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Amber / Yellow Warning Diamond -->
        <polygon points="16,2 30,16 16,30 2,16" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <!-- Black Silhouettes of Adult & Child Walking Hand-in-Hand -->
        <circle cx="13" cy="10" r="1.8" fill="${c.secondary}" />
        <path d="M13 12v5l2 5" stroke="${c.secondary}" stroke-width="1.8" fill="none" />
        <path d="M13 17l-2 5" stroke="${c.secondary}" stroke-width="1.8" fill="none" />
        <path d="M13 14.5l4 2.5" stroke="${c.secondary}" stroke-width="1.8" fill="none" />
        <circle cx="20" cy="14" r="1.3" fill="${c.secondary}" />
        <path d="M20 15.5v3.5l1.5 3" stroke="${c.secondary}" stroke-width="1.5" fill="none" />
        <path d="M20 19l-1.5 3" stroke="${c.secondary}" stroke-width="1.5" fill="none" />
      </g>`;
    },
  },
  {
    id: 'mens-room',
    char: '🚹',
    name: "Men's Room",
    unicodeHex: 'U+1F6B9',
    category: 'warnings',
    tags: ['mens room', 'male', 'man', 'restroom', 'bathroom', 'toilet', 'sign', 'blue', '🚹'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F8FAFC', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        ${o
          ? `<g stroke="${ink}" stroke-width="${sw}" fill="none">
              <circle cx="16" cy="9" r="2.2" />
              <path d="M12 13h8v6h-2v6h-4v-6h-2z" />
            </g>`
          : `<circle cx="16" cy="8.5" r="2.5" fill="${ink}" />
            <path d="M12.5 12.5h7c0.8 0 1.5 0.7 1.5 1.5v4.5c0 0.6-0.4 1-1 1h-1v5.5c0 0.6-0.4 1-1 1h-2c-0.6 0-1-0.4-1-1V19.5h-1c-0.6 0-1-0.4-1-1V14c0-0.8 0.7-1.5 1.5-1.5z" fill="${ink}" />`}
      </g>`;
    },
  },
  {
    id: 'womens-room',
    char: '🚺',
    name: "Women's Room",
    unicodeHex: 'U+1F6BA',
    category: 'warnings',
    tags: ['womens room', 'female', 'woman', 'restroom', 'bathroom', 'toilet', 'sign', 'dress', '🚺'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#DB2777', fillSecondary: '#F8FAFC', stroke: '#9D174D' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        ${o
          ? `<g stroke="${ink}" stroke-width="${sw}" fill="none">
              <circle cx="16" cy="9" r="2.2" />
              <polygon points="14,13 18,13 21,21 11,21" />
              <line x1="14" y1="21" x2="14" y2="26" />
              <line x1="18" y1="21" x2="18" y2="26" />
            </g>`
          : `<circle cx="16" cy="8.5" r="2.5" fill="${ink}" />
            <path d="M14 12.5h4c0.8 0 1.4 0.5 1.6 1.2l2.2 7c0.2 0.8-0.4 1.5-1.2 1.5H11.4c-0.8 0-1.4-0.7-1.2-1.5l2.2-7c0.2-0.7 0.8-1.2 1.6-1.2z" fill="${ink}" />
            <rect x="13.2" y="22.2" width="2" height="4" rx="0.5" fill="${ink}" />
            <rect x="16.8" y="22.2" width="2" height="4" rx="0.5" fill="${ink}" />`}
      </g>`;
    },
  },
  {
    id: 'restroom',
    char: '🚻',
    name: 'Restroom',
    unicodeHex: 'U+1F6BB',
    category: 'warnings',
    tags: ['restroom', 'wc', 'toilet', 'washroom', 'unisex', 'public', 'bathroom', 'sign', '🚻'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F8FAFC', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        ${o
          ? `<g stroke="${ink}" stroke-width="${sw}" fill="none">
              <circle cx="10" cy="8" r="1.8" />
              <path d="M7 12h6v5h-1.5v6h-3v-6H7z" />
              <line x1="16" y1="6" x2="16" y2="26" />
              <circle cx="22" cy="8" r="1.8" />
              <polygon points="20.5,12 23.5,12 25.5,19 18.5,19" />
              <line x1="20.5" y1="19" x2="20.5" y2="23" />
              <line x1="23.5" y1="19" x2="23.5" y2="23" />
            </g>`
          : `<line x1="16" y1="6" x2="16" y2="26" stroke="${ink}" stroke-width="1" opacity="0.6" />
            <circle cx="10" cy="8.5" r="1.8" fill="${ink}" />
            <path d="M7.5 12h5c0.5 0 1 0.5 1 1v4h-1v5.5h-1.8V17h-1.4v5.5H7.5V13c0-0.5 0.5-1 1-1z" fill="${ink}" />
            <circle cx="22" cy="8.5" r="1.8" fill="${ink}" />
            <polygon points="20.5,12 23.5,12 25.5,19 18.5,19" fill="${ink}" />
            <rect x="19.8" y="19" width="1.5" height="3.5" rx="0.3" fill="${ink}" />
            <rect x="22.7" y="19" width="1.5" height="3.5" rx="0.3" fill="${ink}" />`}
      </g>`;
    },
  },
  {
    id: 'baby-symbol',
    char: '🚼',
    name: 'Baby Symbol',
    unicodeHex: 'U+1F6BC',
    category: 'warnings',
    tags: ['baby symbol', 'infant', 'child', 'nursery', 'changing room', 'stroller', 'diaper', 'sign', '🚼'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F8FAFC', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        ${o
          ? `<g stroke="${ink}" stroke-width="${sw}" fill="none">
              <circle cx="12" cy="11" r="2.5" />
              <path d="M14 13l4 3 4-2" />
              <path d="M18 16v5l-3 3" />
            </g>`
          : `<g stroke="${ink}" stroke-width="2.2" fill="none">
              <circle cx="11.5" cy="11" r="2.8" fill="${ink}" stroke="none" />
              <path d="M13.5 13.5l4 3.5 4-2" />
              <path d="M17.5 17v4.5l-3.5 2.5" />
              <path d="M14 15l2 3" />
            </g>`}
      </g>`;
    },
  },
  {
    id: 'toilet',
    char: '🚽',
    name: 'Toilet',
    unicodeHex: 'U+1F6BD',
    category: 'objects-places',
    tags: ['toilet', 'commode', 'restroom', 'bathroom', 'flush', 'plumbing', 'porcelain', 'wc', '🚽'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F8FAFC', fillSecondary: '#64748B', fillAccent: '#38BDF8', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Water Tank -->
          <rect x="6" y="5" width="7" height="11" rx="1.5" />
          <circle cx="9.5" cy="7.5" r="0.8" />
          <!-- Seat Bowl -->
          <path d="M13 14h11c1.5 0 3 1.5 3 4s-3 6-7 6h-7" />
          <!-- Pedestal Base -->
          <path d="M13 24v4h7v-4" />
          <line x1="11" y1="28" x2="22" y2="28" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Ceramic Water Cistern Tank -->
        <rect x="6" y="5" width="7.5" height="11" rx="1.8" fill="${c.primary}" stroke="#94A3B8" stroke-width="1.2" />
        <!-- Chrome Flush Push Button -->
        <circle cx="9.7" cy="7.5" r="1.2" fill="#E2E8F0" stroke="#64748B" stroke-width="0.8" />
        <!-- Toilet Base Pedestal -->
        <path d="M13 23v4.5h6.5V23" fill="${c.primary}" stroke="#94A3B8" stroke-width="1" />
        <line x1="11" y1="27.5" x2="21.5" y2="27.5" stroke="#64748B" stroke-width="1.5" />
        <!-- Toilet Seat & Oval Bowl -->
        <path d="M13 14h10.5c2 0 3.5 1.8 3.5 4.5s-3 5.5-7 5.5h-7V14z" fill="${c.primary}" stroke="#94A3B8" stroke-width="1.2" />
        <ellipse cx="19" cy="16.5" rx="5.5" ry="2" fill="${c.accent}" opacity="0.7" />
      </g>`;
    },
  },
  {
    id: 'water-closet',
    char: '🚾',
    name: 'Water Closet',
    unicodeHex: 'U+1F6BE',
    category: 'warnings',
    tags: ['water closet', 'wc', 'toilet', 'restroom', 'bathroom', 'sign', 'blue', 'badge', '🚾'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g>
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <text x="16" y="20.5" text-anchor="middle" fill="${ink}" font-family="sans-serif" font-weight="bold" font-size="11.5">WC</text>
      </g>`;
    },
  },
  {
    id: 'shower',
    char: '🚿',
    name: 'Shower',
    unicodeHex: 'U+1F6BF',
    category: 'objects-places',
    tags: ['shower', 'bath', 'water', 'wash', 'clean', 'hygiene', 'bathroom', 'spray', 'droplets', '🚿'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#64748B', fillSecondary: '#38BDF8', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const pipe = 'M6 28V8a4 4 0 0 1 4-4h10v3.5';
      const head = 'M14 7.5h12l-2.2 3.5h-7.6z';
      const drops = 'M15 15.5l-.8 3M20 15.5v3M25 15.5l.8 3M17.5 21.5l-.8 3M22.5 21.5l.8 3M15 27l-.5 1.5M20 27v1.5M25 27l.5 1.5';
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${pipe}" />
          <path d="${head}" />
          <path d="${drops}" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Wall pipe and arm -->
        <path d="${pipe}" stroke="${c.primary}" stroke-width="2.5" fill="none" />
        <!-- Shower head -->
        <path d="${head}" fill="${c.primary}" stroke="#334155" stroke-width="1" />
        <!-- Spray -->
        <path d="${drops}" stroke="${c.secondary}" stroke-width="1.8" fill="none" />
      </g>`;
    },
  },
  {
    id: 'person-taking-bath',
    char: '🛀',
    name: 'Person Taking Bath',
    unicodeHex: 'U+1F6C0',
    category: 'objects-places',
    tags: ['person taking bath', 'bath', 'bather', 'tub', 'relax', 'wash', 'clean', 'hotel', 'spa', '🛀'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F8FAFC', fillAccent: '#38BDF8', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      // Bather (head, shoulders, raised knee), clipped at the tub rim so the tub itself stays exactly as before
      const layers: PersonLayer[] = [
        { d: 'M6.2 18 C6.4 13.8 8.2 12.8 11 12.8 C13.8 12.8 15.6 13.8 15.8 18 Z', kind: 'skin' },
        tube('skin', [[14.6, 14.4], [17.8, 16.6]], 2.4),
        { d: 'M18.2 18 C18.6 13.4 24.6 13.4 25 18 Z', kind: 'skin' },
        ...headOf(11, 9, 3.4, 3.7),
      ];
      const person = renderPerson(opts, layers, (ink) => faceAt(ink, 11, 9.2, 0.6, 0.9), 'bath')
        .replace(/^.*?<g stroke-linecap/s, '<g stroke-linecap');
      const clip = '<clipPath id="bath-clip"><rect x="0" y="0" width="32" height="17" /></clipPath>';
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Shower Pipe -->
          <path d="M26 17V6c0-1.5-1-2.5-2.5-2.5h-4" />
          ${clip}<g clip-path="url(#bath-clip)">${person}</g>
          <!-- Bathtub Hull -->
          <path d="M4 17h24v4c0 4-3 7-7 7H11c-4 0-7-3-7-7v-4z" />
          <!-- Bubbles -->
          <circle cx="16" cy="14" r="1" />
          <circle cx="19" cy="13" r="1.5" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Shower Fixture Tube on Right -->
        <path d="M26 18V6c0-1.8-1.5-3-3.2-3h-4" stroke="#94A3B8" stroke-width="2" fill="none" />
        <polygon points="18.8,3 17,5 19.5,7 21,5" fill="#64748B" />
        ${clip}<g clip-path="url(#bath-clip)">${person}</g>
        <!-- Bathtub Hull -->
        <path d="M4 17h24v4c0 4.5-3.5 7.5-7.5 7.5h-9C7.5 28.5 4 25 4 21v-4z" fill="${c.secondary}" stroke="#94A3B8" stroke-width="1.2" />
        <!-- Suds & Water Bubbles -->
        <ellipse cx="16" cy="17" rx="9" ry="2" fill="${c.accent}" opacity="0.8" />
        <circle cx="16" cy="14" r="1.3" fill="#BAE6FD" />
        <circle cx="19.5" cy="13.5" r="1.8" fill="#BAE6FD" />
      </g>`;
    },
  },
  {
    id: 'bathtub',
    char: '🛁',
    name: 'Bathtub',
    unicodeHex: 'U+1F6C1',
    category: 'objects-places',
    tags: ['bathtub', 'tub', 'clawfoot', 'bathroom', 'wash', 'clean', 'hygiene', 'hotel', '🛁'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F8FAFC', fillSecondary: '#64748B', fillAccent: '#38BDF8', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Bathtub Basin -->
          <path d="M3 15h26v4c0 5-4 8-9 8H12c-5 0-9-3-9-8v-4z" />
          <!-- Claw Feet -->
          <line x1="8" y1="27" x2="6" y2="30" />
          <line x1="24" y1="27" x2="26" y2="30" />
          <!-- Mixer Tap & Shower Head -->
          <path d="M6 15V8c0-1.5 1.5-2.5 3-2.5h2" />
          <line x1="11" y1="5.5" x2="13" y2="8" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Chrome Shower Head & Mixer Faucet -->
        <path d="M6 15V7.5C6 5.5 7.5 4 9.5 4h2.5" stroke="${c.secondary}" stroke-width="2" fill="none" />
        <polygon points="12,4 14,7 16,5.5 14,2.5" fill="#475569" />
        <!-- Clawfoot Legs -->
        <path d="M8 26.5l-2.5 3.5h2" stroke="#475569" stroke-width="1.8" fill="none" />
        <path d="M24 26.5l2.5 3.5h-2" stroke="#475569" stroke-width="1.8" fill="none" />
        <!-- Bathtub Porcelain Basin -->
        <path d="M3 15h26v4c0 5-4 8.5-9 8.5H12c-5 0-9-3.5-9-8.5v-4z" fill="${c.primary}" stroke="#94A3B8" stroke-width="1.2" />
        <!-- Water Fill Rim -->
        <ellipse cx="16" cy="16.5" rx="10.5" ry="2" fill="${c.accent}" opacity="0.6" />
      </g>`;
    },
  },
  {
    id: 'passport-control',
    char: '🛂',
    name: 'Passport Control',
    unicodeHex: 'U+1F6C2',
    category: 'warnings',
    tags: ['passport control', 'border officer', 'stop', 'passport', 'immigration', 'border', 'travel', 'airport', '🛂'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F8FAFC', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      const glyph = 'M16.8 25C16.8 24.9 18.6 22.9 20.7 20.4L24.5 16L24.5 20.4L24.5 24.7L24.4 24.9L24.2 25.1L20.5 25.1C17.4 25.1 16.8 25.1 16.8 25ZM15.4 21.5L15.4 18.6L11.9 18.5L8.4 18.5L8.1 18.3C7.3 17.7 7.4 16.7 8.2 16.1L8.4 16L15.5 16L22.6 16L22.4 16.2C22.3 16.3 20.7 18.1 18.9 20.3C17.1 22.4 15.6 24.2 15.5 24.3C15.4 24.4 15.4 24 15.4 21.5ZM19 15.1C17.5 14.6 16.5 13.1 16.7 11.7L16.8 11.3L20 11.3L23.2 11.3L23.2 11.7C23.5 13.9 21.1 15.9 19 15.1ZM7.7 14.4L7.6 14.2L7.6 11.3L7.6 8.4L7.7 8.3C8 8 12.3 8 12.6 8.3C12.7 8.5 12.7 8.5 12.7 11.4L12.7 14.2L12.5 14.4L12.4 14.6L10.1 14.6L7.9 14.6L7.7 14.4ZM10.8 11.8C11.3 11.6 11.5 10.9 11.4 10.4C11.1 9.4 9.9 9.1 9.2 9.8C8.2 10.8 9.5 12.5 10.8 11.8ZM14.2 10.6C13.8 10.3 14.2 10 15.5 9.4L16.7 8.9L16.7 8.1C16.7 6.9 16.8 6.8 18.8 7.3C20.9 7.8 22.5 8.1 23.7 8.1C24.5 8.1 24.5 8.2 24.5 9.4C24.5 10.3 24.5 10.3 24.3 10.5L24.1 10.7L19.2 10.7C15.5 10.7 14.2 10.7 14.2 10.6Z';
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <path d="${glyph}" fill="${ink}" fill-rule="evenodd" />
      </g>`;
    },
  },
  {
    id: 'customs',
    char: '🛃',
    name: 'Customs',
    unicodeHex: 'U+1F6C3',
    category: 'warnings',
    tags: ['customs', 'border officer', 'open suitcase', 'border', 'inspection', 'airport', 'luggage', 'baggage', 'travel', '🛃'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F8FAFC', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      const glyph = 'M47.00 230.88C38.84 227.63 36.00 221.74 36.00 208.05L36.00 197.00L27.75 196.94C11.27 196.82 6.28 194.87 2.25 186.98C-1.17 180.29 -1.28 106.27 2.12 99.25C5.90 91.44 10.24 89.50 23.92 89.50L35.50 89.50L35.76 143.25L36.02 197.00L89.61 197.00L143.21 197.00L142.85 208.75C142.43 222.62 140.75 226.49 133.65 229.93C129.53 231.92 127.85 232.00 89.43 231.94C65.48 231.90 48.50 231.48 47.00 230.88ZM161.00 214.50L161.00 197.00L205.50 197.00L250.00 197.00L250.00 214.50L250.00 232.00L205.50 232.00L161.00 232.00L161.00 214.50ZM172.00 178.41C172.00 178.09 187.99 157.84 207.54 133.41C242.07 90.27 243.18 89.00 246.54 89.00L250.00 89.00L250.00 134.00L250.00 179.00L211.00 179.00C189.55 179.00 172.00 178.74 172.00 178.41ZM97.30 173.04C92.62 170.19 90.61 166.54 90.69 161.05C90.79 154.44 91.02 154.10 115.35 124.51C136.59 98.68 141.36 93.93 149.00 90.96C153.08 89.37 221.47 88.21 220.86 89.74C220.66 90.23 207.22 106.98 191.00 126.98L161.50 163.34L161.00 137.10L160.50 110.85L139.50 137.67C127.95 152.42 116.96 166.20 115.08 168.31C108.95 175.15 103.25 176.67 97.30 173.04ZM194.51 68.98C184.00 63.60 178.60 54.56 179.17 43.30L179.54 36.00L170.27 36.00C165.17 36.00 161.00 35.78 161.00 35.51C161.00 35.24 163.74 31.17 167.08 26.47L173.16 17.92L168.33 10.94C165.67 7.10 162.88 3.07 162.13 1.98C160.77 0.02 161.09 -0.00 196.38 -0.00L232.00 0.00L231.99 24.25C231.99 50.75 231.53 53.84 226.68 60.20C219.20 70.00 204.39 74.04 194.51 68.98Z';
      const place = 'translate(7 7.65) scale(0.0723)';
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <path transform="${place}" d="${glyph}" fill="${ink}" fill-rule="evenodd" />
      </g>`;
    },
  },
  {
    id: 'baggage-claim',
    char: '🛄',
    name: 'Baggage Claim',
    unicodeHex: 'U+1F6C4',
    category: 'warnings',
    tags: ['baggage claim', 'luggage', 'suitcase', 'airport', 'carousel', 'arrival', 'terminal', 'travel', '🛄'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F8FAFC', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        ${o
          ? `<g stroke="${ink}" stroke-width="${sw}" fill="none">
              <rect x="8" y="11" width="16" height="12" rx="2" />
              <path d="M13 11V8h6v3" />
              <line x1="8" y1="17" x2="24" y2="17" />
              <circle cx="11" cy="25.5" r="1" />
              <circle cx="16" cy="25.5" r="1" />
              <circle cx="21" cy="25.5" r="1" />
            </g>`
          : `<path d="M13 11V8c0-0.6 0.5-1 1-1h4c0.6 0 1 0.4 1 1v3" stroke="${ink}" stroke-width="1.8" fill="none" />
            <rect x="8" y="11" width="16" height="11.5" rx="2.5" fill="${ink}" />
            <line x1="8" y1="16.5" x2="24" y2="16.5" stroke="${c.primary}" stroke-width="1.2" />
            <circle cx="10.5" cy="25" r="1.3" fill="${ink}" />
            <circle cx="16" cy="25" r="1.3" fill="${ink}" />
            <circle cx="21.5" cy="25" r="1.3" fill="${ink}" />`}
      </g>`;
    },
  },
  {
    id: 'left-luggage',
    char: '🛅',
    name: 'Left Luggage',
    unicodeHex: 'U+1F6C5',
    category: 'warnings',
    tags: ['left luggage', 'baggage storage', 'locker', 'key', 'storage', 'suitcase', 'terminal', 'station', '🛅'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F8FAFC', fillAccent: '#FBBF24', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      const keyCol = o ? ink : (opts.style === 'silhouette' ? '#FFFFFF' : c.accent);
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        ${o
          ? `<g stroke="${ink}" stroke-width="${sw}" fill="none">
              <rect x="7" y="14" width="13" height="10" rx="1.5" />
              <path d="M11 14v-2h5v2" />
              <circle cx="22" cy="11" r="2.5" />
              <line x1="22" y1="13.5" x2="22" y2="21" />
              <line x1="22" y1="17" x2="24" y2="17" />
              <line x1="22" y1="20" x2="24" y2="20" />
            </g>`
          : `<path d="M10.5 14v-2c0-0.5 0.5-1 1-1h4c0.5 0 1 0.5 1 1v2" stroke="${ink}" stroke-width="1.5" fill="none" />
            <rect x="6.5" y="14" width="13.5" height="10.5" rx="2" fill="${ink}" />
            <line x1="6.5" y1="19" x2="20" y2="19" stroke="${c.primary}" stroke-width="1.2" />
            <g stroke="${keyCol}" stroke-width="1.8" fill="none">
              <circle cx="22" cy="11" r="2.5" fill="${keyCol}" stroke="none" />
              <circle cx="22" cy="11" r="1.2" fill="${c.primary}" stroke="none" />
              <line x1="22" y1="13.5" x2="22" y2="21.5" />
              <line x1="22" y1="17.5" x2="24.5" y2="17.5" />
              <line x1="22" y1="20.5" x2="24.5" y2="20.5" />
            </g>`}
      </g>`;
    },
  },
  {
    id: 'stop-sign',
    char: '🛑',
    name: 'Stop Sign',
    unicodeHex: 'U+1F6D1',
    category: 'warnings',
    tags: ['stop sign', 'stop', 'octagonal', 'red sign', 'halt', 'traffic', 'danger', 'road sign', '🛑'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#DC2626', fillSecondary: '#F8FAFC', stroke: '#991B1B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <polygon points="10,3 22,3 29,10 29,22 22,29 10,29 3,22 3,10" />
          <!-- Inner Border -->
          <polygon points="11,5 21,5 27,11 27,21 21,27 11,27 5,21 5,11" />
          <!-- Text STOP -->
          <path d="M8 15h3v2H8v2h3" />
          <line x1="13" y1="15" x2="17" y2="15" />
          <line x1="15" y1="15" x2="15" y2="19" />
          <rect x="18" y="15" width="3" height="4" rx="0.5" />
          <path d="M22 15h3v2h-3v2" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Red Octagon -->
        <polygon points="10,3 22,3 29,10 29,22 22,29 10,29 3,22 3,10" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <!-- White Inner Octagonal Border -->
        <polygon points="10.8,5.2 21.2,5.2 27,11 27,21 21.2,26.8 10.8,26.8 5,21 5,11" fill="none" stroke="${c.secondary}" stroke-width="1.2" />
        <!-- STOP Lettering -->
        <g stroke="${c.secondary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- S -->
          <path d="M10.5 13.5h-2c-0.6 0-1 0.4-1 1v0.5c0 0.5 0.4 1 1 1h1c0.6 0 1 0.5 1 1V19c0 0.6-0.4 1-1 1h-2" />
          <!-- T -->
          <line x1="12" y1="13.5" x2="16" y2="13.5" />
          <line x1="14" y1="13.5" x2="14" y2="20" />
          <!-- O -->
          <rect x="17.5" y="13.5" width="3" height="6.5" rx="1" />
          <!-- P -->
          <path d="M22 20v-6.5h2.5c0.8 0 1.5 0.7 1.5 1.5s-0.7 1.5-1.5 1.5H22" />
        </g>
      </g>`;
    },
  },
  {
    id: 'shopping-cart',
    char: '🛒',
    name: 'Shopping Cart',
    unicodeHex: 'U+1F6D2',
    category: 'objects-places',
    tags: ['shopping cart', 'trolley', 'cart', 'supermarket', 'store', 'buy', 'purchase', 'ecommerce', '🛒'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#2563EB', fillSecondary: '#1E293B', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="10" cy="26" r="2" />
          <circle cx="23" cy="26" r="2" />
          <path d="M3 6h4l3 14h14l3-10H8" />
          <line x1="12" y1="14" x2="22" y2="14" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Wheels with Hubcaps -->
        <circle cx="10" cy="25.5" r="2.2" fill="${c.secondary}" stroke="#94A3B8" stroke-width="0.8" />
        <circle cx="23" cy="25.5" r="2.2" fill="${c.secondary}" stroke="#94A3B8" stroke-width="0.8" />
        <!-- Metal Chassis & Basket Frame -->
        <g stroke="${c.primary}" stroke-width="2.2" fill="none">
          <path d="M3 6h4.5l3.5 14h13.5l3-10.5H9" />
          <!-- Inner Basket Wire Grid -->
          <line x1="11" y1="14" x2="24" y2="14" stroke-width="1.4" />
          <line x1="15" y1="10" x2="16.5" y2="19" stroke-width="1.4" />
          <line x1="20" y1="10" x2="21" y2="19" stroke-width="1.4" />
        </g>
      </g>`;
    },
  },
  {
    id: 'motorway',
    char: '🛣',
    name: 'Motorway',
    unicodeHex: 'U+1F6E3',
    category: 'objects-places',
    tags: ['motorway', 'highway', 'freeway', 'road', 'interstate', 'drive', 'asphalt', 'navigation', '🛣'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#334155', fillSecondary: '#15803D', fillAccent: '#FACC15', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-motorway-clip-${opts.style}`;

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <defs>
            <clipPath id="${clipId}">
              <rect x="3" y="3" width="26" height="26" rx="4.5" />
            </clipPath>
          </defs>
          <g clip-path="url(#${clipId})">
            <!-- Horizon & Rolling Hills -->
            <path d="M3 15.2 Q10 12.2 16 13.8 Q22 12.0 29 14.8" stroke-width="${fine}" />
            <!-- Perspective Highway -->
            <polygon points="12.8,13.5 19.2,13.5 28.5,29 3.5,29" />
            <!-- Overhead Gantry Sign -->
            <line x1="8.8" y1="8.8" x2="8.8" y2="17.5" stroke-width="${fine}" />
            <line x1="23.2" y1="8.8" x2="23.2" y2="17.5" stroke-width="${fine}" />
            <rect x="7" y="4.2" width="18" height="4.8" rx="0.9" />
            <path d="M9.5 6.6 H15.2 M18.0 6.6 H22.5" stroke-width="${fine}" />
            <!-- Dashed Center Line -->
            <line x1="16" y1="14.8" x2="16" y2="17.4" stroke-width="${fine}" />
            <line x1="16" y1="20.0" x2="16" y2="23.4" stroke-width="${fine}" />
            <line x1="16" y1="25.8" x2="16" y2="29" stroke-width="${fine}" />
          </g>
          <rect x="3" y="3" width="26" height="26" rx="4.5" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <defs>
            <clipPath id="${clipId}">
              <rect x="3" y="3" width="26" height="26" rx="4.5" />
            </clipPath>
          </defs>
          <rect x="3" y="3" width="26" height="26" rx="4.5" fill="${c.primary}" />
          <g clip-path="url(#${clipId})">
            <path d="M3 13.5 H29 V3 H3 Z" fill="#FFFFFF" opacity="0.22" />
            <polygon points="12.8,13.5 19.2,13.5 28.5,29 3.5,29" fill="${c.primary}" stroke="#FFFFFF" stroke-width="1.0" />
            <g stroke="#FFFFFF" stroke-linecap="round">
              <line x1="16" y1="15.0" x2="16" y2="17.6" stroke-width="1.0" />
              <line x1="16" y1="20.2" x2="16" y2="23.5" stroke-width="1.4" />
              <line x1="16" y1="25.8" x2="16" y2="29.0" stroke-width="1.8" />
            </g>
            <line x1="8.8" y1="8.8" x2="8.8" y2="17.5" stroke="#FFFFFF" stroke-width="1.2" />
            <line x1="23.2" y1="8.8" x2="23.2" y2="17.5" stroke="#FFFFFF" stroke-width="1.2" />
            <rect x="7" y="4.2" width="18" height="4.8" rx="0.9" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
            <path d="M9.5 6.6 H15.2 M18.0 6.6 H22.5" stroke="#FFFFFF" stroke-width="1.1" />
          </g>
        </g>`;
      }

      const skyFill = isDuotone ? c.secondary : '#BAE6FD';
      const hillBack = isDuotone ? c.secondary : '#4ADE80';
      const hillFront = isDuotone ? c.primary : '#22C55E';
      const roadFill = isDuotone ? c.primary : c.primary;
      const signFill = isDuotone ? c.stroke : c.secondary;
      const dividerCol = isDuotone ? '#F8FAFC' : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <rect x="3" y="3" width="26" height="26" rx="4.5" />
          </clipPath>
        </defs>
        <g clip-path="url(#${clipId})">
          <!-- Sky & Countryside Hills -->
          <rect x="3" y="3" width="26" height="26" fill="${skyFill}" fill-opacity="${isDuotone ? '0.35' : '1'}" />
          <path d="M3 14.5 Q9.5 11.2 16 13.5 Q22.5 11.4 29 14.2 V29 H3 Z" fill="${hillBack}" fill-opacity="${isDuotone ? '0.45' : '1'}" />
          <path d="M3 16.0 Q9 14.2 14.5 15.2 L17.5 15.2 Q23 14.0 29 15.8 V29 H3 Z" fill="${hillFront}" fill-opacity="${isDuotone ? '0.6' : '1'}" />
          <!-- Asphalt Motorway Surface -->
          <polygon points="12.8,13.5 19.2,13.5 28.5,29 3.5,29" fill="${roadFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
          <!-- White Road Shoulder Edge Stripes & Guardrails -->
          <line x1="13.2" y1="13.8" x2="5.0" y2="29" stroke="#F8FAFC" stroke-width="0.95" />
          <line x1="18.8" y1="13.8" x2="27.0" y2="29" stroke="#F8FAFC" stroke-width="0.95" />
          <line x1="12.3" y1="14.5" x2="3.2" y2="27.8" stroke="#94A3B8" stroke-width="0.85" />
          <line x1="19.7" y1="14.5" x2="28.8" y2="27.8" stroke="#94A3B8" stroke-width="0.85" />
          <!-- Perspective Dashed Center Divider -->
          <line x1="16" y1="14.8" x2="16" y2="17.4" stroke="${dividerCol}" stroke-width="1.0" />
          <line x1="16" y1="20.0" x2="16" y2="23.4" stroke="${dividerCol}" stroke-width="1.4" />
          <line x1="16" y1="25.8" x2="16" y2="29.0" stroke="${dividerCol}" stroke-width="1.9" />
          <!-- Steel Overhead Gantry Posts & Green Highway Sign -->
          <line x1="8.8" y1="8.8" x2="8.8" y2="18.2" stroke="#64748B" stroke-width="1.35" />
          <line x1="23.2" y1="8.8" x2="23.2" y2="18.2" stroke="#64748B" stroke-width="1.35" />
          <rect x="7" y="4.2" width="18" height="4.8" rx="0.9" fill="${signFill}" stroke="#064E3B" stroke-width="0.65" />
          <path d="M9.5 6.6 H15.2 M18.0 6.6 H22.5" stroke="#FFFFFF" stroke-width="1.15" />
        </g>
        <rect x="3" y="3" width="26" height="26" rx="4.5" fill="none" stroke="${c.stroke}" stroke-width="0.75" opacity="0.35" />
      </g>`;
    },
  },
  {
    id: 'railway-track',
    char: '🛤',
    name: 'Railway Track',
    unicodeHex: 'U+1F6E4',
    category: 'objects-places',
    tags: ['railway track', 'train tracks', 'rails', 'sleepers', 'ties', 'railroad', 'transit', '🛤'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#64748B', fillSecondary: '#78350F', fillAccent: '#22C55E', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-railway-clip-${opts.style}`;

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <defs>
            <clipPath id="${clipId}">
              <rect x="3" y="3" width="26" height="26" rx="4.5" />
            </clipPath>
          </defs>
          <g clip-path="url(#${clipId})">
            <!-- Countryside Horizon & Ballast Edges -->
            <path d="M3 10.2 Q9.5 8.4 16 9.8 Q22.5 8.2 29 10.0" stroke-width="${fine}" />
            <line x1="12.5" y1="9.6" x2="3.5" y2="29" stroke-width="${fine}" />
            <line x1="19.5" y1="9.6" x2="28.5" y2="29" stroke-width="${fine}" />
            <!-- Perspective Wooden Cross Ties (Sleepers) -->
            <g stroke-width="${fine}">
              <line x1="12.6" y1="11.2" x2="19.4" y2="11.2" />
              <line x1="11.4" y1="14.0" x2="20.6" y2="14.0" />
              <line x1="10.0" y1="17.2" x2="22.0" y2="17.2" />
              <line x1="8.4" y1="20.8" x2="23.6" y2="20.8" />
              <line x1="6.8" y1="24.6" x2="25.2" y2="24.6" />
              <line x1="5.0" y1="28.2" x2="27.0" y2="28.2" />
            </g>
            <!-- Converging Steel Rails -->
            <line x1="13.8" y1="9.6" x2="7.2" y2="29" />
            <line x1="18.2" y1="9.6" x2="24.8" y2="29" />
          </g>
          <rect x="3" y="3" width="26" height="26" rx="4.5" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <defs>
            <clipPath id="${clipId}">
              <rect x="3" y="3" width="26" height="26" rx="4.5" />
            </clipPath>
          </defs>
          <rect x="3" y="3" width="26" height="26" rx="4.5" fill="${c.primary}" />
          <g clip-path="url(#${clipId})">
            <rect x="3" y="3" width="26" height="6.8" fill="#FFFFFF" opacity="0.22" />
            <polygon points="12.5,9.6 19.5,9.6 28.5,29 3.5,29" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
            <g stroke="#FFFFFF" stroke-linecap="round">
              <line x1="12.6" y1="11.2" x2="19.4" y2="11.2" stroke-width="1.0" />
              <line x1="11.4" y1="14.0" x2="20.6" y2="14.0" stroke-width="1.2" />
              <line x1="10.0" y1="17.2" x2="22.0" y2="17.2" stroke-width="1.4" />
              <line x1="8.4" y1="20.8" x2="23.6" y2="20.8" stroke-width="1.6" />
              <line x1="6.8" y1="24.6" x2="25.2" y2="24.6" stroke-width="1.8" />
              <line x1="5.0" y1="28.2" x2="27.0" y2="28.2" stroke-width="2.0" />
            </g>
            <line x1="13.8" y1="9.6" x2="7.2" y2="29" stroke="#FFFFFF" stroke-width="2.4" />
            <line x1="18.2" y1="9.6" x2="24.8" y2="29" stroke="#FFFFFF" stroke-width="2.4" />
            <line x1="13.8" y1="9.6" x2="7.2" y2="29" stroke="${c.primary}" stroke-width="1.1" />
            <line x1="18.2" y1="9.6" x2="24.8" y2="29" stroke="${c.primary}" stroke-width="1.1" />
          </g>
        </g>`;
      }

      const skyFill = isDuotone ? c.secondary : '#BAE6FD';
      const meadowFill = isDuotone ? c.accent : '#4ADE80';
      const meadowDeep = isDuotone ? c.primary : '#16A34A';
      const ballastFill = isDuotone ? c.secondary : '#E2E8F0';
      const sleeperCol = isDuotone ? c.stroke : c.secondary;
      const railCol = c.primary;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <rect x="3" y="3" width="26" height="26" rx="4.5" />
          </clipPath>
        </defs>
        <g clip-path="url(#${clipId})">
          <!-- Sky & Lush Countryside Embankment -->
          <rect x="3" y="3" width="26" height="26" fill="${skyFill}" fill-opacity="${isDuotone ? '0.35' : '1'}" />
          <path d="M3 9.5 Q9.5 7.4 16 9.2 Q22.5 7.6 29 9.5 V29 H3 Z" fill="${meadowFill}" fill-opacity="${isDuotone ? '0.45' : '1'}" />
          <path d="M3 13.5 Q9 12.0 13.5 13.2 L18.5 13.2 Q23 12.0 29 13.5 V29 H3 Z" fill="${meadowDeep}" fill-opacity="${isDuotone ? '0.55' : '0.85'}" />
          <!-- Gravel Ballast Track Bed -->
          <polygon points="12.2,9.4 19.8,9.4 28.5,29 3.5,29" fill="${ballastFill}" stroke="#94A3B8" stroke-width="0.6" />
          <!-- Perspective Wooden Cross Ties (Sleepers) -->
          <g stroke="${sleeperCol}">
            <line x1="12.6" y1="11.2" x2="19.4" y2="11.2" stroke-width="1.2" />
            <line x1="11.4" y1="14.0" x2="20.6" y2="14.0" stroke-width="1.5" />
            <line x1="10.0" y1="17.2" x2="22.0" y2="17.2" stroke-width="1.8" />
            <line x1="8.4" y1="20.8" x2="23.6" y2="20.8" stroke-width="2.1" />
            <line x1="6.8" y1="24.6" x2="25.2" y2="24.6" stroke-width="2.4" />
            <line x1="5.0" y1="28.2" x2="27.0" y2="28.2" stroke-width="2.7" />
          </g>
          <!-- Twin Converging Steel Rails with Bright Top Edge -->
          <line x1="13.8" y1="9.6" x2="7.2" y2="29" stroke="${railCol}" stroke-width="2.2" />
          <line x1="18.2" y1="9.6" x2="24.8" y2="29" stroke="${railCol}" stroke-width="2.2" />
          <line x1="13.8" y1="9.6" x2="7.2" y2="29" stroke="#F1F5F9" stroke-width="0.7" opacity="0.8" />
          <line x1="18.2" y1="9.6" x2="24.8" y2="29" stroke="#F1F5F9" stroke-width="0.7" opacity="0.8" />
        </g>
        <rect x="3" y="3" width="26" height="26" rx="4.5" fill="none" stroke="${c.stroke}" stroke-width="0.75" opacity="0.35" />
      </g>`;
    },
  },
  {
    id: 'triangle-with-rounded-corners',
    char: '🛆',
    name: 'Triangle with Rounded Corners',
    unicodeHex: 'U+1F6C6',
    category: 'warnings',
    tags: ['triangle with rounded corners', 'triangle', 'caution', 'warning', 'sign', 'rounded triangle', 'amber', '🛆'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#0F172A', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M16 4.5L28 25.5a2.5 2.5 0 0 1-2.2 3.7H6.2a2.5 2.5 0 0 1-2.2-3.7L16 4.5z" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <path d="M16 4.5L28 25.5a2.5 2.5 0 0 1-2.2 3.7H6.2a2.5 2.5 0 0 1-2.2-3.7L16 4.5z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <path d="M16 11v7" stroke="${c.secondary}" stroke-width="2.2" stroke-linecap="round" />
        <circle cx="16" cy="22.5" r="1.3" fill="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'prohibited-sign',
    char: '🛇',
    name: 'Prohibited Sign',
    unicodeHex: 'U+1F6C7',
    category: 'warnings',
    tags: ['prohibited sign', 'prohibited', 'no', 'forbidden', 'ban', 'circle slash', 'circle backslash', 'not allowed', 'warning', '🛇'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#FFFFFF', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth * 1.2}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="16" r="12" />
          <line x1="7.5" y1="7.5" x2="24.5" y2="24.5" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <circle cx="16" cy="16" r="12" fill="${c.secondary}" stroke="${c.primary}" stroke-width="3" />
        <line x1="7.5" y1="7.5" x2="24.5" y2="24.5" stroke="${c.primary}" stroke-width="3" />
      </g>`;
    },
  },
  {
    id: 'circled-information-source',
    char: '🛈',
    name: 'Circled Information Source',
    unicodeHex: 'U+1F6C8',
    category: 'warnings',
    tags: ['circled information source', 'information', 'info', 'i', 'help', 'sign', 'blue', 'guide', '🛈'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F8FAFC', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="16" r="12" />
          <circle cx="16" cy="10" r="1.3" fill="${c.stroke}" />
          <path d="M14.5 14.5h2.5v7h1.5v1.8h-5v-1.8h1v-5.2h-1z" fill="${c.stroke}" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <circle cx="16" cy="16" r="12" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <circle cx="16" cy="10" r="1.6" fill="${c.secondary}" />
        <path d="M14.5 14.5h2.5v7h1.5v1.8h-5v-1.8h1v-5.2h-1z" fill="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'boys-symbol',
    char: '🛉',
    name: 'Boys Symbol',
    unicodeHex: 'U+1F6C9',
    category: 'warnings',
    tags: ['boys symbol', 'boy', 'boys', 'male', 'child', 'blue', 'sign', 'restroom', '🛉'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F8FAFC', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="4" y="4" width="24" height="24" rx="6" />
          <circle cx="16" cy="8.5" r="2.2" />
          <path d="M12.5 12.5h7c0.8 0 1.5 0.7 1.5 1.5v4.5c0 0.6-0.4 1-1 1h-1v5.5c0 0.6-0.4 1-1 1h-2c-0.6 0-1-0.4-1-1V19.5h-1c-0.6 0-1-0.4-1-1V14c0-0.8 0.7-1.5 1.5-1.5z" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Blue Square Badge -->
        <rect x="4" y="4" width="24" height="24" rx="6" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0" />
        <!-- White Male Stick Figure Silhouette -->
        <circle cx="16" cy="8.5" r="2.5" fill="${c.secondary}" />
        <path d="M12.5 12.5h7c0.8 0 1.5 0.7 1.5 1.5v4.5c0 0.6-0.4 1-1 1h-1v5.5c0 0.6-0.4 1-1 1h-2c-0.6 0-1-0.4-1-1V19.5h-1c-0.6 0-1-0.4-1-1V14c0-0.8 0.7-1.5 1.5-1.5z" fill="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'girls-symbol',
    char: '🛊',
    name: 'Girls Symbol',
    unicodeHex: 'U+1F6CA',
    category: 'warnings',
    tags: ['girls symbol', 'girl', 'girls', 'female', 'child', 'dress', 'pink', 'sign', 'restroom', '🛊'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#DB2777', fillSecondary: '#F8FAFC', stroke: '#9D174D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="4" y="4" width="24" height="24" rx="6" />
          <circle cx="16" cy="8.5" r="2.2" />
          <polygon points="14,12.5 18,12.5 21,20.5 11,20.5" />
          <line x1="14" y1="21" x2="14" y2="26" />
          <line x1="18" y1="21" x2="18" y2="26" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Pink/Purple Square Badge -->
        <rect x="4" y="4" width="24" height="24" rx="6" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0" />
        <!-- White Female Dress Silhouette -->
        <circle cx="16" cy="8.5" r="2.5" fill="${c.secondary}" />
        <path d="M14 12.5h4c0.8 0 1.4 0.5 1.6 1.2l2.2 7c0.2 0.8-0.4 1.5-1.2 1.5H11.4c-0.8 0-1.4-0.7-1.2-1.5l2.2-7c0.2-0.7 0.8-1.2 1.6-1.2z" fill="${c.secondary}" />
        <rect x="13.2" y="22.2" width="2" height="4" rx="0.5" fill="${c.secondary}" />
        <rect x="16.8" y="22.2" width="2" height="4" rx="0.5" fill="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'hindu-temple',
    char: '🛕',
    name: 'Hindu Temple',
    unicodeHex: 'U+1F6D5',
    category: 'objects-places',
    tags: ['hindu temple', 'mandir', 'temple', 'hinduism', 'shikhara', 'religion', 'worship', 'prayer', 'building', '🛕'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EA580C', fillSecondary: '#FDE047', stroke: '#C2410C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M16 2v4m0 0h4l-1.5 2 1.5 2h-4" />
          <path d="M16 8c-3 4-4 8-4 12h8c0-4-1-8-4-12z" />
          <path d="M6 20h20v8H6z" />
          <path d="M13 28v-5h6v5" />
          <line x1="4" y1="28" x2="28" y2="28" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Steps Base -->
        <rect x="3" y="27" width="26" height="2.5" rx="0.5" fill="#B45309" stroke="${c.stroke}" stroke-width="0.8" />
        <!-- Mandapa Base Wall -->
        <rect x="5.5" y="19" width="21" height="8.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <!-- Main Sanctum Shikhara Tower -->
        <path d="M16 6.5C13.5 10.5 12 15 11.5 19h9c-.5-4-2-8.5-4.5-12.5z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <path d="M16 9c-1.5 3-2.5 6.5-2.8 10h5.6c-.3-3.5-1.3-7-2.8-10z" fill="#F97316" />
        <!-- Shikhara Horizontal Ribs (Amalaka) -->
        <line x1="13.2" y1="12" x2="18.8" y2="12" stroke="${c.secondary}" stroke-width="1" />
        <line x1="12.2" y1="15.5" x2="19.8" y2="15.5" stroke="${c.secondary}" stroke-width="1" />
        <!-- Kalasha Finial -->
        <circle cx="16" cy="5.5" r="1.5" fill="${c.secondary}" stroke="${c.stroke}" stroke-width="0.7" />
        <!-- Saffron Sacred Flag -->
        <line x1="16" y1="5.5" x2="16" y2="2" stroke="${c.stroke}" stroke-width="1" />
        <polygon points="16,2 21,3.5 16,5" fill="#EF4444" />
        <!-- Arched Entrance Sanctum -->
        <path d="M13.5 27.5v-4.5c0-1.4 1.1-2.5 2.5-2.5s2.5 1.1 2.5 2.5v4.5z" fill="#451A03" stroke="${c.stroke}" stroke-width="0.7" />
        <!-- Flanking Pillar Accents -->
        <rect x="7" y="20.5" width="2" height="6.5" fill="${c.secondary}" />
        <rect x="23" y="20.5" width="2" height="6.5" fill="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'hut',
    char: '🛖',
    name: 'Hut',
    unicodeHex: 'U+1F6D6',
    category: 'objects-places',
    tags: ['hut', 'roundhouse', 'shelter', 'cabin', 'bungalow', 'thatch', 'straw', 'adobe', 'building', '🛖'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#D97706', fillSecondary: '#92400E', stroke: '#78350F' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <polygon points="16,3 28,15 4,15" />
          <path d="M6 15v13h20V15" />
          <path d="M13 28v-7h6v7" />
          <line x1="3" y1="28" x2="29" y2="28" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Ground Base -->
        <line x1="3" y1="28" x2="29" y2="28" stroke="#15803D" stroke-width="1.8" />
        <!-- Mud/Timber Walls -->
        <rect x="6.5" y="15" width="19" height="13" rx="1" fill="${c.secondary}" stroke="${c.stroke}" stroke-width="0.8" />
        <!-- Doorway -->
        <path d="M13 28v-7.5c0-.8.7-1.5 1.5-1.5h3c.8 0 1.5.7 1.5 1.5V28z" fill="#291507" stroke="${c.stroke}" stroke-width="0.7" />
        <!-- Round Window -->
        <circle cx="9.5" cy="19.5" r="1.5" fill="#FEF08A" stroke="${c.stroke}" stroke-width="0.7" />
        <!-- Thatched Conical Straw Roof -->
        <polygon points="16,3 29,15.5 3,15.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1" />
        <!-- Straw Ridges / Texture -->
        <line x1="16" y1="4" x2="9" y2="15" stroke="#FDE68A" stroke-width="1.2" />
        <line x1="16" y1="4" x2="16" y2="15" stroke="#FDE68A" stroke-width="1.2" />
        <line x1="16" y1="4" x2="23" y2="15" stroke="#FDE68A" stroke-width="1.2" />
        <circle cx="16" cy="3.5" r="1.2" fill="#78350F" />
      </g>`;
    },
  },
  {
    id: 'elevator',
    char: '🛗',
    name: 'Elevator',
    unicodeHex: 'U+1F6D7',
    category: 'warnings',
    tags: ['elevator', 'lift', 'up down', 'arrows', 'passengers', 'accessibility', 'accessible', 'sign', 'boys', 'girls', '🛗'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0284C7', fillSecondary: '#F8FAFC', stroke: '#0369A1' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        ${o
          ? `<g stroke="${ink}" stroke-width="${sw}" fill="none">
              <polygon points="12,5.5 9,9 15,9" />
              <polygon points="20,9 17,5.5 23,5.5" />
              <circle cx="10" cy="12.5" r="1.4" />
              <path d="M7.8 15h4.4v4h-1v5h-2.4v-5h-1z" />
              <circle cx="22" cy="12.5" r="1.4" />
              <polygon points="20.5,15 23.5,15 25.5,21 18.5,21" />
              <line x1="20.5" y1="21.5" x2="20.5" y2="24.5" />
              <line x1="23.5" y1="21.5" x2="23.5" y2="24.5" />
            </g>`
          : `<polygon points="12,5.5 8.5,9 15.5,9" fill="${ink}" />
            <polygon points="20,9 16.5,5.5 23.5,5.5" fill="${ink}" />
            <circle cx="10" cy="12.5" r="1.6" fill="${ink}" />
            <path d="M7.8 15h4.4c.5 0 .9.4.9.9v2.8c0 .4-.3.6-.6.6h-.6v4.2c0 .4-.3.6-.6.6h-1.3c-.4 0-.6-.3-.6-.6V19.3h-.6c-.4 0-.6-.3-.6-.6v-2.8c0-.5.4-.9.9-.9z" fill="${ink}" />
            <circle cx="22" cy="12.5" r="1.6" fill="${ink}" />
            <path d="M20.7 15h2.6c.5 0 .9.3 1 .8l1.4 4.5c.1.5-.3 1-.8 1h-4.8c-.5 0-.9-.5-.8-1l1.4-4.5c.1-.5.5-.8 1-.8z" fill="${ink}" />
            <rect x="20.2" y="21.3" width="1.3" height="2.8" rx="0.3" fill="${ink}" />
            <rect x="22.5" y="21.3" width="1.3" height="2.8" rx="0.3" fill="${ink}" />`}
      </g>`;
    },
  },
  {
    id: 'landslide',
    char: '🛘',
    name: 'Landslide',
    unicodeHex: 'U+1F6D8',
    category: 'weather',
    tags: ['landslide', 'rockfall', 'mudslide', 'falling rocks', 'mountain', 'cliff', 'rocks', 'boulders', 'collapse', 'nature', 'disaster', 'geology', 'hazard', '🛘'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#854D0E', fillSecondary: '#64748B', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Mountain Cliff Slope -->
          <path d="M3 28L4 16 7 9l3-3 3 2 7 8 8 10 3 2H3z" />
          <path d="M7 9l3 9-2 10" />
          <!-- Falling Boulders -->
          <polygon points="19,11 23,10.5 24.5,13.5 22.5,16 18.5,14" />
          <polygon points="23,17 26.5,16.5 28,19.5 26,22.5 22,21" />
          <polygon points="16.5,23 19.5,22 20.5,25 18,26.5" />
          <!-- Small debris -->
          <circle cx="27" cy="14" r="1" />
          <circle cx="21" cy="20" r="1" />
          <!-- Baseline -->
          <line x1="2" y1="28" x2="30" y2="28" />
        </g>`;
      }
      const vegFill = opts.style === 'color' ? '#15803D' : (opts.style === 'duotone' ? c.secondary : c.primary);
      const rockFill = opts.style === 'color' ? '#64748B' : (opts.style === 'duotone' ? c.secondary : c.primary);
      const debrisFill = opts.style === 'color' ? '#334155' : (opts.style === 'duotone' ? c.stroke : c.primary);
      const dustStroke = opts.style === 'color' ? '#CBD5E1' : (opts.style === 'duotone' ? c.secondary : 'none');

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Mountain Cliff Slope & Exposed Earth -->
        <polygon points="3,28 4,16 7,9 10,6 13,8 14,14 16,21 21,28" fill="${c.secondary}" stroke="${c.stroke}" stroke-width="${opts.style === 'silhouette' ? 0 : 1}" />
        <polygon points="10,6 13,8 20,16 28,26 28,28 17,28 12,19" fill="${c.primary}" stroke="${c.stroke}" stroke-width="${opts.style === 'silhouette' ? 0 : 1}" />
        <!-- Ridge Vegetation -->
        <polygon points="4,16 7,9 10,6 12,7 9,13 4,17" fill="${vegFill}" />
        <!-- Craggy Fracture Lines -->
        <line x1="7" y1="12" x2="10" y2="18" stroke="${c.stroke}" stroke-width="${opts.style === 'silhouette' ? 0 : 0.8}" />
        <line x1="10" y1="18" x2="8" y2="23" stroke="${c.stroke}" stroke-width="${opts.style === 'silhouette' ? 0 : 0.8}" />
        <line x1="12" y1="14" x2="15" y2="20" stroke="${c.stroke}" stroke-width="${opts.style === 'silhouette' ? 0 : 0.8}" />
        <!-- Tumbling Boulders & Rocks -->
        <polygon points="19,11 23,10.5 24.5,13.5 22.5,16 18.5,14" fill="${rockFill}" stroke="${c.stroke}" stroke-width="${opts.style === 'silhouette' ? 0 : 0.9}" />
        <polygon points="23,17 26.5,16.5 28,19.5 26,22.5 22,21" fill="${rockFill}" stroke="${c.stroke}" stroke-width="${opts.style === 'silhouette' ? 0 : 0.9}" />
        <polygon points="16.5,23 19.5,22 20.5,25 18,26.5" fill="${rockFill}" stroke="${c.stroke}" stroke-width="${opts.style === 'silhouette' ? 0 : 0.8}" />
        <!-- Debris Stones -->
        <polygon points="15,9.5 17,9 17.5,11 15.5,11.5" fill="${debrisFill}" />
        <circle cx="27" cy="14" r="1.1" fill="${debrisFill}" />
        <circle cx="21" cy="20" r="1.2" fill="${debrisFill}" />
        <circle cx="26" cy="25" r="1.2" fill="${debrisFill}" />
        <!-- Dust Motion Streaks -->
        <line x1="16" y1="8" x2="18" y2="10" stroke="${dustStroke}" stroke-width="0.8" stroke-dasharray="1 1" />
        <line x1="22" y1="8.5" x2="25" y2="11.5" stroke="${dustStroke}" stroke-width="0.8" stroke-dasharray="1 1" />
        <line x1="13" y1="16" x2="15" y2="18.5" stroke="${dustStroke}" stroke-width="0.8" stroke-dasharray="1 1" />
        <!-- Ground Baseline -->
        <line x1="2" y1="28" x2="30" y2="28" stroke="${c.stroke}" stroke-width="${opts.style === 'silhouette' ? 0 : 1.5}" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'lighthouse',
    char: '🛙',
    name: 'Lighthouse',
    unicodeHex: 'U+1F6D9',
    category: 'objects-places',
    tags: ['lighthouse', 'beacon', 'tower', 'coast', 'ocean', 'sea', 'light beam', 'shore', 'marine', 'navigation', '🛙'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#F8FAFC', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M12 28L14 8h4l2 20z" />
          <rect x="13" y="4" width="6" height="4" rx="1" />
          <polygon points="16,1 19,4 13,4" />
          <path d="M4 28c3-1.5 6-1.5 9 0s6 1.5 9 0 6-1.5 9 0" />
          <line x1="19" y1="6" x2="28" y2="3" />
          <line x1="13" y1="6" x2="4" y2="3" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Ocean Waves at Base -->
        <path d="M2 28.5c3-1 6-1 9 0s6 1 9 0 6-1 9 0v2.5H2z" fill="#0284C7" stroke="${c.stroke}" stroke-width="0.8" />
        <!-- Light Beams Sweeping Across Sky -->
        <polygon points="16,6 30,2 30,11" fill="#FEF08A" opacity="0.45" />
        <polygon points="16,6 2,2 2,11" fill="#FEF08A" opacity="0.45" />
        <!-- Lighthouse Tapering Tower -->
        <polygon points="12,28.5 14,8.5 18,8.5 20,28.5" fill="${c.secondary}" stroke="${c.stroke}" stroke-width="1" />
        <!-- Red Stripes -->
        <polygon points="12.5,24 13,20 19,20 19.5,24" fill="${c.primary}" />
        <polygon points="13.4,16 13.8,12 18.2,12 18.6,16" fill="${c.primary}" />
        <!-- Lantern Room with Glowing Beacon -->
        <rect x="13.5" y="4.5" width="5" height="4" rx="0.5" fill="#FBBF24" stroke="${c.stroke}" stroke-width="0.8" />
        <!-- Dome Roof Finial -->
        <path d="M13 4.5c0-1.8 1.3-3 3-3s3 1.2 3 3z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <circle cx="16" cy="1" r="0.6" fill="${c.stroke}" />
      </g>`;
    },
  },
  {
    id: 'wireless',
    char: '🛜',
    name: 'Wireless',
    unicodeHex: 'U+1F6DC',
    category: 'symbols',
    tags: ['wireless', 'wifi', 'wi-fi', 'signal', 'internet', 'network', 'connection', 'broadcast', 'waves', '🛜'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? sw : 2.1}" fill="none">
          <!-- Base Dot -->
          <circle cx="16" cy="22.5" r="1.4" fill="${ink}" stroke="none" />
          <!-- Inner Signal Wave -->
          <path d="M12.5 18.8a5 5 0 0 1 7 0" />
          <!-- Middle Signal Wave -->
          <path d="M9.5 15.2a9.5 9.5 0 0 1 13 0" />
          <!-- Outer Signal Wave -->
          <path d="M6.5 11.6a14 14 0 0 1 19 0" />
        </g>
      </g>`;
    },
  },
  {
    id: 'playground-slide',
    char: '🛝',
    name: 'Playground Slide',
    unicodeHex: 'U+1F6DD',
    category: 'sports-travel',
    tags: ['playground slide', 'slide', 'playground', 'park', 'kids', 'fun', 'recreation', 'play', '🛝'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#0284C7', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <line x1="6" y1="28" x2="6" y2="7" />
          <line x1="6" y1="12" x2="10" y2="12" />
          <line x1="6" y1="17" x2="10" y2="17" />
          <line x1="6" y1="22" x2="10" y2="22" />
          <line x1="10" y1="28" x2="10" y2="7" />
          <path d="M10 7h4c2 0 3 1.5 4 4l5 11c.8 1.8 2.2 2.5 4 2.5h2" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Blue Ladder Legs & Rungs -->
        <line x1="6" y1="28.5" x2="6" y2="7.5" stroke="${c.secondary}" stroke-width="1.8" />
        <line x1="10" y1="28.5" x2="10" y2="7.5" stroke="${c.secondary}" stroke-width="1.8" />
        <line x1="6" y1="13" x2="10" y2="13" stroke="${c.secondary}" stroke-width="1.5" />
        <line x1="6" y1="18" x2="10" y2="18" stroke="${c.secondary}" stroke-width="1.5" />
        <line x1="6" y1="23" x2="10" y2="23" stroke="${c.secondary}" stroke-width="1.5" />
        <!-- Slide Support Leg -->
        <line x1="20" y1="19" x2="20" y2="28.5" stroke="#64748B" stroke-width="1.6" />
        <!-- Red Slide Chute Swoop -->
        <path d="M9 7.5h5c2.2 0 3.5 1.5 4.5 4.2l4.8 10.5c.8 1.8 2 2.5 3.7 2.5h2" stroke="${c.primary}" stroke-width="3" fill="none" />
        <path d="M9 6h5c2.2 0 3.5 1.5 4.5 4.2l4.8 10.5c.8 1.8 2 2.5 3.7 2.5h2" stroke="#FCA5A5" stroke-width="1" fill="none" />
        <!-- Ground Baseline -->
        <line x1="3" y1="28.5" x2="29" y2="28.5" stroke="#16A34A" stroke-width="1.8" />
      </g>`;
    },
  },
  {
    id: 'wheel',
    char: '🛞',
    name: 'Wheel',
    unicodeHex: 'U+1F6DE',
    category: 'tools',
    tags: ['wheel', 'tire', 'tyre', 'rubber', 'rim', 'car wheel', 'automotive', 'spin', '🛞'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#1E293B', fillSecondary: '#94A3B8', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="16" r="13" />
          <circle cx="16" cy="16" r="8" />
          <circle cx="16" cy="16" r="3" />
          <line x1="16" y1="8" x2="16" y2="13" />
          <line x1="16" y1="19" x2="16" y2="24" />
          <line x1="8" y1="16" x2="13" y2="16" />
          <line x1="19" y1="16" x2="24" y2="16" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Outer Rubber Tire -->
        <circle cx="16" cy="16" r="13.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1" />
        <!-- Tread Notches -->
        <circle cx="16" cy="16" r="13.5" stroke="#334155" stroke-width="1.2" stroke-dasharray="3 3" fill="none" />
        <!-- Alloy Rim -->
        <circle cx="16" cy="16" r="8.5" fill="${c.secondary}" stroke="${c.stroke}" stroke-width="1" />
        <!-- 5 Alloy Spokes -->
        <path d="M16 16L16 8.5M16 16L23.1 11.3M16 16L20.4 22.8M16 16L11.6 22.8M16 16L8.9 11.3" stroke="${c.primary}" stroke-width="2.2" />
        <!-- Center Hub -->
        <circle cx="16" cy="16" r="3.2" fill="#E2E8F0" stroke="${c.stroke}" stroke-width="0.8" />
        <circle cx="16" cy="16" r="1.2" fill="${c.primary}" />
      </g>`;
    },
  },
  {
    id: 'up-pointing-military-airplane',
    char: '🛦',
    name: 'Up-Pointing Military Airplane',
    unicodeHex: 'U+1F6E6',
    category: 'transport-maps',
    tags: ['up pointing military airplane', 'military airplane', 'fighter jet', 'jet', 'military', 'air force', 'supersonic', 'plane', '🛦'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#334155', fillSecondary: '#38BDF8', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M16 2.5L14 10l-10 7 1.5 2 8.5-3v6l-3 2.5v1.5l5-1.5 5 1.5v-1.5l-3-2.5v-6l8.5 3 1.5-2-10-7z" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Jet Fighter Airframe -->
        <path d="M16 2.5L14 10l-10 7 1.5 2 8.5-3v6l-3 2.5v1.5l5-1.5 5 1.5v-1.5l-3-2.5v-6l8.5 3 1.5-2-10-7z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1" />
        <!-- Canopy Glass -->
        <ellipse cx="16" cy="10" rx="1.5" ry="3.5" fill="${c.secondary}" stroke="${c.stroke}" stroke-width="0.6" />
        <!-- Engine Afterburners -->
        <rect x="14" y="27" width="1.5" height="1.8" fill="#F97316" />
        <rect x="16.5" y="27" width="1.5" height="1.8" fill="#F97316" />
      </g>`;
    },
  },
  {
    id: 'up-pointing-airplane',
    char: '🛧',
    name: 'Up-Pointing Airplane',
    unicodeHex: 'U+1F6E7',
    category: 'transport-maps',
    tags: ['up pointing airplane', 'airplane', 'aeroplane', 'plane', 'commercial airplane', 'flight', 'airport', 'aviation', 'travel', '🛧'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0284C7', fillSecondary: '#F8FAFC', stroke: '#0369A1' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.6);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const jetPath = 'M16 2.5 C14.8 2.5 14.3 4.6 14.3 7.6 V11.8 L2.8 18.8 V19.8 L14.3 17.6 V23.6 L9.8 26.8 V27.6 L15.2 26.6 L16 28.8 L16.8 26.6 L22.2 27.6 V26.8 L17.7 23.6 V17.6 L29.2 19.8 V18.8 L17.7 11.8 V7.6 C17.7 4.6 17.2 2.5 16 2.5 Z';
      const cockpitPath = 'M14.7 6.2 Q16 5.1 17.3 6.2 L16.9 7.2 Q16 6.6 15.1 7.2 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${jetPath}" />
          <path d="${cockpitPath}" stroke-width="${fine}" />
          <path d="M8.5 15.2 V13.6 H10.4 V14.2 M21.6 14.2 V13.6 H23.5 V15.2" stroke-width="${fine}" />
          <line x1="16" y1="24.0" x2="16" y2="28.4" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <rect x="8.3" y="13.4" width="2.1" height="3.2" rx="0.9" fill="${c.primary}" />
          <rect x="21.6" y="13.4" width="2.1" height="3.2" rx="0.9" fill="${c.primary}" />
          <path d="${jetPath}" fill="${c.primary}" />
          <path d="${cockpitPath}" fill="#FFFFFF" />
          <line x1="16" y1="23.8" x2="16" y2="28.4" stroke="#FFFFFF" stroke-width="0.8" />
        </g>`;
      }

      const bodyFill = isDuotone ? c.primary : c.secondary;
      const accentFill = isDuotone ? c.secondary : c.primary;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Under-Wing Turbofan Engines -->
        <rect x="8.3" y="13.4" width="2.1" height="3.6" rx="1.0" fill="${accentFill}" stroke="${c.stroke}" stroke-width="0.65" />
        <rect x="21.6" y="13.4" width="2.1" height="3.6" rx="1.0" fill="${accentFill}" stroke="${c.stroke}" stroke-width="0.65" />
        <!-- Streamlined Jet Fuselage & Swept Wings -->
        <path d="${jetPath}" fill="${bodyFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.9" />
        <!-- Subtle Swept Wing Shading & Tail Fin -->
        <path d="M3.2 19.3 L14.1 17.2 L14.1 16.3 L3.4 18.7 Z" fill="#CBD5E1" opacity="0.55" />
        <path d="M28.8 19.3 L17.9 17.2 L17.9 16.3 L28.6 18.7 Z" fill="#CBD5E1" opacity="0.55" />
        <line x1="16" y1="23.6" x2="16" y2="28.5" stroke="${accentFill}" stroke-width="1.15" />
        <!-- Wrap-around Cockpit Windshield -->
        <path d="${cockpitPath}" fill="${accentFill}" />
      </g>`;
    },
  },
  {
    id: 'up-pointing-small-airplane',
    char: '🛨',
    name: 'Up-Pointing Small Airplane',
    unicodeHex: 'U+1F6E8',
    category: 'transport-maps',
    tags: ['up pointing small airplane', 'small airplane', 'cessna', 'propeller', 'airfield', 'light aircraft', 'monoplane', 'plane', '🛨'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#E11D48', fillSecondary: '#F8FAFC', stroke: '#9F1239' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const fuselagePath = 'M16 5.2 C14.9 5.2 14.3 6.3 14.3 7.8 L14.4 12.2 L14.9 23.8 L15.5 27.6 H16.5 L17.1 23.8 L17.6 12.2 L17.7 7.8 C17.7 6.3 17.1 5.2 16 5.2 Z';
      const wingPath = 'M3.0 11.8 C3.0 11.1 3.6 10.6 4.4 10.6 L14.4 10.2 H17.6 L27.6 10.6 C28.4 10.6 29.0 11.1 29.0 11.8 V13.2 C29.0 13.8 28.4 14.2 27.6 14.3 L17.5 14.9 H14.5 L4.4 14.3 C3.6 14.2 3.0 13.8 3.0 13.2 Z';
      const tailPath = 'M10.4 24.4 L15.0 23.3 H17.0 L21.6 24.4 V25.7 L16.8 25.4 H15.2 L10.4 25.7 Z';
      const glassPath = 'M14.6 8.2 Q16 7.4 17.4 8.2 L17.2 10.4 H14.8 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Propeller Blades & Spinner -->
          <line x1="10.2" y1="3.8" x2="21.8" y2="3.8" />
          <path d="M15.1 5.2 C15.1 4.1 15.5 3.3 16 3.3 C16.5 3.3 16.9 4.1 16.9 5.2" stroke-width="${fine}" />
          <!-- Tapered Fuselage, Monoplane Wing & Tailplane -->
          <path d="${fuselagePath}" />
          <path d="${wingPath}" />
          <path d="${tailPath}" />
          <!-- Cockpit Glass & Wing Texture Accents -->
          <path d="${glassPath}" stroke-width="${fine}" />
          <path d="M5.4 10.6 V14.2 M26.6 10.6 V14.2" stroke-width="${fine}" />
          <line x1="16" y1="23.2" x2="16" y2="27.2" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <line x1="10.2" y1="3.8" x2="21.8" y2="3.8" stroke="${c.primary}" stroke-width="1.6" />
          <ellipse cx="16" cy="4.4" rx="1.1" ry="1.2" fill="${c.primary}" />
          <path d="${tailPath}" fill="${c.primary}" />
          <path d="${fuselagePath}" fill="${c.primary}" />
          <path d="${wingPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.65" />
          <path d="${glassPath}" fill="#FFFFFF" />
          <path d="M5.4 10.8 V14.1 M26.6 10.8 V14.1" stroke="#FFFFFF" stroke-width="0.85" />
          <line x1="16" y1="23.2" x2="16" y2="27.2" stroke="#FFFFFF" stroke-width="0.8" />
        </g>`;
      }

      const bodyFill = isDuotone ? c.primary : c.secondary;
      const accentFill = isDuotone ? c.secondary : c.primary;
      const borderStroke = isDuotone ? c.stroke : '#94A3B8';
      const propStroke = isDuotone ? c.stroke : '#475569';
      const glassFill = isDuotone ? c.stroke : '#38BDF8';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Spinning Propeller Disc & Blades -->
        <ellipse cx="16" cy="3.8" rx="6.2" ry="0.9" fill="#CBD5E1" opacity="0.35" />
        <line x1="10.0" y1="3.8" x2="22.0" y2="3.8" stroke="${propStroke}" stroke-width="1.6" />
        <path d="M15.0 5.3 C15.0 4.0 15.5 3.2 16 3.2 C16.5 3.2 17.0 4.0 17.0 5.3 Z" fill="${accentFill}" />

        <!-- Tail Stabilizer -->
        <path d="${tailPath}" fill="${bodyFill}" stroke="${borderStroke}" stroke-width="0.75" />
        <path d="M10.4 24.4 L12.0 24.0 V25.6 L10.4 25.7 Z M21.6 24.4 L20.0 24.0 V25.6 L21.6 25.7 Z" fill="${accentFill}" />

        <!-- Sleek Fuselage Body -->
        <path d="${fuselagePath}" fill="${bodyFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${borderStroke}" stroke-width="0.8" />
        <!-- Red Nose Cowling & Fuselage Racing Stripe -->
        <path d="M14.4 7.4 C14.5 5.9 15.0 5.2 16 5.2 C17.0 5.2 17.5 5.9 17.6 7.4 H14.4 Z" fill="${accentFill}" />
        <line x1="16" y1="15.0" x2="16" y2="23.2" stroke="${accentFill}" stroke-width="0.9" opacity="0.85" />

        <!-- High Monoplane Tapered Wing with Livery Texture -->
        <path d="${wingPath}" fill="${bodyFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${borderStroke}" stroke-width="0.8" />
        <path d="M3.2 13.3 L14.5 14.1 H17.5 L28.8 13.3 V13.8 L17.5 14.8 H14.5 L3.2 13.8 Z" fill="#CBD5E1" opacity="0.55" />
        <!-- Painted Red Wingtip & Rib Stripes -->
        <path d="M3.0 11.8 C3.0 11.1 3.6 10.6 4.4 10.6 L5.4 10.55 V14.35 L4.4 14.3 C3.6 14.2 3.0 13.8 3.0 13.2 Z" fill="${accentFill}" />
        <path d="M29.0 11.8 C29.0 11.1 28.4 10.6 27.6 10.6 L26.6 10.55 V14.35 L27.6 14.3 C28.4 14.2 29.0 13.8 29.0 13.2 Z" fill="${accentFill}" />
        <path d="M7.2 12.2 H13.8 M18.2 12.2 H24.8" stroke="${accentFill}" stroke-width="0.8" opacity="0.7" />

        <!-- Wrap-Around Cockpit Glass & Vertical Tail Fin -->
        <path d="${glassPath}" fill="${glassFill}" />
        <line x1="16" y1="23.2" x2="16" y2="27.4" stroke="${accentFill}" stroke-width="1.1" />
      </g>`;
    },
  },
  {
    id: 'northeast-pointing-airplane',
    char: '🛪',
    name: 'Northeast-Pointing Airplane',
    unicodeHex: 'U+1F6EA',
    category: 'transport-maps',
    tags: ['northeast pointing airplane', 'airplane', 'plane', 'takeoff', 'departure', 'flight', 'northeast', 'travel', '🛪'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0284C7', fillSecondary: '#F8FAFC', stroke: '#0369A1' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.6);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const jetPath = 'M16 2.5 C14.8 2.5 14.3 4.6 14.3 7.6 V11.8 L2.8 18.8 V19.8 L14.3 17.6 V23.6 L9.8 26.8 V27.6 L15.2 26.6 L16 28.8 L16.8 26.6 L22.2 27.6 V26.8 L17.7 23.6 V17.6 L29.2 19.8 V18.8 L17.7 11.8 V7.6 C17.7 4.6 17.2 2.5 16 2.5 Z';
      const cockpitPath = 'M14.7 6.2 Q16 5.1 17.3 6.2 L16.9 7.2 Q16 6.6 15.1 7.2 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <g transform="rotate(-45 16 16)">
            <path d="${jetPath}" />
            <path d="${cockpitPath}" stroke-width="${fine}" />
            <path d="M8.5 15.2 V13.6 H10.4 V14.2 M21.6 14.2 V13.6 H23.5 V15.2" stroke-width="${fine}" />
            <line x1="16" y1="24.0" x2="16" y2="28.4" stroke-width="${fine}" />
          </g>
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round" transform="rotate(-45 16 16)">
          <rect x="8.3" y="13.4" width="2.1" height="3.2" rx="0.9" fill="${c.primary}" />
          <rect x="21.6" y="13.4" width="2.1" height="3.2" rx="0.9" fill="${c.primary}" />
          <path d="${jetPath}" fill="${c.primary}" />
          <path d="${cockpitPath}" fill="#FFFFFF" />
          <line x1="16" y1="23.8" x2="16" y2="28.4" stroke="#FFFFFF" stroke-width="0.8" />
        </g>`;
      }

      const bodyFill = isDuotone ? c.primary : c.secondary;
      const accentFill = isDuotone ? c.secondary : c.primary;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round" transform="rotate(-45 16 16)">
        <rect x="8.3" y="13.4" width="2.1" height="3.6" rx="1.0" fill="${accentFill}" stroke="${c.stroke}" stroke-width="0.65" />
        <rect x="21.6" y="13.4" width="2.1" height="3.6" rx="1.0" fill="${accentFill}" stroke="${c.stroke}" stroke-width="0.65" />
        <path d="${jetPath}" fill="${bodyFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.9" />
        <path d="M3.2 19.3 L14.1 17.2 L14.1 16.3 L3.4 18.7 Z" fill="#CBD5E1" opacity="0.55" />
        <path d="M28.8 19.3 L17.9 17.2 L17.9 16.3 L28.6 18.7 Z" fill="#CBD5E1" opacity="0.55" />
        <line x1="16" y1="23.6" x2="16" y2="28.5" stroke="${accentFill}" stroke-width="1.15" />
        <path d="${cockpitPath}" fill="${accentFill}" />
      </g>`;
    },
  },
  {
    id: 'auto-rickshaw',
    char: '🛺',
    name: 'Auto Rickshaw',
    unicodeHex: 'U+1F6FA',
    category: 'transport-maps',
    tags: ['auto rickshaw', 'tuk tuk', 'rickshaw', 'three wheeler', 'tuktuk', 'taxi', 'transport', 'vehicle', '🛺'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FACC15', fillSecondary: '#16A34A', fillAccent: '#38BDF8', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Canopy Roof & Frame -->
          <path d="M10.5 7.2 C10.5 6.0 12.2 5.4 15.2 5.4 H22.8 C25.2 5.4 26.8 7.0 27.2 9.4 L27.6 16.5 V22.4 H25.6" />
          <path d="M10.5 7.2 L6.5 14.8 L4.6 16.8 V21.2 H6.0" />
          <path d="M10.4 22.4 H19.6" />
          <!-- Windshield & Open Passenger Cutout -->
          <path d="M12.2 7.2 V22.4 M19.2 9.6 V17.4 H14.0" stroke-width="${fine}" />
          <!-- Front Mudguard & Headlight -->
          <path d="M4.2 21.2 C4.6 18.8 7.6 18.5 9.8 20.5" stroke-width="${fine}" />
          <circle cx="4.8" cy="17.2" r="1.0" stroke-width="${fine}" />
          <!-- Wheels -->
          <circle cx="7.4" cy="23.6" r="3.1" />
          <circle cx="22.8" cy="23.6" r="3.1" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <!-- Auto Rickshaw Profile -->
          <path d="M10.5 7.2 C10.5 6.0 12.2 5.4 15.2 5.4 H22.8 C25.2 5.4 26.8 7.0 27.2 9.4 L27.6 22.4 H4.6 V16.8 L6.5 14.8 Z" fill="${c.primary}" />
          <!-- Open Passenger Cutout -->
          <path d="M13.6 9.8 H19.8 V17.4 H13.6 Z" fill="#FFFFFF" />
          <!-- Front Windshield Cutout -->
          <polygon points="10.8,8.6 8.0,14.2 11.4,14.2 11.4,8.6" fill="#FFFFFF" />
          <!-- Wheels -->
          <circle cx="7.4" cy="23.6" r="3.2" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <circle cx="22.8" cy="23.6" r="3.2" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <circle cx="7.4" cy="23.6" r="1.1" fill="#FFFFFF" />
          <circle cx="22.8" cy="23.6" r="1.1" fill="#FFFFFF" />
        </g>`;
      }

      const upperYellow = c.primary;
      const lowerGreen = c.secondary;
      const canopyDark = isDuotone ? c.stroke : '#14532D';
      const seatFill = isDuotone ? c.secondary : '#D97706';
      const glassFill = isDuotone ? c.secondary : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Rear Interior Bay & Cushioned Passenger Seat -->
        <path d="M12.2 9.2 H22.4 V18.6 H12.2 Z" fill="#334155" />
        <path d="M14.2 15.8 H19.2 V18.2 H14.2 Z" fill="${seatFill}" />
        <path d="M18.2 12.6 H19.8 V16.8 H18.2 Z" fill="${seatFill}" />

        <!-- Yellow Upper Body Shell & Pillar Frame -->
        <path d="M10.4 7.4 L6.4 14.8 L4.6 16.8 V19.8 H12.2 V7.4 Z" fill="${upperYellow}" stroke="${c.stroke}" stroke-width="0.75" />
        <path d="M19.8 9.2 H26.8 L27.6 18.8 H19.8 Z" fill="${upperYellow}" stroke="${c.stroke}" stroke-width="0.75" />
        <rect x="11.8" y="8.8" width="1.6" height="9.4" fill="${upperYellow}" stroke="${c.stroke}" stroke-width="0.6" />

        <!-- Green Lower Body Panel & Wheel Arches -->
        <path d="M4.6 18.6 H27.6 V22.4 H25.6 C25.2 20.6 24.2 19.6 22.8 19.6 C21.4 19.6 20.4 20.6 20.0 22.4 H10.4 C10.0 20.6 9.0 19.6 7.4 19.6 C5.8 19.6 5.0 20.6 4.6 22.4 Z" fill="${lowerGreen}" fill-opacity="${isDuotone ? '0.85' : '1'}" stroke="${c.stroke}" stroke-width="0.75" />
        <!-- Front Mudguard -->
        <path d="M4.2 20.6 C4.8 18.6 8.2 18.6 9.8 20.6" fill="none" stroke="${lowerGreen}" stroke-width="1.6" />

        <!-- Dark-Green Curved Canvas Canopy Top -->
        <path d="M9.6 7.8 C9.8 6.0 11.8 5.2 15.2 5.2 H23.0 C25.6 5.2 27.2 6.8 27.4 9.6 H10.2 Z" fill="${canopyDark}" stroke="${c.stroke}" stroke-width="0.75" />

        <!-- Sky-Blue Front Windshield & Bright Headlight -->
        <polygon points="10.8,8.8 7.8,14.2 11.4,14.2 11.4,8.8" fill="${glassFill}" stroke="${c.stroke}" stroke-width="0.6" />
        <circle cx="4.8" cy="17.2" r="1.2" fill="#FEF08A" stroke="${c.stroke}" stroke-width="0.6" />

        <!-- Front & Rear Tires with Alloy Rims -->
        <circle cx="7.4" cy="23.6" r="3.1" fill="#1E293B" stroke="${c.stroke}" stroke-width="0.8" />
        <circle cx="7.4" cy="23.6" r="1.3" fill="#CBD5E1" />
        <circle cx="22.8" cy="23.6" r="3.1" fill="#1E293B" stroke="${c.stroke}" stroke-width="0.8" />
        <circle cx="22.8" cy="23.6" r="1.3" fill="#CBD5E1" />
      </g>`;
    },
  },
  {
    id: 'pickup-truck',
    char: '🛻',
    name: 'Pickup Truck',
    unicodeHex: 'U+1F6FB',
    category: 'transport-maps',
    tags: ['pickup truck', 'pickup', 'truck', 'vehicle', 'ute', 'cargo', 'flatbed', 'transport', 'automobile', '🛻'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#2563EB', fillSecondary: '#94A3B8', fillAccent: '#38BDF8', stroke: '#1E3A8A' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-pickup-clip-${opts.style}`;

      // Side-profile pickup truck facing left with sloped hood, cab, and lower open cargo bed
      const bodyPath = 'M2.8 16.4 C2.8 14.8 3.6 13.8 5.2 13.5 L8.6 12.9 L11.2 8.4 C11.7 7.6 12.5 7.2 13.5 7.2 H18.2 C19.0 7.2 19.6 7.8 19.6 8.6 V13.2 H28.0 C28.7 13.2 29.2 13.7 29.2 14.4 V20.8 C29.2 21.4 28.8 21.8 28.0 21.8 H26.2 A3.3 3.3 0 0 0 19.8 21.8 H11.4 A3.3 3.3 0 0 0 5.0 21.8 H3.5 C3.0 21.8 2.8 21.4 2.8 20.8 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${bodyPath}" />
          <!-- Cab Window -->
          <path d="M10.4 13.0 L12.4 9.0 H17.6 V13.0 Z" stroke-width="${fine}" />
          <!-- Door Seam & Cargo Bed Rail -->
          <line x1="18.2" y1="13.2" x2="18.2" y2="21.4" stroke-width="${fine}" />
          <line x1="19.6" y1="14.6" x2="29.0" y2="14.6" stroke-width="${fine}" />
          <!-- Wheels -->
          <circle cx="8.2" cy="22.0" r="3.1" />
          <circle cx="8.2" cy="22.0" r="1.2" stroke-width="${fine}" />
          <circle cx="23.0" cy="22.0" r="3.1" />
          <circle cx="23.0" cy="22.0" r="1.2" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${bodyPath}" fill="${c.primary}" />
          <path d="M10.4 13.0 L12.4 9.0 H17.6 V13.0 Z" fill="#FFFFFF" />
          <line x1="19.6" y1="14.5" x2="28.8" y2="14.5" stroke="#FFFFFF" stroke-width="0.9" />
          <circle cx="8.2" cy="22.0" r="3.1" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.85" />
          <circle cx="8.2" cy="22.0" r="1.2" fill="#FFFFFF" />
          <circle cx="23.0" cy="22.0" r="3.1" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.85" />
          <circle cx="23.0" cy="22.0" r="1.2" fill="#FFFFFF" />
        </g>`;
      }

      const truckFill = c.primary;
      const bedTrim = isDuotone ? c.secondary : '#1E40AF';
      const glassFill = isDuotone ? c.secondary : c.accent;
      const metalTrim = isDuotone ? c.secondary : c.secondary;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${bodyPath}" />
          </clipPath>
        </defs>

        <!-- Pickup Body Shell -->
        <path d="${bodyPath}" fill="${truckFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Lower Body Shadow & Cargo Bed Rail -->
          <rect x="2.5" y="19.2" width="27" height="3.2" fill="${bedTrim}" opacity="0.32" />
          <rect x="19.4" y="13.0" width="10.0" height="1.5" fill="#1E293B" opacity="0.55" />
          <!-- Door Seam & Handle -->
          <line x1="18.2" y1="13.2" x2="18.2" y2="21.4" stroke="${c.stroke}" stroke-width="0.7" opacity="0.55" />
          <line x1="15.4" y1="15.0" x2="17.0" y2="15.0" stroke="#0F172A" stroke-width="0.9" />
          <!-- Front Chrome Bumper & Rear Bumper -->
          <rect x="2.6" y="19.4" width="2.8" height="2.2" rx="0.5" fill="${metalTrim}" />
          <rect x="26.4" y="19.4" width="3.0" height="2.2" rx="0.5" fill="${metalTrim}" />
          <!-- Headlight & Taillight -->
          <rect x="2.8" y="15.0" width="1.8" height="2.2" rx="0.5" fill="#FEF08A" />
          <rect x="27.8" y="15.2" width="1.4" height="2.4" rx="0.4" fill="#EF4444" />
        </g>
        <path d="${bodyPath}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Tinted Cab Window -->
        <path d="M10.4 13.0 L12.4 9.0 H17.6 V13.0 Z" fill="${glassFill}" stroke="${c.stroke}" stroke-width="0.6" />

        <!-- Off-Road Tires & Alloy Hubs -->
        <circle cx="8.2" cy="22.0" r="3.1" fill="#1E293B" stroke="#0F172A" stroke-width="0.75" />
        <circle cx="8.2" cy="22.0" r="1.35" fill="#CBD5E1" />
        <circle cx="23.0" cy="22.0" r="3.1" fill="#1E293B" stroke="#0F172A" stroke-width="0.75" />
        <circle cx="23.0" cy="22.0" r="1.35" fill="#CBD5E1" />
      </g>`;
    },
  },
  {
    id: 'roller-skate',
    char: '🛼',
    name: 'Roller Skate',
    unicodeHex: 'U+1F6FC',
    category: 'sports-travel',
    tags: ['roller skate', 'skate', 'roller derby', 'skating', 'quad skate', 'retro', 'wheels', 'sports', '🛼'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EC4899', fillSecondary: '#F59E0B', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="8" cy="26" r="2.5" />
          <circle cx="21" cy="26" r="2.5" />
          <path d="M5 23h18" />
          <path d="M7 23V8c0-1.5 1-2.5 2.5-2.5h3c1 0 1.5 1 2 2l2 6h4c2 0 3 1.5 3 3.5v6H5z" />
          <circle cx="25" cy="22" r="1.5" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Quad Wheels -->
        <circle cx="8" cy="26" r="2.8" fill="${c.secondary}" stroke="${c.stroke}" stroke-width="0.9" />
        <circle cx="8" cy="26" r="1" fill="#FFFFFF" />
        <circle cx="20.5" cy="26" r="2.8" fill="${c.secondary}" stroke="${c.stroke}" stroke-width="0.9" />
        <circle cx="20.5" cy="26" r="1" fill="#FFFFFF" />
        <!-- Front Toe Stopper -->
        <circle cx="25" cy="23" r="1.6" fill="#475569" stroke="${c.stroke}" stroke-width="0.8" />
        <!-- Skate Baseplate Chassis -->
        <rect x="5.5" y="21.5" width="18" height="2" rx="0.5" fill="#94A3B8" stroke="${c.stroke}" stroke-width="0.7" />
        <!-- Retro High-Top Boot -->
        <path d="M6.5 21.5V7.5c0-1.2 1-2 2.2-2h3c1 0 1.8.8 2.2 2l2 6.5h4.5c2 0 3.2 1.2 3.2 3v4.5H6.5z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1" />
        <!-- Laces & Eyelets -->
        <line x1="12" y1="9" x2="14.5" y2="10.5" stroke="#FFFFFF" stroke-width="1.2" />
        <line x1="13" y1="12" x2="16" y2="13.5" stroke="#FFFFFF" stroke-width="1.2" />
        <line x1="14.5" y1="15" x2="18" y2="16.5" stroke="#FFFFFF" stroke-width="1.2" />
        <!-- Heel Counter Accent -->
        <path d="M6.5 16v5.5h4c0-2-1.5-5.5-4-5.5z" fill="#DB2777" />
      </g>`;
    },
  },
  {
    id: 'oil-drum',
    char: '🛢️',
    name: 'Oil Drum',
    unicodeHex: 'U+1F6E2',
    category: 'transport-maps',
    tags: ['oil drum', 'barrel', 'drum', 'oil', 'fuel', 'industrial', 'petroleum', '🛢', '🛢️'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#B91C1C', stroke: '#7F1D1D' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M8 6.5V25.5C8 27.2 11.6 28.5 16 28.5S24 27.2 24 25.5V6.5" />
          <ellipse cx="16" cy="6.5" rx="8" ry="2.8" />
          <path d="M7.4 12.6c2.2 1.5 15 1.5 17.2 0" />
          <path d="M7.4 19.6c2.2 1.5 15 1.5 17.2 0" />
          <ellipse cx="13.2" cy="6.4" rx="1.2" ry="0.6" />
        </g>`;
      }
      if (opts.style === 'silhouette') {
        return `${badge}<g fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M8 6.5V25.5C8 27.2 11.6 28.5 16 28.5S24 27.2 24 25.5V6.5Z" />
          <ellipse cx="16" cy="6.5" rx="8" ry="2.8" />
          <path d="M7.5 12.5c2.2 1.4 14.8 1.4 17 0" fill="none" stroke="#FFFFFF" stroke-width="1.2" />
          <path d="M7.5 19.5c2.2 1.4 14.8 1.4 17 0" fill="none" stroke="#FFFFFF" stroke-width="1.2" />
        </g>`;
      }
      const shade = opts.style === 'duotone' ? c.secondary : '#B91C1C';
      const rim = opts.style === 'duotone' ? c.secondary : '#94A3B8';
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Drum cylindrical body -->
        <path d="M8 6.5V25.5C8 27.2 11.6 28.5 16 28.5S24 27.2 24 25.5V6.5Z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.1" />
        <!-- Right cylinder highlight/shadow -->
        <path d="M18 7.5V28.2C21.5 27.8 24 26.7 24 25.5V6.5C22.4 7.3 20.3 7.5 18 7.5Z" fill="${shade}" opacity="0.55" />
        <!-- Raised structural ribs -->
        <path d="M7.2 12.5c2.2 1.5 15.4 1.5 17.6 0" fill="none" stroke="${c.stroke}" stroke-width="2.4" />
        <path d="M7.2 12.5c2.2 1.5 15.4 1.5 17.6 0" fill="none" stroke="${rim}" stroke-width="1.2" />
        <path d="M7.2 19.6c2.2 1.5 15.4 1.5 17.6 0" fill="none" stroke="${c.stroke}" stroke-width="2.4" />
        <path d="M7.2 19.6c2.2 1.5 15.4 1.5 17.6 0" fill="none" stroke="${rim}" stroke-width="1.2" />
        <!-- Top lid & bung plugs -->
        <ellipse cx="16" cy="6.5" rx="8" ry="2.8" fill="${rim}" stroke="${c.stroke}" stroke-width="1.1" />
        <ellipse cx="13" cy="6.3" rx="1.2" ry="0.55" fill="#475569" />
        <ellipse cx="19" cy="6.7" rx="0.8" ry="0.4" fill="#475569" />
      </g>`;
    },
  },
];