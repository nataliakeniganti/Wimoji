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
  const c = resolveColors(opts as any, { fillPrimary: '#FB8C00', fillSecondary: '#FFCA28', stroke: '#E65100' });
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

// Flip a rendered figure left-to-right (the badge, if any, stays where it is)
const mirrorFigure = (svg: string) => {
  const i = svg.indexOf('<g stroke-linecap');
  return `${svg.slice(0, i)}<g transform="matrix(-1 0 0 1 32 0)">${svg.slice(i)}</g>`;
};

export const sportsTravelIcons: WimojiIconDef[] = [
  {
    id: 'soccer-ball',
    char: '⚽',
    name: 'Soccer Ball',
    unicodeHex: 'U+26BD',
    category: 'sports-travel',
    tags: ['soccer', 'football', 'ball', 'sport', 'fifa', 'kick', 'goal', '⚽'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#F8FAFC',
        fillSecondary: '#1E293B',
        stroke: '#0F172A',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const centerPentagon = 'M16.0 11.5 L20.3 14.6 L18.65 19.65 L13.35 19.65 L11.7 14.6 Z';
      const seamsPath = 'M16.0 11.5 V7.2 M20.3 14.6 L24.4 13.3 M18.65 19.65 L21.2 23.1 M13.35 19.65 L10.8 23.1 M11.7 14.6 L7.6 13.3';
      const outerEdgesPath = 'M12.0 4.6 L16.0 7.2 L20.0 4.6 M25.4 8.8 L24.4 13.3 L27.2 16.4 M25.6 22.6 L21.2 23.1 L19.0 27.4 M13.0 27.4 L10.8 23.1 L6.4 22.6 M4.8 16.4 L7.6 13.3 L6.6 8.8';

      const topPatch = 'M16.0 7.2 L12.0 4.6 L13.4 2.5 H18.6 L20.0 4.6 Z';
      const upperRightPatch = 'M24.4 13.3 L25.4 8.8 L28.8 9.8 L29.4 15.2 L27.2 16.4 Z';
      const lowerRightPatch = 'M21.2 23.1 L25.6 22.6 L26.2 26.2 L21.6 29.2 L19.0 27.4 Z';
      const lowerLeftPatch = 'M10.8 23.1 L6.4 22.6 L5.8 26.2 L10.4 29.2 L13.0 27.4 Z';
      const upperLeftPatch = 'M7.6 13.3 L6.6 8.8 L3.2 9.8 L2.6 15.2 L4.8 16.4 Z';

      if (isOutline) {
        const fine = Math.max(0.85, sw * 0.72);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <clipPath id="wimoji-soccer-outline-clip">
            <circle cx="16" cy="16" r="12.2" />
          </clipPath>
          <g clip-path="url(#wimoji-soccer-outline-clip)">
            <path d="${centerPentagon}" />
            <path d="${seamsPath}" stroke-width="${fine}" />
            <path d="${outerEdgesPath}" stroke-width="${fine}" />
          </g>
          <circle cx="16" cy="16" r="12.2" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <clipPath id="wimoji-soccer-sil-clip">
            <circle cx="16" cy="16" r="12.5" />
          </clipPath>
          <circle cx="16" cy="16" r="12.5" fill="${c.primary}" />
          <g clip-path="url(#wimoji-soccer-sil-clip)" fill="none" stroke="#FFFFFF" stroke-width="1.2">
            <path d="${centerPentagon}" />
            <path d="${seamsPath}" />
            <path d="${outerEdgesPath}" />
          </g>
        </g>`;
      }

      const patchColor = isDuotone ? c.secondary : '#1E293B';
      const seamColor = isDuotone ? c.secondary : '#334155';
      const borderCol = isDuotone ? c.stroke : '#0F172A';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-soccer-clip">
            <circle cx="16" cy="16" r="12.5" />
          </clipPath>
        </defs>

        <!-- Flat Ball Base -->
        <circle cx="16" cy="16" r="12.5" fill="${c.primary}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />

        <g clip-path="url(#wimoji-soccer-clip)">
          <!-- Panel Seams -->
          <path d="${seamsPath}" fill="none" stroke="${seamColor}" stroke-width="1.15" opacity="0.82" />
          <path d="${outerEdgesPath}" fill="none" stroke="${seamColor}" stroke-width="1.05" opacity="0.7" />

          <!-- Outer Edge Pentagon Patches -->
          <path d="${topPatch}" fill="${patchColor}" />
          <path d="${upperRightPatch}" fill="${patchColor}" />
          <path d="${lowerRightPatch}" fill="${patchColor}" />
          <path d="${lowerLeftPatch}" fill="${patchColor}" />
          <path d="${upperLeftPatch}" fill="${patchColor}" />

          <!-- Central Black Pentagon Patch -->
          <path d="${centerPentagon}" fill="${patchColor}" />
        </g>

        <!-- Clean Outer Ball Outline -->
        <circle cx="16" cy="16" r="12.5" fill="none" stroke="${borderCol}" stroke-width="1.1" />
      </g>`;
    },
  },
  {
    id: 'baseball',
    char: '⚾',
    name: 'Baseball',
    unicodeHex: 'U+26BE',
    category: 'sports-travel',
    tags: ['baseball', 'ball', 'mlb', 'pitch', 'bat', 'sport', 'strike'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F8FAFC', fillSecondary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      const stitch = opts.style === 'outline' ? c.stroke : c.secondary;
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none">
          <circle cx="16" cy="16" r="12" />
          <path d="M10 5c3 3 3 19 0 22" />
          <path d="M22 5c-3 3-3 19 0 22" />
        </g>`;
      }
      return `${badge}<g>
        <circle cx="16" cy="16" r="12.5" fill="${c.primary}" stroke="#CBD5E1" stroke-width="1" />
        <path d="M9 5c4 4 4 18 0 22" stroke="${stitch}" stroke-width="${opts.strokeWidth}" stroke-dasharray="2 2" fill="none" />
        <path d="M23 5c-4 4-4 18 0 22" stroke="${stitch}" stroke-width="${opts.strokeWidth}" stroke-dasharray="2 2" fill="none" />
      </g>`;
    },
  },
  {
    id: 'flag-in-hole',
    char: '⛳',
    name: 'Flag in Hole',
    unicodeHex: 'U+26F3',
    category: 'sports-travel',
    tags: ['golf', 'flag', 'hole', 'green', 'sport', 'course', 'putt'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#10B981', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}" fill="none">
          <ellipse cx="14" cy="26" rx="8" ry="3" />
          <path d="M14 26V5" />
          <path d="M14 5l9 4-9 4z" />
        </g>`;
      }
      return `${badge}<g>
        <ellipse cx="14" cy="26" rx="8" ry="3" fill="${c.secondary}" />
        <ellipse cx="14" cy="26" rx="3.5" ry="1.5" fill="#0F172A" />
        <path d="M14 26V5" stroke="${c.stroke}" stroke-width="${opts.strokeWidth + 0.5}" stroke-linecap="round" />
        <path d="M14 5l10 4-10 4z" fill="${c.primary}" />
      </g>`;
    },
  },
  {
    id: 'skier',
    char: '⛷',
    name: 'Skier',
    unicodeHex: 'U+26F7',
    category: 'sports-travel',
    tags: ['ski', 'skier', 'snow', 'winter', 'mountain', 'slope', 'sport'],
    renderContent: (opts) => {
      const layers: PersonLayer[] = [
        { d: 'M0 28.4 L32 18.6 V32 H0 Z', kind: 'item', fill: '#E3F2FD' },
        tube('mark', [[26.6, 14.6], [22.4, 27]], 1, '#78909C'),
        tube('item', [[2.6, 27.4], [25.4, 21.6]], 2.2, '#1E88E5'),
        ...legOf([13.6, 15.4], [18.6, 19.4], [16.6, 23.6], 1),
        ...legOf([14.6, 15.4], [19.8, 20], [11.4, 24.6], -1),
        tube('shirt', [[13.8, 15.6], [18.8, 10.4]], 5.6),
        ...armOf([18.4, 11.2], [22, 14.6], [26.2, 14.6]),
        ...headOf(21.4, 6.8, 3.2, 3.5),
        { d: 'M18.4 5.8 C18.4 3.2 20 2.8 21.4 2.8 C22.8 2.8 24.4 3.2 24.4 5.8 C23 5 19.8 5 18.4 5.8 Z', kind: 'item', fill: '#E53935' },
        { d: 'M22 6 H25 V7.6 H22 Z', kind: 'item', fill: '#37474F' },
      ];
      return renderPerson(
        opts,
        layers,
        (ink, mouthFill, o, s, d, c) => {
          return personLine(ink, 'M21.2 9.4 C22 10 23 10 23.8 9.4', 0.8);
        },
        'skier',
      );
    },
  },
  {
    id: 'ice-skate',
    char: '⛸',
    name: 'Ice Skate',
    unicodeHex: 'U+26F8',
    category: 'sports-travel',
    tags: ['ice skate', 'skating', 'blade', 'winter', 'ice', 'figure skating', '⛸'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#F8FAFC',
        fillSecondary: '#94A3B8',
        fillAccent: '#B45309',
        stroke: '#334155',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Graceful figure skate facing left
      const bootPath =
        'M14.2 5.4 C16.6 4.8 19.6 5.2 21.6 6.2 L20.8 14.8 C21.8 16.4 23.0 17.8 23.2 20.6 H6.2 C4.6 20.6 4.2 18.6 5.6 17.6 C7.6 16.2 11.4 15.2 13.0 13.4 C13.6 10.6 13.9 7.8 14.2 5.4 Z';
      const soleHeel =
        'M5.8 20.6 H23.2 V22.4 H18.2 V23.4 H15.8 V21.9 H6.2 Z';
      const bladePath =
        'M3.6 25.0 C3.2 26.6 4.4 27.6 6.6 27.6 H25.6 C26.6 27.6 27.4 27.0 27.4 26.2 H6.6 C5.2 26.2 4.6 25.6 4.8 24.8';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${bootPath}" />
          <!-- Laces & Heel Counter -->
          <path d="M13.5 8.6 L15.8 9.2 M13.2 11.0 L15.5 11.6 M12.6 13.4 L14.8 14.2" stroke-width="${fine}" />
          <line x1="6.2" y1="20.6" x2="23.2" y2="20.6" stroke-width="${fine}" />
          <!-- Blade Stanchions & Curled Rocker Blade -->
          <line x1="9.2" y1="21.6" x2="9.2" y2="26.2" />
          <line x1="20.4" y1="22.4" x2="20.4" y2="26.2" />
          <path d="M3.6 24.6 C3.2 26.8 4.8 27.6 7.0 27.6 H26.8" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${bootPath}" fill="${c.primary}" />
          <path d="M13.5 8.6 L15.8 9.2 M13.2 11.0 L15.5 11.6 M12.6 13.4 L14.8 14.2" stroke="#FFFFFF" stroke-width="1.15" />
          <path d="${soleHeel}" fill="${c.primary}" />
          <line x1="9.2" y1="21.4" x2="9.2" y2="26.4" stroke="${c.primary}" stroke-width="2.0" />
          <line x1="20.4" y1="22.2" x2="20.4" y2="26.4" stroke="${c.primary}" stroke-width="2.0" />
          <path d="M3.6 24.6 C3.2 26.8 4.8 27.6 7.0 27.6 H26.8" stroke="${c.primary}" stroke-width="2.0" fill="none" />
        </g>`;
      }

      const bootCol = c.primary;
      const bladeCol = isDuotone ? c.secondary : c.secondary;
      const soleCol = isDuotone ? c.stroke : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Metallic Stanchions & Steel Rocker Blade with Toe Pick -->
        <rect x="8.2" y="21.4" width="2.0" height="4.8" fill="${bladeCol}" stroke="${c.stroke}" stroke-width="0.65" />
        <rect x="19.4" y="22.2" width="2.0" height="4.0" fill="${bladeCol}" stroke="${c.stroke}" stroke-width="0.65" />
        <path d="${bladePath}" fill="#CBD5E1" stroke="${c.stroke}" stroke-width="0.85" />
        <line x1="6.8" y1="27.0" x2="26.4" y2="27.0" stroke="#FFFFFF" stroke-width="0.55" opacity="0.7" />

        <!-- Stacked Brown Leather Sole & Heel Block -->
        <path d="${soleHeel}" fill="${soleCol}" stroke="#78350F" stroke-width="0.7" />

        <!-- Sculpted White Leather Figure Boot -->
        <path d="${bootPath}" fill="${bootCol}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.95" />
        <!-- Subtle Ankle & Heel Counter Shading -->
        <path d="M18.4 6.2 C19.8 6.4 20.6 7.0 20.8 14.8 C21.8 16.4 23.0 17.8 23.2 20.6 H16.6 Q17.6 15.2 18.4 6.2 Z" fill="#E2E8F0" opacity="0.55" />
        <path d="${bootPath}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Top Fur/Ankle Trim & Crisscross Lacing -->
        <path d="M14.2 5.4 C16.6 4.8 19.6 5.2 21.6 6.2" fill="none" stroke="#94A3B8" stroke-width="1.4" />
        <path d="M13.5 8.6 L15.8 9.2 M13.2 11.0 L15.5 11.6 M12.6 13.4 L14.8 14.2 M11.4 15.4 L13.4 16.2" stroke="#64748B" stroke-width="1.05" />
      </g>`;
    },
  },
  {
    id: 'person-bouncing-ball',
    char: '⛹',
    name: 'Person Bouncing Ball',
    unicodeHex: 'U+26F9',
    category: 'sports-travel',
    tags: ['basketball', 'dribble', 'ball', 'athlete', 'sport', 'bounce', 'player'],
    renderContent: (opts) => {
      const layers: PersonLayer[] = [
        { d: personEllipse(22.4, 30.2, 3, 0.8), kind: 'mark', fill: '#CFD8DC' },
        ...legOf([13.6, 19.6], [10.6, 24.6], [8, 29.2], -1),
        ...armOf([12.6, 12.4], [8.4, 15], [6.4, 11.6]),
        tube('shirt', [[14.6, 11.4], [14, 19.8]], 6.4),
        ...legOf([15, 19.8], [18.4, 24.2], [17.6, 29.2], 1),
        ...armOf([16.4, 12.4], [20.4, 15.6], [21.6, 20]),
        ...headOf(14.8, 6, 3.5, 3.8),
        { d: personCircle(22.4, 24.6, 3.4), kind: 'item', fill: '#F97316' },
        { d: 'M19 24.6 H25.8 M22.4 21.2 V28 M20 22.2 C21.4 23.6 21.4 25.6 20 27 M24.8 22.2 C23.4 23.6 23.4 25.6 24.8 27', kind: 'mark', w: 0.5, fill: '#7C2D12' },
      ];
      return mirrorFigure(renderPerson(
        opts,
        layers,
        (ink, mouthFill, o, s, d, c) => {
          return faceAt(ink, 14.8, 6, 1);
        },
        'bounce',
      ));
    },
  },
  {
    id: 'sailboat',
    char: '⛵',
    name: 'Sailboat',
    unicodeHex: 'U+26F5',
    category: 'sports-travel',
    tags: ['sailboat', 'yacht', 'boat', 'sea', 'ocean', 'sailing', 'travel'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F59E0B', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M15 5v16" />
          <path d="M15 5l9 14H15z" />
          <path d="M13 9l-6 10h6z" />
          <path d="M5 24l3 3h16l3-3z" />
        </g>`;
      }
      return `${badge}<g>
        <path d="M15 4v17" stroke="#1E293B" stroke-width="${opts.strokeWidth}" stroke-linecap="round" />
        <path d="M15 4l10 15H15z" fill="${c.primary}" />
        <path d="M13 8L6 19h7z" fill="${c.secondary}" />
        <path d="M4 23l3.5 4.5h17L28 23z" fill="#334155" />
      </g>`;
    },
  },
  {
    id: 'ferry',
    char: '⛴',
    name: 'Ferry',
    unicodeHex: 'U+26F4',
    category: 'sports-travel',
    tags: ['ferry', 'ship', 'boat', 'passenger', 'cruise', 'transit', 'water'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#1D4ED8',
        fillSecondary: '#F8FAFC',
        fillAccent: '#EF4444',
        stroke: '#1E3A8A',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const wavesPath = 'M2.5 25.5 Q5.5 24.0 8.5 25.5 T14.5 25.5 T20.5 25.5 T26.5 25.5 T29.5 25.5';
      const hullPath = 'M3.5 20.5 H28.5 L26.0 25.6 H6.0 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Funnel Smokestack & Bridge Mast -->
          <rect x="11.5" y="6.8" width="2.6" height="3.2" stroke-width="${fine}" />
          <line x1="18.0" y1="6.4" x2="18.0" y2="10.0" stroke-width="${fine}" />
          <!-- Upper & Lower Passenger Decks -->
          <path d="M9.5 14.5 L10.8 10.0 H21.6 L23.5 14.5" />
          <path d="M6.2 20.5 L7.6 14.5 H24.8 L26.2 20.5" />
          <!-- Cabin Windows -->
          <path d="M12.5 12.2 H15.5 M17.5 12.2 H20.2" stroke-width="${fine}" />
          <circle cx="10.5" cy="17.5" r="0.8" stroke-width="${fine}" />
          <circle cx="14.2" cy="17.5" r="0.8" stroke-width="${fine}" />
          <circle cx="17.8" cy="17.5" r="0.8" stroke-width="${fine}" />
          <circle cx="21.5" cy="17.5" r="0.8" stroke-width="${fine}" />
          <!-- Hull & Ocean Waves -->
          <path d="${hullPath}" />
          <path d="${wavesPath}" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <rect x="11.5" y="6.8" width="2.8" height="3.4" fill="${c.primary}" />
          <line x1="18.0" y1="6.2" x2="18.0" y2="10.0" stroke="${c.primary}" stroke-width="1.2" />
          <path d="M9.5 14.5 L10.8 10.0 H21.6 L23.5 14.5 Z" fill="${c.primary}" />
          <path d="M6.2 20.5 L7.6 14.5 H24.8 L26.2 20.5 Z" fill="${c.primary}" />
          <path d="${hullPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.7" />
          <path d="M12.2 12.2 H15.6 M17.4 12.2 H20.4" stroke="#FFFFFF" stroke-width="1.2" />
          <g fill="#FFFFFF">
            <circle cx="10.5" cy="17.5" r="0.95" />
            <circle cx="14.2" cy="17.5" r="0.95" />
            <circle cx="17.8" cy="17.5" r="0.95" />
            <circle cx="21.5" cy="17.5" r="0.95" />
          </g>
          <path d="${wavesPath}" fill="none" stroke="${c.primary}" stroke-width="1.5" />
        </g>`;
      }

      const hullFill = c.primary;
      const deckFill = isDuotone ? c.secondary : '#F8FAFC';
      const deckStroke = isDuotone ? c.stroke : '#94A3B8';
      const stackFill = isDuotone ? c.accent : '#EF4444';
      const windowFill = isDuotone ? c.stroke : '#0284C7';
      const waveStroke = isDuotone ? c.primary : '#0EA5E9';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Smokestack & Radar Mast -->
        <rect x="11.5" y="6.8" width="2.8" height="3.6" rx="0.4" fill="${stackFill}" />
        <rect x="11.5" y="6.8" width="2.8" height="1.1" fill="#0F172A" />
        <line x1="18.0" y1="6.2" x2="18.0" y2="10.0" stroke="#64748B" stroke-width="1.15" />

        <!-- Upper Navigation Bridge Deck -->
        <path d="M9.5 14.5 L10.8 10.0 H21.6 L23.5 14.5 Z" fill="${deckFill}" stroke="${deckStroke}" stroke-width="0.75" />
        <rect x="12.2" y="11.4" width="3.6" height="1.8" rx="0.4" fill="${windowFill}" />
        <rect x="17.2" y="11.4" width="3.4" height="1.8" rx="0.4" fill="${windowFill}" />

        <!-- Main Passenger Deck & Portholes -->
        <path d="M6.2 20.5 L7.6 14.5 H24.8 L26.2 20.5 Z" fill="${deckFill}" stroke="${deckStroke}" stroke-width="0.8" />
        <g fill="${windowFill}">
          <circle cx="10.5" cy="17.5" r="0.95" />
          <circle cx="14.2" cy="17.5" r="0.95" />
          <circle cx="17.8" cy="17.5" r="0.95" />
          <circle cx="21.5" cy="17.5" r="0.95" />
        </g>

        <!-- Navy Hull & Red Waterline Stripe -->
        <path d="${hullPath}" fill="${hullFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="#1E3A8A" stroke-width="0.8" />
        <line x1="4.8" y1="23.2" x2="27.2" y2="23.2" stroke="${stackFill}" stroke-width="1.1" />

        <!-- Ocean Water Waves -->
        <path d="M2.5 25.4 Q5.5 24.0 8.5 25.4 T14.5 25.4 T20.5 25.4 T26.5 25.4 T29.5 25.4 V28.5 H2.5 Z" fill="#38BDF8" opacity="${isDuotone ? '0.35' : '0.45'}" />
        <path d="${wavesPath}" fill="none" stroke="${waveStroke}" stroke-width="1.45" />
      </g>`;
    },
  },
  {
    id: 'airplane',
    char: '✈',
    name: 'Airplane',
    unicodeHex: 'U+2708',
    category: 'sports-travel',
    tags: ['airplane', 'flight', 'fly', 'plane', 'travel', 'airport', 'holiday', 'trip', 'commercial airplane', 'aviation', 'sideways', '✈', '✈️'],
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
          <g transform="rotate(45 16 16)">
            <path d="${jetPath}" />
            <path d="${cockpitPath}" stroke-width="${fine}" />
            <path d="M8.5 15.2 V13.6 H10.4 V14.2 M21.6 14.2 V13.6 H23.5 V15.2" stroke-width="${fine}" />
            <line x1="16" y1="24.0" x2="16" y2="28.4" stroke-width="${fine}" />
          </g>
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round" transform="rotate(45 16 16)">
          <rect x="8.3" y="13.4" width="2.1" height="3.2" rx="0.9" fill="${c.primary}" />
          <rect x="21.6" y="13.4" width="2.1" height="3.2" rx="0.9" fill="${c.primary}" />
          <path d="${jetPath}" fill="${c.primary}" />
          <path d="${cockpitPath}" fill="#FFFFFF" />
          <line x1="16" y1="23.8" x2="16" y2="28.4" stroke="#FFFFFF" stroke-width="0.8" />
        </g>`;
      }

      const bodyFill = isDuotone ? c.primary : c.secondary;
      const accentFill = isDuotone ? c.secondary : c.primary;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round" transform="rotate(45 16 16)">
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
    id: 'tent',
    char: '⛺',
    name: 'Tent',
    unicodeHex: 'U+26FA',
    category: 'sports-travel',
    tags: ['tent', 'camping', 'camp', 'outdoors', 'nature', 'hike', 'shelter', '⛺'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#F59E0B',
        fillSecondary: '#EA580C',
        fillAccent: '#16A34A',
        stroke: '#9A3412',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Pitched 3D camping tent centered cleanly on grass mound
      const tentBody = 'M16.0 6.8 L4.2 25.0 H27.8 Z';
      const rightPanel = 'M16.0 6.8 L22.2 25.0 H27.8 Z';
      const doorOpening = 'M16.0 13.6 L11.4 25.0 H20.6 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Tent Canvas & Side Flank Seam -->
          <path d="${tentBody}" />
          <line x1="16.0" y1="6.8" x2="21.8" y2="25.0" stroke-width="${fine}" />
          <!-- Open Tent Doorway & Rolled Flaps -->
          <path d="${doorOpening}" />
          <line x1="16.0" y1="13.6" x2="16.0" y2="25.0" stroke-width="${fine}" />
          <!-- Guy Lines & Ground Line -->
          <path d="M5.6 22.8 L2.6 25.2 M26.4 22.8 L29.4 25.2" stroke-width="${fine}" />
          <line x1="2.2" y1="25.2" x2="29.8" y2="25.2" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${tentBody}" fill="${c.primary}" />
          <path d="${doorOpening}" fill="#FFFFFF" />
          <path d="M5.6 22.8 L2.6 25.4 M26.4 22.8 L29.4 25.4" stroke="${c.primary}" stroke-width="1.2" />
          <path d="M2.2 25.6 Q16 24.4 29.8 25.6" stroke="${c.primary}" stroke-width="1.8" fill="none" />
        </g>`;
      }

      const mainGold = c.primary;
      const sideOrange = isDuotone ? c.secondary : c.secondary;
      const grassCol = isDuotone ? c.secondary : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Subtle Meadow Ground Base -->
        <path d="M2.4 25.8 Q16 23.6 29.6 25.8 V27.4 H2.4 Z" fill="${grassCol}" opacity="${isDuotone ? '0.55' : '0.88'}" />

        <!-- Guy Lines & Stakes -->
        <line x1="5.8" y1="22.4" x2="2.8" y2="25.4" stroke="#78350F" stroke-width="0.95" />
        <line x1="26.2" y1="22.4" x2="29.2" y2="25.4" stroke="#78350F" stroke-width="0.95" />
        <line x1="2.5" y1="24.8" x2="3.1" y2="26.0" stroke="#475569" stroke-width="1.1" />
        <line x1="29.5" y1="24.8" x2="28.9" y2="26.0" stroke="#475569" stroke-width="1.1" />

        <!-- Tent Canopy & Shaded Right Flank -->
        <path d="${tentBody}" fill="${mainGold}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <path d="${rightPanel}" fill="${sideOrange}" opacity="${isDuotone ? '0.65' : '0.88'}" />
        <path d="${tentBody}" fill="none" stroke="${c.stroke}" stroke-width="1.0" />

        <!-- Rolled-Back Door Flaps & Dark Interior -->
        <path d="${doorOpening}" fill="#451A03" stroke="${c.stroke}" stroke-width="0.75" />
        <path d="M16.0 13.6 L11.4 25.0 L9.8 25.0 Q12.0 19.2 16.0 13.6 Z" fill="#FEF3C7" stroke="${c.stroke}" stroke-width="0.55" />
        <path d="M16.0 13.6 L20.6 25.0 L22.2 25.0 Q20.0 19.2 16.0 13.6 Z" fill="#FDE68A" stroke="${c.stroke}" stroke-width="0.55" />
        <line x1="16.0" y1="13.8" x2="16.0" y2="25.0" stroke="#9A3412" stroke-width="0.6" opacity="0.5" />
      </g>`;
    },
  },
  {
    id: 'mountain',
    char: '⛰',
    name: 'Mountain',
    unicodeHex: 'U+26F0',
    category: 'sports-travel',
    tags: ['mountain', 'peak', 'hike', 'climb', 'nature', 'alps', 'rocky'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#78716C',
        fillSecondary: '#16A34A',
        fillAccent: '#57534E',
        stroke: '#334155',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.6);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const backPeak = 'M16.5 22.5 L22.2 12.2 L29.2 26.5 H16.5 Z';
      const mainPeak = 'M2.8 26.5 L8.8 16.0 L10.6 17.2 L14.4 7.0 L21.0 21.0 L24.5 26.5 Z';
      const foothills = 'M2.8 26.5 Q8.5 21.6 15.0 23.6 Q21.5 21.2 29.2 26.5 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M18.8 18.2 L22.2 12.2 L29.2 26.5 H2.8 L8.8 16.0 L10.6 17.2 L14.4 7.0 L21.0 21.0 L24.5 26.5" />
          <path d="M14.4 7.0 L13.4 13.5 L15.2 18.2 L14.0 23.6" stroke-width="${fine}" />
          <path d="M4.5 24.4 Q10.0 21.8 15.0 23.6 Q20.8 21.5 27.6 24.8" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${backPeak}" fill="${c.primary}" opacity="0.7" />
          <path d="${mainPeak}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.6" />
          <path d="M14.4 7.0 L13.4 13.5 L15.2 18.2 L14.0 23.6" fill="none" stroke="#FFFFFF" stroke-width="0.9" />
          <path d="${foothills}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.85" />
        </g>`;
      }

      const rockLit = c.primary;
      const rockDark = isDuotone ? c.accent : '#57534E';
      const hillFill = c.secondary;
      const hillDark = isDuotone ? c.stroke : '#15803D';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Distant Right Ridge -->
        <path d="${backPeak}" fill="${rockDark}" />
        <!-- Main Rocky Mountain Facets -->
        <path d="${mainPeak}" fill="${rockLit}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <path d="M14.4 7.0 L13.4 13.5 L15.2 18.2 L14.0 26.5 H24.5 L21.0 21.0 Z" fill="${rockDark}" fill-opacity="${isDuotone ? '0.65' : '1'}" />
        <!-- Crag Ridge Highlight -->
        <path d="M14.4 7.0 L13.4 13.5 L15.2 18.2 L14.0 23.6" fill="none" stroke="#D6D3D1" stroke-width="0.6" opacity="0.65" />
        <!-- Verdant Green Foothills -->
        <path d="${foothills}" fill="${hillFill}" />
        <path d="M15.0 23.6 Q21.5 21.2 29.2 26.5 H14.8 Z" fill="${hillDark}" opacity="0.45" />
      </g>`;
    },
  },
  {
    id: 'umbrella-on-ground',
    char: '⛱',
    name: 'Umbrella on Ground',
    unicodeHex: 'U+26F1',
    category: 'sports-travel',
    tags: ['beach umbrella', 'sunshade', 'summer', 'vacation', 'resort', 'sand', 'holiday'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F43F5E', fillSecondary: '#FBBF24', stroke: '#BE123C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M16 6v21" />
          <path d="M6 16c0-6 4.5-10 10-10s10 4 10 10H6z" />
          <path d="M11 27c2-1 8-1 10 0" />
        </g>`;
      }
      return `${badge}<g>
        <path d="M16 6v21" stroke="#334155" stroke-width="${opts.strokeWidth}" stroke-linecap="round" />
        <path d="M6 16c0-6 4.5-10 10-10s10 4 10 10H6z" fill="${c.primary}" />
        <path d="M11 16c0-6 2.5-10 5-10s5 4 5 10H11z" fill="${c.secondary}" />
        <ellipse cx="16" cy="27" rx="7" ry="2" fill="#FDE68A" />
      </g>`;
    },
  },
  {
    id: 'fountain',
    char: '⛲',
    name: 'Fountain',
    unicodeHex: 'U+26F2',
    category: 'sports-travel',
    tags: ['fountain', 'water', 'park', 'spray', 'plaza', 'fount'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#38BDF8',
        fillSecondary: '#CBD5E1',
        fillAccent: '#0284C7',
        stroke: '#0284C7',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.6);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Cascading Water Plumes -->
          <path d="M16 14.5 V4.5" />
          <path d="M16 12.5 C16 6.2 9.2 6.0 7.5 14.5" stroke-width="${fine}" />
          <path d="M16 12.5 C16 6.2 22.8 6.0 24.5 14.5" stroke-width="${fine}" />
          <path d="M11.8 16.5 C9.2 17.5 8.5 20.5 8.5 23.2" stroke-width="${fine}" />
          <path d="M20.2 16.5 C22.8 17.5 23.5 20.5 23.5 23.2" stroke-width="${fine}" />
          <!-- Upper Stone Bowl & Column -->
          <path d="M10.0 15.2 H22.0 C21.5 17.6 19.2 18.6 16.0 18.6 C12.8 18.6 10.5 17.6 10.0 15.2 Z" />
          <path d="M14.2 18.6 V23.8 H17.8 V18.6" stroke-width="${fine}" />
          <!-- Lower Stone Basin -->
          <ellipse cx="16" cy="24.0" rx="11.0" ry="2.8" />
          <path d="M5.0 24.0 V26.0 C5.0 27.8 9.9 29.0 16.0 29.0 C22.1 29.0 27.0 27.8 27.0 26.0 V24.0" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="M16 14.8 V4.8" stroke="${c.primary}" stroke-width="1.8" fill="none" />
          <path d="M16 12.2 C15.8 6.0 9.0 5.8 7.5 14.8" stroke="${c.primary}" stroke-width="1.35" fill="none" />
          <path d="M16 12.2 C16.2 6.0 23.0 5.8 24.5 14.8" stroke="${c.primary}" stroke-width="1.35" fill="none" />
          <path d="M10.4 16.8 C8.6 18.2 8.2 21.0 8.2 23.4 M21.6 16.8 C23.4 18.2 23.8 21.0 23.8 23.4" stroke="${c.primary}" stroke-width="1.15" fill="none" />
          <path d="M10.0 15.2 H22.0 C21.5 17.6 19.2 18.6 16.0 18.6 C12.8 18.6 10.5 17.6 10.0 15.2 Z" fill="${c.primary}" />
          <rect x="14.2" y="18.2" width="3.6" height="5.6" fill="${c.primary}" />
          <path d="M5.0 24.0 V26.0 C5.0 27.8 9.9 29.0 16.0 29.0 C22.1 29.0 27.0 27.8 27.0 26.0 V24.0 Z" fill="${c.primary}" />
          <ellipse cx="16" cy="24.0" rx="11.0" ry="2.8" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.7" />
        </g>`;
      }

      const stoneLight = isDuotone ? c.secondary : '#E2E8F0';
      const stoneDark = isDuotone ? c.stroke : '#94A3B8';
      const stoneEdge = isDuotone ? c.stroke : '#64748B';
      const waterBright = isDuotone ? c.primary : '#7DD3FC';
      const waterDeep = isDuotone ? c.accent : '#0284C7';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Lower Stone Basin & Shimmering Pool -->
        <path d="M5.0 24.0 V26.0 C5.0 27.8 9.9 29.0 16.0 29.0 C22.1 29.0 27.0 27.8 27.0 26.0 V24.0 Z" fill="${stoneDark}" stroke="${stoneEdge}" stroke-width="0.75" />
        <ellipse cx="16" cy="24.0" rx="11.0" ry="2.8" fill="${stoneLight}" stroke="${stoneEdge}" stroke-width="0.75" />
        <ellipse cx="16" cy="24.1" rx="9.4" ry="2.0" fill="${waterDeep}" />
        <path d="M10.5 24.2 Q16 25.0 21.5 24.2" fill="none" stroke="#E0F2FE" stroke-width="0.65" opacity="0.75" />

        <!-- Center Pedestal Column & Lower Spill Arcs -->
        <rect x="14.2" y="18.2" width="3.6" height="5.8" fill="${stoneDark}" stroke="${stoneEdge}" stroke-width="0.65" />
        <path d="M10.8 16.6 C8.8 17.8 8.2 20.8 8.2 23.8" fill="none" stroke="${waterBright}" stroke-width="1.35" />
        <path d="M21.2 16.6 C23.2 17.8 23.8 20.8 23.8 23.8" fill="none" stroke="${waterBright}" stroke-width="1.35" />

        <!-- Upper Scalloped Stone Bowl -->
        <path d="M10.0 15.2 H22.0 C21.5 17.6 19.2 18.6 16.0 18.6 C12.8 18.6 10.5 17.6 10.0 15.2 Z" fill="${stoneLight}" stroke="${stoneEdge}" stroke-width="0.75" />
        <ellipse cx="16" cy="15.2" rx="5.4" ry="1.0" fill="${waterDeep}" />

        <!-- Tall Sparkling Water Jet & Cascading Spray -->
        <path d="M16 15.2 V4.8" stroke="${waterBright}" stroke-width="2.1" />
        <path d="M16 15.2 V5.6" stroke="#FFFFFF" stroke-width="0.8" opacity="0.85" />
        <path d="M16 11.8 C15.6 5.8 9.2 5.8 7.6 14.8" fill="none" stroke="${waterBright}" stroke-width="1.45" />
        <path d="M16 11.8 C16.4 5.8 22.8 5.8 24.4 14.8" fill="none" stroke="${waterBright}" stroke-width="1.45" />
        <circle cx="9.6" cy="5.6" r="0.65" fill="#E0F2FE" />
        <circle cx="22.4" cy="5.6" r="0.65" fill="#E0F2FE" />
        <circle cx="16.0" cy="3.6" r="0.7" fill="#FFFFFF" />
      </g>`;
    },
  },
];