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

// Bicycle with a rider, drawn through a transform so the same bike can be tilted for mountain biking
const cyclistLayers = (t: (p: Pt) => Pt, crouch: number, helmet = '#1E88E5'): PersonLayer[] => {
  const P = (x: number, y: number): Pt => t([x, y]);
  const wheel = (x: number, y: number): PersonLayer[] => {
    const c = P(x, y);
    return [
      { d: personCircle(c[0], c[1], 4.6), kind: 'mark', w: 1.8, fill: '#455A64' },
      { d: personCircle(c[0], c[1], 0.9), kind: 'mark', w: 1.2, fill: '#90A4AE' },
    ];
  };
  const frame = (pts: number[][]): PersonLayer => tube('mark', pts.map((p) => P(p[0], p[1])), 1.7, '#E53935');
  const hipP = P(11.6, 14.6 - crouch);
  return [
    ...wheel(6, 23),
    ...wheel(26, 23),
    frame([[6, 23], [12.6, 23], [11.2, 15.2], [6, 23]]),
    frame([[11.2, 15.2], [21, 14.8], [12.6, 23]]),
    frame([[21, 14.8], [26, 23]]),
    tube('mark', [P(10.8, 14.4), P(11.4, 15.8)], 2.2, '#263238'),
    tube('mark', [P(20.6, 14.8), P(22, 11.8), P(24, 12.2)], 1.5, '#263238'),
    ...legOf(hipP, P(17.8, 16.2), P(15.2, 21.6), 1),
    ...legOf(hipP, P(10.4, 19.8), P(11.4, 25.2), -1),
    tube('shirt', [hipP, P(18.2, 8.8 - crouch * 0.4)], 5.4),
    ...armOf(P(17.6, 9.6 - crouch * 0.4), P(20.8, 12.6), P(22.8, 12.6)),
    ...headOf(...P(20.6, 5.6 - crouch * 0.4), 3.2, 3.5),
    { d: (() => { const h = P(20.6, 5.6 - crouch * 0.4); return `M${h[0] - 3.4} ${h[1] - 0.6} C${h[0] - 3.4} ${h[1] - 4.4} ${h[0] - 1.6} ${h[1] - 4.6} ${h[0]} ${h[1] - 4.6} C${h[0] + 1.6} ${h[1] - 4.6} ${h[0] + 3.4} ${h[1] - 4.4} ${h[0] + 3.4} ${h[1] - 0.6} C${h[0] + 1.6} ${h[1] - 2.2} ${h[0] - 1.6} ${h[1] - 2.2} ${h[0] - 3.4} ${h[1] - 0.6} Z`; })(), kind: 'item', fill: helmet },
  ];
};

export const transportTransitIcons: WimojiIconDef[] = [
  {
    id: 'monorail',
    char: '🚝',
    name: 'Monorail',
    unicodeHex: 'U+1F69D',
    category: 'sports-travel',
    tags: ['monorail', 'train', 'transit', 'rail', 'elevated', 'beam', 'public transit', 'commute', '🚝'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#2563EB', fillSecondary: '#94A3B8', fillAccent: '#38BDF8', stroke: '#1E3A8A' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-monorail-clip-${opts.style}`;

      // Streamlined monorail car facing left, straddling the elevated guideway beam
      const trainPath = 'M29.0 8.8 H13.4 C10.4 8.8 7.8 10.6 5.4 13.8 C4.0 15.6 3.2 17.4 3.2 18.8 C3.2 19.6 3.8 20.2 4.8 20.2 H29.0 Z';
      const beamPath = 'M2.2 20.2 H29.8 V23.2 H2.2 Z';
      const pylonPath = 'M12.8 23.2 H19.2 L18.2 25.0 V29.0 H13.8 V25.0 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Streamlined Monorail Cab -->
          <path d="${trainPath}" />
          <!-- Sloped Cockpit Glass & Passenger Windows -->
          <path d="M12.2 10.2 L7.4 14.8 H13.0 V10.2 Z" stroke-width="${fine}" />
          <rect x="15.2" y="10.8" width="4.4" height="3.8" rx="0.6" stroke-width="${fine}" />
          <rect x="21.2" y="10.8" width="4.4" height="3.8" rx="0.6" stroke-width="${fine}" />
          <!-- Speed Trim & Headlight -->
          <line x1="4.4" y1="16.8" x2="28.8" y2="16.8" stroke-width="${fine}" />
          <!-- Elevated Concrete Guideway Beam & Support Pylon -->
          <path d="${beamPath}" />
          <path d="${pylonPath}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <defs>
            <clipPath id="${clipId}">
              <path d="${trainPath}" />
            </clipPath>
          </defs>
          <!-- Pylon & Guideway Beam -->
          <path d="${pylonPath}" fill="${c.primary}" />
          <rect x="2.2" y="20.4" width="27.6" height="3.0" rx="0.6" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.7" />
          <!-- Monorail Body & Cutouts -->
          <path d="${trainPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.7" />
          <g clip-path="url(#${clipId})">
            <path d="M12.2 10.2 L7.4 14.8 H13.0 V10.2 Z" fill="#FFFFFF" />
            <rect x="15.2" y="10.8" width="4.4" height="3.8" rx="0.6" fill="#FFFFFF" />
            <rect x="21.2" y="10.8" width="4.4" height="3.8" rx="0.6" fill="#FFFFFF" />
            <line x1="3.2" y1="16.8" x2="29.0" y2="16.8" stroke="#FFFFFF" stroke-width="1.2" />
          </g>
        </g>`;
      }

      const bodyBlue = c.primary;
      const beamGrey = isDuotone ? c.secondary : c.secondary;
      const pylonGrey = isDuotone ? c.stroke : '#64748B';
      const winBlue = isDuotone ? c.stroke : c.accent;
      const stripeCol = isDuotone ? '#F8FAFC' : '#FBBF24';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${trainPath}" />
          </clipPath>
        </defs>

        <!-- Concrete Pylon Pillar & Shadow -->
        <path d="${pylonPath}" fill="${pylonGrey}" stroke="#475569" stroke-width="0.75" />
        <rect x="13.8" y="23.2" width="4.4" height="1.2" fill="#334155" opacity="0.45" />

        <!-- Elevated Guideway Beam -->
        <rect x="2.2" y="20.2" width="27.6" height="3.1" rx="0.6" fill="${beamGrey}" stroke="#64748B" stroke-width="0.8" />
        <line x1="2.8" y1="21.2" x2="29.2" y2="21.2" stroke="#CBD5E1" stroke-width="0.75" opacity="0.8" />

        <!-- Streamlined Monorail Car Body -->
        <path d="${trainPath}" fill="${bodyBlue}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Clean White Upper Cabin Band -->
          <rect x="3" y="8.8" width="26.5" height="6.8" fill="#F8FAFC" opacity="${isDuotone ? '0.75' : '0.95'}" />
          <!-- Golden Yellow Speed Stripe -->
          <rect x="3" y="15.8" width="26.5" height="1.7" fill="${stripeCol}" />
          <!-- Straddle Skirt Shrouds Over Beam -->
          <rect x="8.6" y="18.6" width="5.0" height="2.0" rx="0.5" fill="#1E293B" />
          <rect x="20.6" y="18.6" width="5.0" height="2.0" rx="0.5" fill="#1E293B" />
          <!-- Wrap-Around Cockpit Glass & Passenger Windows -->
          <path d="M12.4 10.0 L7.0 14.8 H13.2 V10.0 Z" fill="#0F172A" />
          <path d="M12.0 10.8 L8.4 14.0 H12.4 V10.8 Z" fill="${winBlue}" opacity="0.65" />
          <rect x="15.2" y="10.8" width="4.4" height="3.8" rx="0.6" fill="${winBlue}" stroke="#0284C7" stroke-width="0.5" />
          <rect x="21.2" y="10.8" width="4.4" height="3.8" rx="0.6" fill="${winBlue}" stroke="#0284C7" stroke-width="0.5" />
          <!-- Warm Nose Headlight -->
          <ellipse cx="4.8" cy="17.5" rx="1.15" ry="0.75" fill="#FEF08A" />
        </g>
        <path d="${trainPath}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />
      </g>`;
    },
  },
  {
    id: 'mountain-railway',
    char: '🚞',
    name: 'Mountain Railway',
    unicodeHex: 'U+1F69E',
    category: 'sports-travel',
    tags: ['mountain railway', 'funicular', 'incline', 'cog railway', 'train', 'alpine', 'slope', '🚞'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#22C55E',
        fillSecondary: '#F8FAFC',
        fillAccent: '#FBBF24',
        stroke: '#15803D',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Angled railway car built from 🚃 railway-car base climbing a -26° mountain track
      const carRot = 'translate(15.2 17.6) rotate(-26) scale(0.78) translate(-16 -17.5)';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <mask id="wimoji-mtn-rail-outline-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
            <rect x="0" y="0" width="32" height="32" fill="#FFFFFF" />
            <g transform="${carRot}">
              <rect x="3" y="9" width="26" height="14" rx="2.5" fill="#000000" />
            </g>
          </mask>
          <g mask="url(#wimoji-mtn-rail-outline-mask)">
            <!-- Alpine Mountain Peak Behind -->
            <path d="M2.5 23.5 L10.2 8.2 L16.2 15.8 L22.0 6.5 L29.5 14.5" stroke-width="${fine}" />
            <!-- Angled Cog Railway Track & Sleepers -->
            <line x1="2.2" y1="28.2" x2="29.8" y2="14.7" />
            <line x1="6.4" y1="27.8" x2="5.1" y2="25.2" stroke-width="${fine}" />
            <line x1="12.2" y1="25.0" x2="10.9" y2="22.4" stroke-width="${fine}" />
            <line x1="18.0" y1="22.1" x2="16.7" y2="19.5" stroke-width="${fine}" />
            <line x1="23.8" y1="19.3" x2="22.5" y2="16.7" stroke-width="${fine}" />
            <line x1="29.2" y1="16.6" x2="27.9" y2="14.0" stroke-width="${fine}" />
          </g>
          <!-- 🚃 Railway Car Base -->
          <g transform="${carRot}">
            <path d="M12 9 L16 5 L20 9" stroke-width="${fine}" />
            <rect x="3" y="9" width="26" height="14" rx="2.4" />
            <rect x="6" y="12" width="4.4" height="4.4" rx="0.6" stroke-width="${fine}" />
            <rect x="13.8" y="12" width="4.4" height="4.4" rx="0.6" stroke-width="${fine}" />
            <rect x="21.6" y="12" width="4.4" height="4.4" rx="0.6" stroke-width="${fine}" />
            <line x1="3.6" y1="19.5" x2="28.4" y2="19.5" stroke-width="${fine}" />
            <circle cx="8" cy="24.8" r="2.3" />
            <circle cx="24" cy="24.8" r="2.3" />
          </g>
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <!-- Mountain Slope & Track -->
          <path d="M2.2 28.5 L29.8 14.9 V28.5 Z" fill="${c.primary}" opacity="0.35" />
          <line x1="2.2" y1="27.8" x2="29.8" y2="14.3" stroke="${c.primary}" stroke-width="1.8" />
          <!-- 🚃 Railway Car Base -->
          <g transform="${carRot}">
            <path d="M11.5 9 L16 4.8 L20.5 9" stroke="${c.primary}" stroke-width="1.8" fill="none" />
            <rect x="3" y="9" width="26" height="14" rx="2.5" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
            <rect x="6" y="12" width="4.5" height="4.5" rx="0.8" fill="#FFFFFF" />
            <rect x="13.7" y="12" width="4.5" height="4.5" rx="0.8" fill="#FFFFFF" />
            <rect x="21.5" y="12" width="4.5" height="4.5" rx="0.8" fill="#FFFFFF" />
            <line x1="3.8" y1="19.5" x2="28.2" y2="19.5" stroke="#FFFFFF" stroke-width="1.2" />
            <circle cx="8" cy="24.8" r="2.4" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
            <circle cx="24" cy="24.8" r="2.4" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          </g>
        </g>`;
      }

      const mtnBack = isDuotone ? c.secondary : '#94A3B8';
      const hillFill = isDuotone ? c.secondary : '#CBD5E1';
      const carFill = c.primary;
      const winFill = isDuotone ? c.secondary : c.secondary;
      const stripeCol = isDuotone ? c.secondary : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Alpine Mountain Ridge & Hillside Slope -->
        <path d="M2.5 24.5 L10.2 8.2 L16.2 15.8 L22.0 6.5 L29.5 14.5 V28.5 H2.5 Z" fill="${mtnBack}" opacity="${isDuotone ? '0.38' : '0.45'}" />
        <path d="M8.1 12.4 L10.2 8.2 L12.4 11.0 L11.0 11.8 L10.0 10.6 Z" fill="#FFFFFF" opacity="0.85" />
        <path d="M19.6 10.4 L22.0 6.5 L24.5 9.2 L22.8 10.0 L21.8 9.0 Z" fill="#FFFFFF" opacity="0.85" />
        <polygon points="2,28.5 30,14.8 30,28.5" fill="${hillFill}" opacity="${isDuotone ? '0.6' : '0.85'}" />

        <!-- Angled Cog Railway Track & Sleepers -->
        <line x1="2.2" y1="27.8" x2="29.8" y2="14.3" stroke="#475569" stroke-width="2.0" />
        <path d="M6.4 27.6 L5.2 25.2 M12.2 24.8 L11.0 22.4 M18.0 21.9 L16.8 19.5 M23.8 19.1 L22.6 16.7 M29.0 16.5 L27.8 14.1" stroke="#334155" stroke-width="1.35" />

        <!-- 🚃 Railway Car Base Perched on Slope -->
        <g transform="${carRot}">
          <!-- Top Pantograph Electric Link -->
          <path d="M11 9 L16 4.5 L21 9" stroke="#475569" stroke-width="1.8" fill="none" />
          <!-- Carriage Body -->
          <rect x="3" y="9" width="26" height="14" rx="2.5" fill="${carFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="1.2" />
          <!-- Three Windows Row -->
          <rect x="6" y="12" width="4.5" height="4.5" rx="0.8" fill="${winFill}" stroke="${c.stroke}" stroke-width="0.6" />
          <rect x="13.7" y="12" width="4.5" height="4.5" rx="0.8" fill="${winFill}" stroke="${c.stroke}" stroke-width="0.6" />
          <rect x="21.5" y="12" width="4.5" height="4.5" rx="0.8" fill="${winFill}" stroke="${c.stroke}" stroke-width="0.6" />
          <!-- Signature Bottom Yellow Accent Stripe -->
          <line x1="3.4" y1="19.5" x2="28.6" y2="19.5" stroke="${stripeCol}" stroke-width="1.7" />
          <!-- Steel Track Wheels -->
          <circle cx="8" cy="24.8" r="2.4" fill="#0F172A" stroke="#94A3B8" stroke-width="0.95" />
          <circle cx="8" cy="24.8" r="0.85" fill="#CBD5E1" />
          <circle cx="24" cy="24.8" r="2.4" fill="#0F172A" stroke="#94A3B8" stroke-width="0.95" />
          <circle cx="24" cy="24.8" r="0.85" fill="#CBD5E1" />
        </g>
      </g>`;
    },
  },
  {
    id: 'suspension-railway',
    char: '🚟',
    name: 'Suspension Railway',
    unicodeHex: 'U+1F69F',
    category: 'sports-travel',
    tags: ['suspension railway', 'wuppertal', 'hanging train', 'overhead', 'monorail', 'transit', '🚟'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0284C7', fillSecondary: '#475569', fillAccent: '#38BDF8', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-suspension-clip-${opts.style}`;

      // Overhead steel truss girder, twin articulated bogie hangers, and sleek left-facing suspended coach
      const carPath = 'M28.2 13.8 H11.2 C8.8 13.8 6.8 15.2 5.0 18.0 L3.5 20.6 C3.0 21.5 2.8 22.4 2.8 23.4 C2.8 24.6 3.7 25.6 5.0 25.6 H27.2 C28.2 25.6 29.0 24.8 29.0 23.8 V14.6 C29.0 14.1 28.7 13.8 28.2 13.8 Z';
      const trussPath = 'M3.0 7.4 L6.0 5.3 L9.0 7.4 L12.0 5.3 L15.0 7.4 L18.0 5.3 L21.0 7.4 L24.0 5.3 L27.0 7.4 L29.4 5.6';
      const hangerFront = 'M11.3 8.0 H13.3 L13.8 13.8 H10.8 Z';
      const hangerRear = 'M21.9 8.0 H23.9 L24.4 13.8 H21.4 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Overhead Steel Rail Girder & Truss Bracing -->
          <rect x="2.0" y="4.8" width="28.0" height="3.0" rx="0.6" />
          <path d="${trussPath}" stroke-width="${fine}" />
          <!-- Twin Bogie Clamps & Hanger Struts -->
          <rect x="10.7" y="4.2" width="3.2" height="3.8" rx="0.6" stroke-width="${fine}" />
          <rect x="21.3" y="4.2" width="3.2" height="3.8" rx="0.6" stroke-width="${fine}" />
          <path d="${hangerFront}" />
          <path d="${hangerRear}" />
          <!-- Streamlined Suspended Coach -->
          <path d="${carPath}" />
          <!-- Sloped Windshield, Windows, Boarding Door & Beltline -->
          <path d="M10.8 15.4 L6.4 20.0 H11.6 V15.4 Z" stroke-width="${fine}" />
          <rect x="13.4" y="15.6" width="4.2" height="4.2" rx="0.6" stroke-width="${fine}" />
          <rect x="19.2" y="15.4" width="3.8" height="9.0" rx="0.5" stroke-width="${fine}" />
          <rect x="24.4" y="15.6" width="3.2" height="4.2" rx="0.6" stroke-width="${fine}" />
          <line x1="3.8" y1="21.6" x2="28.6" y2="21.6" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <defs>
            <clipPath id="${clipId}">
              <path d="${carPath}" />
            </clipPath>
          </defs>
          <!-- Overhead Steel Rail Beam -->
          <rect x="2.0" y="4.8" width="28.0" height="3.0" rx="0.6" fill="${c.primary}" />
          <!-- Bogie Clamps & Hanger Struts -->
          <rect x="10.7" y="4.0" width="3.2" height="4.2" rx="0.6" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.6" />
          <rect x="21.3" y="4.0" width="3.2" height="4.2" rx="0.6" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.6" />
          <path d="${hangerFront}" fill="${c.primary}" />
          <path d="${hangerRear}" fill="${c.primary}" />
          <!-- Streamlined Suspended Carriage & Cutouts -->
          <path d="${carPath}" fill="${c.primary}" />
          <g clip-path="url(#${clipId})">
            <path d="M10.8 15.4 L6.2 20.0 H11.6 V15.4 Z" fill="#FFFFFF" />
            <rect x="13.4" y="15.6" width="4.2" height="4.2" rx="0.6" fill="#FFFFFF" />
            <rect x="19.2" y="15.4" width="3.8" height="8.0" rx="0.5" fill="#FFFFFF" />
            <rect x="24.4" y="15.6" width="3.2" height="4.2" rx="0.6" fill="#FFFFFF" />
            <line x1="2.8" y1="21.6" x2="29.0" y2="21.6" stroke="#FFFFFF" stroke-width="1.15" />
          </g>
        </g>`;
      }

      const girderCol = isDuotone ? c.secondary : c.secondary;
      const girderDark = isDuotone ? c.stroke : '#334155';
      const bodyCol = c.primary;
      const upperBand = isDuotone ? '#F8FAFC' : '#F8FAFC';
      const winCol = isDuotone ? c.stroke : c.accent;
      const stripeCol = isDuotone ? c.secondary : '#FBBF24';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${carPath}" />
          </clipPath>
        </defs>

        <!-- Overhead Steel Truss Rail Beam -->
        <rect x="2.0" y="4.8" width="28.0" height="3.0" rx="0.6" fill="${girderCol}" stroke="${girderDark}" stroke-width="0.8" />
        <path d="${trussPath}" stroke="#CBD5E1" stroke-width="0.85" fill="none" opacity="0.8" />

        <!-- Twin Articulated Bogies & Hanger Struts -->
        <path d="${hangerFront}" fill="${girderDark}" stroke="#1E293B" stroke-width="0.6" />
        <path d="${hangerRear}" fill="${girderDark}" stroke="#1E293B" stroke-width="0.6" />
        <rect x="10.6" y="4.1" width="3.4" height="4.1" rx="0.7" fill="#1E293B" stroke="#0F172A" stroke-width="0.65" />
        <circle cx="11.5" cy="6.1" r="0.65" fill="#CBD5E1" />
        <circle cx="13.1" cy="6.1" r="0.65" fill="#CBD5E1" />
        <rect x="21.2" y="4.1" width="3.4" height="4.1" rx="0.7" fill="#1E293B" stroke="#0F172A" stroke-width="0.65" />
        <circle cx="22.1" cy="6.1" r="0.65" fill="#CBD5E1" />
        <circle cx="23.7" cy="6.1" r="0.65" fill="#CBD5E1" />

        <!-- Streamlined Suspended Passenger Car -->
        <path d="${carPath}" fill="${bodyCol}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Crisp Upper Cabin Band -->
          <rect x="2.5" y="13.8" width="27.0" height="7.0" fill="${upperBand}" opacity="${isDuotone ? '0.78' : '0.95'}" />
          <!-- Amber Transit Beltline Stripe -->
          <rect x="2.5" y="20.7" width="27.0" height="1.65" fill="${stripeCol}" />
          <!-- Sloped Cab Windshield & Passenger Windows -->
          <path d="M11.0 15.2 L6.0 20.0 H11.8 V15.2 Z" fill="#0F172A" />
          <path d="M10.6 16.0 L7.3 19.3 H11.0 V16.0 Z" fill="${winCol}" opacity="0.68" />
          <rect x="13.4" y="15.6" width="4.2" height="4.2" rx="0.6" fill="${winCol}" stroke="#0284C7" stroke-width="0.5" />
          <rect x="24.4" y="15.6" width="3.2" height="4.2" rx="0.6" fill="${winCol}" stroke="#0284C7" stroke-width="0.5" />
          <!-- Full-Height Boarding Door -->
          <rect x="19.2" y="15.4" width="3.8" height="9.4" rx="0.5" fill="#E2E8F0" stroke="#64748B" stroke-width="0.6" />
          <rect x="20.0" y="16.2" width="2.2" height="3.6" rx="0.3" fill="${winCol}" />
          <!-- Front Nose Headlight & Undercarriage Trim -->
          <ellipse cx="4.5" cy="23.0" rx="1.05" ry="0.7" fill="#FEF08A" />
          <rect x="2.5" y="24.6" width="27.0" height="1.2" fill="#1E293B" opacity="0.35" />
        </g>
        <path d="${carPath}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />
      </g>`;
    },
  },
  {
    id: 'mountain-cableway',
    char: '🚠',
    name: 'Mountain Cableway',
    unicodeHex: 'U+1F6A0',
    category: 'sports-travel',
    tags: ['mountain cableway', 'gondola', 'cable car', 'ski lift', 'alpine', 'mountain', 'aerial', '🚠'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#E11D48', fillSecondary: '#475569', fillAccent: '#BAE6FD', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Diagonal Main Cable -->
          <line x1="2" y1="6" x2="30" y2="14" />
          <!-- Trolley Wheel & Hanger -->
          <circle cx="16" cy="10" r="1.5" />
          <path d="M16 10v6l-2 3" />
          <!-- Gondola Cabin -->
          <rect x="8" y="17" width="16" height="12" rx="3" />
          <rect x="11" y="19" width="10" height="5" rx="1" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Mountain Silhouette in Background -->
        <polygon points="2,30 10,18 19,25 28,14 30,30" fill="#E2E8F0" />
        <!-- Diagonal Heavy Cable Line -->
        <line x1="2" y1="6" x2="30" y2="14" stroke="${c.secondary}" stroke-width="2" stroke-linecap="round" />
        <!-- Roller Trolley & Hanger Arm -->
        <circle cx="16" cy="10" r="2" fill="#1E293B" />
        <path d="M16 10v6l-2 3" stroke="${c.secondary}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <!-- Gondola Cabin Body -->
        <rect x="8" y="17" width="16" height="12" rx="3.5" fill="${c.primary}" stroke="#9F1239" stroke-width="1.2" />
        <!-- Panoramic Windows -->
        <rect x="10.5" y="19.5" width="11" height="5.5" rx="1" fill="${c.accent}" stroke="#0284C7" stroke-width="0.6" />
        <line x1="16" y1="19.5" x2="16" y2="25" stroke="#0284C7" stroke-width="0.6" />
      </g>`;
    },
  },
  {
    id: 'aerial-tramway',
    char: '🚡',
    name: 'Aerial Tramway',
    unicodeHex: 'U+1F6A1',
    category: 'sports-travel',
    tags: ['aerial tramway', 'ropeway', 'cable car', 'tram', 'sky tram', 'alpine', 'transit', '🚡'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#475569', fillAccent: '#E0F2FE', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <line x1="2" y1="6" x2="30" y2="6" />
          <circle cx="13" cy="6" r="1.5" />
          <circle cx="19" cy="6" r="1.5" />
          <path d="M16 6v7" />
          <rect x="6" y="13" width="20" height="14" rx="2" />
          <rect x="9" y="16" width="6" height="6" rx="0.5" />
          <rect x="17" y="16" width="6" height="6" rx="0.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Horizontal Cable -->
        <line x1="2" y1="5.5" x2="30" y2="5.5" stroke="${c.secondary}" stroke-width="2" stroke-linecap="round" />
        <!-- Double Trolley Wheels & Hanger -->
        <circle cx="13" cy="5.5" r="2" fill="#1E293B" />
        <circle cx="19" cy="5.5" r="2" fill="#1E293B" />
        <polygon points="12,5.5 20,5.5 17,13.5 15,13.5" fill="${c.secondary}" />
        <!-- Large Tram Cabin -->
        <rect x="5.5" y="13.5" width="21" height="14" rx="3" fill="${c.primary}" stroke="#B45309" stroke-width="1.2" />
        <!-- Cabin Windows -->
        <rect x="8.5" y="16.5" width="6.5" height="6.5" rx="0.8" fill="${c.accent}" stroke="#0284C7" stroke-width="0.6" />
        <rect x="17" y="16.5" width="6.5" height="6.5" rx="0.8" fill="${c.accent}" stroke="#0284C7" stroke-width="0.6" />
        <!-- Floor Skid Beam -->
        <line x1="7.5" y1="28.5" x2="24.5" y2="28.5" stroke="#334155" stroke-width="1.5" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'rowboat',
    char: '🚣',
    name: 'Person Rowing Boat',
    unicodeHex: 'U+1F6A3',
    category: 'sports-travel',
    tags: ['rowboat', 'rowing', 'boat', 'oar', 'water', 'lake', 'river', 'paddle', 'athlete', '🚣'],
    renderContent: (opts) => {
      // Rower seated in a long boat, both hands on an oar whose blade dips into the water
      const layers: PersonLayer[] = [
        tube('shirt', [[15.4, 16], [13.8, 9.8]], 5),
        ...headOf(13.4, 6.2, 3.1, 3.4),
        { d: 'M2.6 17.4 H29.4 C28.6 22.8 22.6 25.4 16 25.4 C9.4 25.4 3.4 22.8 2.6 17.4 Z', kind: 'item', fill: '#B45309' },
        { d: 'M3 18.4 H29', kind: 'mark', w: 1, fill: '#FBBF24' },
        { d: 'M1.6 28.4 C4.6 26.8 7.6 29.6 10.6 28.4 S16.6 26.8 19.6 28.4 S25.6 29.6 30.4 27.6', kind: 'mark', w: 1.8, fill: '#0284C7' },
        tube('item', [[22.8, 10.2], [9.6, 26.4]], 1.5, '#92400E'),
        tube('item', [[10.6, 25.2], [8.4, 28]], 3.2, '#92400E'),
        ...armOf([14.4, 10.8], [18.4, 13.6], [21.6, 11.8]),
      ];
      return renderPerson(opts, layers, (ink) => faceAt(ink, 13.4, 6.3, 1, 0.9), 'row');
    },
  },
  {
    id: 'bicycle',
    char: '🚲',
    name: 'Bicycle',
    unicodeHex: 'U+1F6B2',
    category: 'sports-travel',
    tags: ['bicycle', 'bike', 'cycle', 'cycling', 'commute', 'wheels', 'transport', 'pedal', '🚲'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#2563EB', fillSecondary: '#1E293B', fillAccent: '#64748B', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Wheels -->
          <circle cx="7" cy="21" r="5" />
          <circle cx="25" cy="21" r="5" />
          <!-- Frame Triangle -->
          <polyline points="7,21 13,21 18,12 10,12 7,21" />
          <line x1="13" y1="21" x2="11" y2="9" />
          <line x1="18" y1="12" x2="25" y2="21" />
          <line x1="18" y1="12" x2="20" y2="8" />
          <line x1="18" y1="8" x2="22" y2="8" />
          <!-- Saddle -->
          <line x1="9" y1="9" x2="13" y2="9" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Wheels with Spokes & Rims -->
        <circle cx="7" cy="21" r="5.2" fill="none" stroke="${c.secondary}" stroke-width="2.2" />
        <circle cx="7" cy="21" r="1.5" fill="#94A3B8" />
        <circle cx="25" cy="21" r="5.2" fill="none" stroke="${c.secondary}" stroke-width="2.2" />
        <circle cx="25" cy="21" r="1.5" fill="#94A3B8" />
        <!-- Bicycle Diamond Frame (Primary Accent) -->
        <g stroke="${c.primary}" stroke-width="2.2" fill="none">
          <polyline points="7,21 13.5,21 18,12.5 10.5,12.5 7,21" />
          <line x1="13.5" y1="21" x2="11" y2="9.5" />
          <line x1="18" y1="12.5" x2="25" y2="21" />
          <line x1="18" y1="12.5" x2="20" y2="8" />
        </g>
        <!-- Saddle (Dark Leather) -->
        <path d="M9 9.5h4.5c0.8 0 1.2-0.5 0.8-1H9.2C8.6 8.5 8.4 9.5 9 9.5z" fill="#0F172A" />
        <!-- Handlebar Grip -->
        <path d="M18 8h4.5l1.5 2" stroke="#0F172A" stroke-width="1.8" fill="none" />
      </g>`;
    },
  },
  {
    id: 'person-biking',
    char: '🚴',
    name: 'Person Biking',
    unicodeHex: 'U+1F6B4',
    category: 'sports-travel',
    tags: ['person biking', 'cyclist', 'bicyclist', 'race', 'cycling', 'bicycle', 'sport', 'athlete', '🚴'],
    renderContent: (opts) => {
      // Facing left
      const mir = (p: Pt): Pt => [+(32 - p[0]).toFixed(2), p[1]];
      const head = mir([20.9, 5.9]);
      return renderPerson(opts, cyclistLayers(mir, 0), (ink) => faceAt(ink, head[0], head[1], -1, 0.8), 'bike');
    },
  },
  {
    id: 'person-mountain-biking',
    char: '🚵',
    name: 'Person Mountain Biking',
    unicodeHex: 'U+1F6B5',
    category: 'sports-travel',
    tags: ['mountain biking', 'mountain bike', 'mtb', 'offroad', 'trail', 'cyclist', 'uphill', 'athlete', '🚵'],
    renderContent: (opts) => {
      // Facing left, crouched on a knobby-tyred bike with mountains behind
      const tilt = (p: Pt): Pt => {
        const a = (7 * Math.PI) / 180;
        const x = p[0] - 16;
        const y = p[1] - 16;
        return [+(32 - (16 + x * Math.cos(a) - y * Math.sin(a)) - 0.4).toFixed(2), +(16 + x * Math.sin(a) + y * Math.cos(a) + 0.2).toFixed(2)];
      };
      const layers: PersonLayer[] = [
        ...(opts.style === 'silhouette'
          ? []
          : ([
              { d: 'M0 22 L8 9 L13.4 17 L20.4 4.6 L32 22 V32 H0 Z', kind: 'item', fill: '#BCAAA4' },
              { d: 'M20.4 4.6 L16.8 10.6 L19 10 L20.6 12.6 L22.4 9.8 L24.4 11 Z', kind: 'item', fill: '#EFEBE9' },
            ] as PersonLayer[])),
        { d: 'M0 30.6 C8 29.4 20 31.6 32 29.4', kind: 'mark', w: 1.6, fill: '#8D6E63' },
        ...cyclistLayers(tilt, 1.4, '#263238'),
      ];
      const head = tilt([20.6, 5.6 - 0.56]);
      return renderPerson(opts, layers, (ink) => faceAt(ink, head[0], head[1] + 0.3, -1, 0.8), 'mtb');
    },
  },
  {
    id: 'person-walking',
    char: '🚶',
    name: 'Person Walking',
    unicodeHex: 'U+1F6B6',
    category: 'sports-travel',
    tags: ['person walking', 'pedestrian', 'walk', 'stroll', 'commute', 'foot', 'step', 'stride', '🚶'],
    renderContent: (opts) => {
      // Facing left
      const layers: PersonLayer[] = [
        ...armOf([15.4, 11.6], [13.2, 15.6], [11.8, 19]),
        ...legOf([15, 19], [13, 24.4], [10.2, 28.6], -1),
        tube('shirt', [[16.2, 10.6], [15.4, 19.2]], 6.4),
        ...legOf([16, 19], [19, 24], [20.8, 29.2], 1),
        ...armOf([17, 11.6], [19, 15.6], [20.6, 18.8]),
        ...headOf(16.6, 5.8, 3.5, 3.8),
      ];
      return mirrorFigure(renderPerson(opts, layers, (ink) => faceAt(ink, 16.6, 5.8, 1), 'walk'));
    },
  },
  {
    id: 'kick-scooter',
    char: '🛴',
    name: 'Kick Scooter',
    unicodeHex: 'U+1F6F4',
    category: 'sports-travel',
    tags: ['kick scooter', 'scooter', 'push scooter', 'skate', 'wheels', 'ride', 'commute', '🛴'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#10B981', fillSecondary: '#1E293B', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="7" cy="25" r="3" />
          <circle cx="25" cy="25" r="3" />
          <line x1="7" y1="25" x2="23" y2="25" />
          <line x1="23" y1="25" x2="21" y2="7" />
          <line x1="17" y1="7" x2="25" y2="7" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Wheels -->
        <circle cx="7" cy="25" r="3.2" fill="${c.secondary}" stroke="#64748B" stroke-width="1.2" />
        <circle cx="7" cy="25" r="1" fill="#E2E8F0" />
        <circle cx="25" cy="25" r="3.2" fill="${c.secondary}" stroke="#64748B" stroke-width="1.2" />
        <circle cx="25" cy="25" r="1" fill="#E2E8F0" />
        <!-- Low Foot Deck Plate -->
        <line x1="8" y1="25" x2="23" y2="25" stroke="${c.primary}" stroke-width="3" />
        <!-- Upright Steering Stem -->
        <line x1="23" y1="25" x2="21" y2="7" stroke="${c.primary}" stroke-width="2.5" />
        <!-- Handlebar Grips -->
        <line x1="17" y1="7" x2="25" y2="7" stroke="#1E293B" stroke-width="2.5" />
      </g>`;
    },
  },
  {
    id: 'motor-scooter',
    char: '🛵',
    name: 'Motor Scooter',
    unicodeHex: 'U+1F6F5',
    category: 'sports-travel',
    tags: ['motor scooter', 'moped', 'vespa', 'scooter', 'motorcycle', 'ride', 'delivery', '🛵'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#1E293B', fillAccent: '#FBBF24', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="8" cy="23" r="4" />
          <circle cx="24" cy="23" r="4" />
          <path d="M8 23h5l3-4h4l4 4" />
          <path d="M16 19l4-10" />
          <line x1="18" y1="8" x2="22" y2="8" />
          <path d="M7 19c2-4 6-4 8-1" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Wheels with Hubcaps -->
        <circle cx="8" cy="23" r="4.2" fill="${c.secondary}" stroke="#94A3B8" stroke-width="1.2" />
        <circle cx="8" cy="23" r="1.5" fill="#E2E8F0" />
        <circle cx="24" cy="23" r="4.2" fill="${c.secondary}" stroke="#94A3B8" stroke-width="1.2" />
        <circle cx="24" cy="23" r="1.5" fill="#E2E8F0" />
        <!-- Rear Cowl & Leather Saddle -->
        <path d="M6 21c0-4 4-6 9-6v5l-5 3z" fill="${c.primary}" stroke="#1D4ED8" stroke-width="1" />
        <path d="M8 15c2-2 6-2 8 0z" fill="#0F172A" />
        <!-- Step-Through Floorboard -->
        <rect x="13" y="21" width="5" height="2" rx="0.5" fill="#334155" />
        <!-- Front Fairing Leg Shield -->
        <path d="M18 21l3-11h2l-2 11z" fill="${c.primary}" stroke="#1D4ED8" stroke-width="1" />
        <!-- Chrome Handlebar & Headlight -->
        <line x1="19" y1="9" x2="23" y2="9" stroke="#64748B" stroke-width="2" />
        <circle cx="23" cy="10" r="1.8" fill="${c.accent}" stroke="#D97706" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'canoe',
    char: '🛶',
    name: 'Canoe',
    unicodeHex: 'U+1F6F6',
    category: 'sports-travel',
    tags: ['canoe', 'boat', 'kayak', 'paddle', 'water', 'lake', 'stream', 'outdoors', '🛶'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EA580C', fillSecondary: '#9A3412', fillAccent: '#38BDF8', stroke: '#7C2D12' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M3 16c4 8 22 8 26 0-3 3-23 3-26 0z" />
          <line x1="8" y1="8" x2="24" y2="24" />
          <ellipse cx="23" cy="23" rx="2" ry="3" transform="rotate(-45 23 23)" />
          <path d="M2 28c3-1 6-1 9 0s6 1 9 0 6-1 9 0" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Water Wake -->
        <path d="M2 28c3-1.5 6-1.5 9 0s6 1.5 9 0 6-1.5 9 0" stroke="${c.accent}" stroke-width="2" fill="none" />
        <!-- Curved Canoe Hull -->
        <path d="M3 16c4 8.5 22 8.5 26 0-3 3.5-23 3.5-26 0z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <ellipse cx="16" cy="18" rx="8" ry="1.5" fill="${c.secondary}" />
        <!-- Single Canoe Paddle -->
        <line x1="9" y1="9" x2="23" y2="23" stroke="#78350F" stroke-width="1.8" />
        <path d="M21 21l3 3c0.8 0.8 1.5 0.5 2-0.2s0-1.8-0.8-2.6l-3-3z" fill="#9A3412" />
      </g>`;
    },
  },
  {
    id: 'sled',
    char: '🛷',
    name: 'Sled',
    unicodeHex: 'U+1F6F7',
    category: 'sports-travel',
    tags: ['sled', 'sledge', 'toboggan', 'snow', 'winter', 'sliding', 'ice', '🛷'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#DC2626', fillSecondary: '#94A3B8', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Runners -->
          <path d="M4 25c-2 0-3-2-2-4 1-2 4-2 6-2h18" />
          <line x1="10" y1="19" x2="10" y2="14" />
          <line x1="22" y1="19" x2="22" y2="14" />
          <!-- Sled Seat Plank -->
          <rect x="7" y="11" width="19" height="3" rx="1" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Snow Surface -->
        <path d="M2 28c5 0 9-1 14 0s7 1 14 0" stroke="#E2E8F0" stroke-width="2" fill="none" />
        <!-- Steel Runners with Curved Front Tip -->
        <path d="M4 25c-2.5 0-3.5-2.5-2-4.5 1.5-2 4.5-2 6.5-2h17.5" stroke="${c.secondary}" stroke-width="2.2" fill="none" />
        <!-- Vertical Strut Supports -->
        <line x1="11" y1="18.5" x2="11" y2="13.5" stroke="${c.secondary}" stroke-width="2" />
        <line x1="21" y1="18.5" x2="21" y2="13.5" stroke="${c.secondary}" stroke-width="2" />
        <!-- Red Wooden Slat Seat Deck -->
        <rect x="7" y="11" width="19" height="3.5" rx="1.5" fill="${c.primary}" stroke="#991B1B" stroke-width="1" />
        <!-- Pull Rope -->
        <path d="M3 21l3-7" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="1.5,1.5" />
      </g>`;
    },
  },
  {
    id: 'flying-saucer',
    char: '🛸',
    name: 'Flying Saucer',
    unicodeHex: 'U+1F6F8',
    category: 'sports-travel',
    tags: ['flying saucer', 'ufo', 'alien', 'spaceship', 'sci-fi', 'space', 'extraterrestrial', '🛸'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#64748B', fillSecondary: '#38BDF8', fillAccent: '#A855F7', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Glass Cockpit Dome -->
          <path d="M11 15c0-4 2-7 5-7s5 3 5 7" />
          <!-- Saucer Disc Rim -->
          <ellipse cx="16" cy="17" rx="12" ry="4" />
          <!-- Sensor Lights -->
          <circle cx="8" cy="17" r="1" />
          <circle cx="16" cy="19" r="1" />
          <circle cx="24" cy="17" r="1" />
          <!-- Beam -->
          <line x1="11" y1="21" x2="6" y2="28" />
          <line x1="21" y1="21" x2="26" y2="28" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Tractor Beam Light Cone -->
        <polygon points="12,19 20,19 26,29 6,29" fill="${c.accent}" opacity="0.35" />
        <!-- Transparent Glass Cockpit Dome -->
        <path d="M11.5 15.5c0-3.5 2-6.5 4.5-6.5s4.5 3 4.5 6.5" fill="${c.secondary}" stroke="#0284C7" stroke-width="1" />
        <!-- Metallic Saucer Rim (Lower & Upper) -->
        <ellipse cx="16" cy="18" rx="13" ry="4.5" fill="${c.primary}" stroke="#334155" stroke-width="1.2" />
        <ellipse cx="16" cy="16.5" rx="10" ry="2.5" fill="#94A3B8" />
        <!-- Sensor Running Lights -->
        <circle cx="7" cy="18" r="1.3" fill="#FBBF24" />
        <circle cx="11.5" cy="19.5" r="1.3" fill="#34D399" />
        <circle cx="16" cy="20" r="1.3" fill="#F43F5E" />
        <circle cx="20.5" cy="19.5" r="1.3" fill="#34D399" />
        <circle cx="25" cy="18" r="1.3" fill="#FBBF24" />
      </g>`;
    },
  },
  {
    id: 'skateboard',
    char: '🛹',
    name: 'Skateboard',
    unicodeHex: 'U+1F6F9',
    category: 'sports-travel',
    tags: ['skateboard', 'skate', 'deck', 'board', 'kickflip', 'wheels', 'skater', 'extreme', '🛹'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#1E293B',
        fillSecondary: '#F59E0B',
        fillAccent: '#EF4444',
        stroke: '#0F172A',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <g transform="rotate(24 16 16)">
            <!-- Contoured Skateboard Deck with Upturned Kicktails -->
            <path d="M3.2 12.2 C4.6 14.0 6.2 14.6 8.2 14.6 H23.8 C25.8 14.6 27.4 14.0 28.8 12.2 C29.4 13.0 28.8 14.4 27.4 15.4 C26.2 16.2 24.8 16.6 23.4 16.6 H8.6 C7.2 16.6 5.8 16.2 4.6 15.4 C3.2 14.4 2.6 13.0 3.2 12.2 Z" />
            <!-- Metal Trucks -->
            <path d="M8.6 16.6 L9.4 19.6 M23.4 16.6 L22.6 19.6" stroke-width="${fine}" />
            <!-- Wheels -->
            <circle cx="9.6" cy="20.4" r="2.2" />
            <circle cx="22.4" cy="20.4" r="2.2" />
          </g>
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round" transform="rotate(24 16 16)">
          <path d="M3.2 12.2 C4.6 14.0 6.2 14.6 8.2 14.6 H23.8 C25.8 14.6 27.4 14.0 28.8 12.2 C29.4 13.0 28.8 14.4 27.4 15.4 C26.2 16.2 24.8 16.6 23.4 16.6 H8.6 C7.2 16.6 5.8 16.2 4.6 15.4 C3.2 14.4 2.6 13.0 3.2 12.2 Z" fill="${c.primary}" />
          <path d="M8.4 16.6 L9.4 19.8 M23.6 16.6 L22.6 19.8" stroke="${c.primary}" stroke-width="1.8" />
          <circle cx="9.6" cy="20.4" r="2.4" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.6" />
          <circle cx="9.6" cy="20.4" r="0.8" fill="#FFFFFF" />
          <circle cx="22.4" cy="20.4" r="2.4" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.6" />
          <circle cx="22.4" cy="20.4" r="0.8" fill="#FFFFFF" />
        </g>`;
      }

      const gripFill = isDuotone ? c.stroke : '#1E293B';
      const plyFill = isDuotone ? c.secondary : '#F59E0B';
      const deckBottom = isDuotone ? c.primary : '#0EA5E9';
      const wheelColor = isDuotone ? c.accent : '#EF4444';
      const farWheelColor = isDuotone ? c.stroke : '#B91C1C';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round" transform="rotate(24 16 16)">
        <!-- Far Wheels (3/4 depth peek) -->
        <circle cx="11.2" cy="19.6" r="2.0" fill="${farWheelColor}" />
        <circle cx="20.8" cy="19.6" r="2.0" fill="${farWheelColor}" />
        <!-- Brushed Aluminum Trucks -->
        <path d="M8.0 16.5 H11.2 L10.2 20.0 H9.0 Z" fill="#94A3B8" stroke="#475569" stroke-width="0.55" />
        <path d="M20.8 16.5 H24.0 L23.0 20.0 H21.8 Z" fill="#94A3B8" stroke="#475569" stroke-width="0.55" />
        <!-- Near Polyurethane Wheels & Bearings -->
        <circle cx="9.4" cy="20.4" r="2.4" fill="${wheelColor}" stroke="#991B1B" stroke-width="0.6" />
        <circle cx="9.4" cy="20.4" r="0.85" fill="#F8FAFC" />
        <circle cx="22.6" cy="20.4" r="2.4" fill="${wheelColor}" stroke="#991B1B" stroke-width="0.6" />
        <circle cx="22.6" cy="20.4" r="0.85" fill="#F8FAFC" />
        <!-- Contoured Maple Deck + Grip Tape + Graphic Bottom -->
        <path d="M3.2 12.2 C4.6 14.0 6.2 14.6 8.2 14.6 H23.8 C25.8 14.6 27.4 14.0 28.8 12.2 C29.4 13.0 28.8 14.4 27.4 15.4 C26.2 16.2 24.8 16.6 23.4 16.6 H8.6 C7.2 16.6 5.8 16.2 4.6 15.4 C3.2 14.4 2.6 13.0 3.2 12.2 Z" fill="${deckBottom}" stroke="${gripFill}" stroke-width="0.6" />
        <path d="M3.2 12.2 C4.6 14.0 6.2 14.6 8.2 14.6 H23.8 C25.8 14.6 27.4 14.0 28.8 12.2 C28.5 13.1 26.8 15.2 23.6 15.3 H8.4 C5.2 15.2 3.5 13.1 3.2 12.2 Z" fill="${gripFill}" />
        <path d="M4.2 14.2 Q6.5 15.8 8.8 15.8 H23.2 Q25.5 15.8 27.8 14.2" fill="none" stroke="${plyFill}" stroke-width="0.95" />
      </g>`;
    },
  },
  {
    id: 'passenger-ship',
    char: '🛳',
    name: 'Passenger Ship',
    unicodeHex: 'U+1F6F3',
    category: 'sports-travel',
    tags: ['passenger ship', 'cruise', 'cruise ship', 'liner', 'ocean', 'vacation', 'ferry', '🛳'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#1E293B',
        fillSecondary: '#F8FAFC',
        fillAccent: '#EF4444',
        stroke: '#0F172A',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Sleek left-facing modern cruise liner with tiered balcony decks & twin funnels
      const hullPath = 'M2.4 17.6 L7.8 23.6 H28.0 L29.2 18.6 H8.2 L2.4 17.6 Z';
      const lowerDeck = 'M8.0 18.6 L9.8 14.6 H27.2 L28.0 18.6 Z';
      const upperDeck = 'M11.6 14.6 L13.4 11.2 H25.2 L26.0 14.6 Z';
      const wavePath = 'M2.2 24.4 Q6.0 22.8 10.0 24.2 Q14.0 25.4 18.0 24.2 Q22.0 22.8 26.0 24.2 Q28.2 24.8 30.0 24.0';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Twin Raked Funnels & Mast -->
          <path d="M16.2 11.2 L17.0 7.6 H19.2 L18.8 11.2" stroke-width="${fine}" />
          <path d="M21.0 11.2 L21.8 7.6 H24.0 L23.6 11.2" stroke-width="${fine}" />
          <line x1="14.2" y1="11.2" x2="14.8" y2="8.4" stroke-width="${fine}" />
          <!-- Multi-Tier Cruise Decks -->
          <path d="${upperDeck}" />
          <path d="${lowerDeck}" />
          <!-- Bridge & Porthole Windows -->
          <line x1="13.2" y1="12.8" x2="24.8" y2="12.8" stroke-width="${fine}" />
          <line x1="10.4" y1="16.6" x2="26.4" y2="16.6" stroke-width="${fine}" />
          <!-- Cruise Hull & Waterline -->
          <path d="${hullPath}" />
          <line x1="5.2" y1="20.8" x2="28.6" y2="20.8" stroke-width="${fine}" />
          <!-- Sea Waves -->
          <path d="${wavePath}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="M16.2 11.2 L17.0 7.6 H19.2 L18.8 11.2 Z" fill="${c.primary}" />
          <path d="M21.0 11.2 L21.8 7.6 H24.0 L23.6 11.2 Z" fill="${c.primary}" />
          <line x1="14.2" y1="11.2" x2="14.8" y2="8.4" stroke="${c.primary}" stroke-width="1.2" />
          <path d="${upperDeck}" fill="${c.primary}" />
          <path d="${lowerDeck}" fill="${c.primary}" />
          <line x1="13.2" y1="12.8" x2="24.6" y2="12.8" stroke="#FFFFFF" stroke-width="1.2" />
          <line x1="10.4" y1="16.6" x2="26.2" y2="16.6" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="1.8 1.2" />
          <path d="${hullPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <path d="${wavePath}" stroke="${c.primary}" stroke-width="1.8" fill="none" />
        </g>`;
      }

      const hullCol = c.primary;
      const deckCol = isDuotone ? '#FFFFFF' : c.secondary;
      const funnelCol = isDuotone ? c.secondary : c.accent;
      const waterCol = isDuotone ? c.secondary : '#38BDF8';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-passengership-clip-${opts.style}">
            <path d="${hullPath}" />
          </clipPath>
        </defs>

        <!-- Radar Mast & Twin Red/Black Cruise Funnels -->
        <line x1="14.2" y1="11.2" x2="14.8" y2="8.2" stroke="#64748B" stroke-width="1.1" />
        <path d="M16.2 11.2 L17.0 7.6 H19.2 L18.8 11.2 Z" fill="${funnelCol}" stroke="#0F172A" stroke-width="0.65" />
        <path d="M16.8 8.7 H19.1 L19.2 7.6 H17.0 Z" fill="#0F172A" />
        <path d="M21.0 11.2 L21.8 7.6 H24.0 L23.6 11.2 Z" fill="${funnelCol}" stroke="#0F172A" stroke-width="0.65" />
        <path d="M21.6 8.7 H23.9 L24.0 7.6 H21.8 Z" fill="#0F172A" />

        <!-- Upper & Lower White Stateroom Decks -->
        <path d="${upperDeck}" fill="${deckCol}" stroke="#64748B" stroke-width="0.75" />
        <path d="M12.6 13.4 L13.8 11.9 H16.6 L16.2 13.4 Z" fill="#0F172A" />
        <line x1="17.8" y1="12.7" x2="24.4" y2="12.7" stroke="#0284C7" stroke-width="1.15" stroke-dasharray="1.6 1.0" />

        <path d="${lowerDeck}" fill="${deckCol}" stroke="#64748B" stroke-width="0.8" />
        <line x1="10.4" y1="16.4" x2="26.4" y2="16.4" stroke="#0284C7" stroke-width="1.25" stroke-dasharray="1.8 1.1" />

        <!-- Heavy Dark Cruise Hull with Red Waterline Band -->
        <path d="${hullPath}" fill="${hullCol}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#wimoji-passengership-clip-${opts.style})">
          <rect x="2.0" y="21.4" width="27.5" height="2.6" fill="${funnelCol}" />
          <line x1="4.0" y1="19.6" x2="29.0" y2="19.6" stroke="#FFFFFF" stroke-width="0.65" opacity="0.45" />
        </g>
        <path d="${hullPath}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Ocean Waterline & Waves -->
        <path d="M2.2 24.8 Q6.0 23.2 10.0 24.4 Q14.0 25.6 18.0 24.4 Q22.0 23.2 26.0 24.4 Q28.2 25.0 30.0 24.2 V28.5 H2.2 Z" fill="${waterCol}" opacity="0.26" />
        <path d="${wavePath}" stroke="${waterCol}" stroke-width="1.9" fill="none" />
        <path d="M5.5 27.0 Q11.5 25.8 17.5 27.0 Q23.0 28.0 28.5 26.8" stroke="${isDuotone ? c.primary : '#0284C7'}" stroke-width="1.3" fill="none" opacity="0.75" />
      </g>`;
    },
  },
  {
    id: 'airplane-departure',
    char: '🛫',
    name: 'Airplane Departure',
    unicodeHex: 'U+1F6EB',
    category: 'sports-travel',
    tags: ['airplane departure', 'takeoff', 'flight', 'airport', 'plane', 'travel', 'ascend', '🛫'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F8FAFC', fillSecondary: '#0284C7', fillAccent: '#94A3B8', stroke: '#0369A1' });
      const badge = getBadgeMarkup(opts);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const sw = opts.strokeWidth ?? 2;
      const bodyFill = isOutline ? 'none' : isSilhouette ? c.primary : c.primary;
      const bodyStroke = isSilhouette ? 'none' : c.stroke;
      const detail = isOutline ? 'none' : isSilhouette ? '#FFFFFF' : c.secondary;
      const nacelleFill = isOutline ? 'none' : isSilhouette ? c.primary : c.secondary;
      const nacelleStroke = isSilhouette ? 'none' : c.stroke;
      const k = 0.66;
      const lw = (isOutline ? Math.min(sw, 1.6) : 1.1) / k;
      const jetPath = 'M16 2.5 C14.8 2.5 14.3 4.6 14.3 7.6 V11.8 L2.8 18.8 V19.8 L14.3 17.6 V23.6 L9.8 26.8 V27.6 L15.2 26.6 L16 28.8 L16.8 26.6 L22.2 27.6 V26.8 L17.7 23.6 V17.6 L29.2 19.8 V18.8 L17.7 11.8 V7.6 C17.7 4.6 17.2 2.5 16 2.5 Z';
      const cockpitPath = 'M14.7 6.2 Q16 5.1 17.3 6.2 L16.9 7.2 Q16 6.6 15.1 7.2 Z';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Airport ground: asphalt runway with centreline and edge marks -->
        <rect x="2" y="23" width="28" height="7" rx="1.8" fill="${isOutline ? 'none' : isSilhouette ? c.primary : '#475569'}" stroke="${isOutline ? c.stroke : 'none'}" stroke-width="${isOutline ? Math.min(sw, 1.6) : 0}" />
        <line x1="5" y1="26.5" x2="27" y2="26.5" stroke="${isOutline ? c.stroke : '#F8FAFC'}" stroke-width="${isOutline ? 1.2 : 1.1}" stroke-dasharray="3 2.6" />
        ${isOutline ? '' : `<path d="M4.5 24.4h2M25.5 24.4h2M4.5 28.6h2M25.5 28.6h2" stroke="${isSilhouette ? '#FFFFFF' : '#FBBF24'}" stroke-width="0.9" fill="none" />`}
        <!-- Jet climbing away from the runway (nose up-right) -->
        <g transform="translate(16 12.5) rotate(62) scale(${k}) translate(-16 -16)">
          <!-- Under-wing engine pods -->
          <rect x="8.3" y="13.4" width="2.1" height="3.6" rx="1.0" fill="${nacelleFill}" stroke="${nacelleStroke}" stroke-width="${lw * 0.6}" />
          <rect x="21.6" y="13.4" width="2.1" height="3.6" rx="1.0" fill="${nacelleFill}" stroke="${nacelleStroke}" stroke-width="${lw * 0.6}" />
          <!-- Fuselage and sleek swept wings -->
          <path d="${jetPath}" fill="${bodyFill}" stroke="${bodyStroke}" stroke-width="${lw}" />
          <!-- Cockpit windshield -->
          <path d="${cockpitPath}" fill="${detail}" ${isOutline ? `stroke="${c.stroke}" stroke-width="${lw * 0.6}"` : ''} />
        </g>
      </g>`;
    },
  },
  {
    id: 'airplane-arrival',
    char: '🛬',
    name: 'Airplane Arrival',
    unicodeHex: 'U+1F6EC',
    category: 'sports-travel',
    tags: ['airplane arrival', 'landing', 'touchdown', 'flight', 'airport', 'plane', 'travel', '🛬'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F8FAFC', fillSecondary: '#0284C7', fillAccent: '#94A3B8', stroke: '#0369A1' });
      const badge = getBadgeMarkup(opts);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const sw = opts.strokeWidth ?? 2;
      const bodyFill = isOutline ? 'none' : isSilhouette ? c.primary : c.primary;
      const bodyStroke = isSilhouette ? 'none' : c.stroke;
      const detail = isOutline ? 'none' : isSilhouette ? '#FFFFFF' : c.secondary;
      const nacelleFill = isOutline ? 'none' : isSilhouette ? c.primary : c.secondary;
      const nacelleStroke = isSilhouette ? 'none' : c.stroke;
      const k = 0.66;
      const lw = (isOutline ? Math.min(sw, 1.6) : 1.1) / k;
      const jetPath = 'M16 2.5 C14.8 2.5 14.3 4.6 14.3 7.6 V11.8 L2.8 18.8 V19.8 L14.3 17.6 V23.6 L9.8 26.8 V27.6 L15.2 26.6 L16 28.8 L16.8 26.6 L22.2 27.6 V26.8 L17.7 23.6 V17.6 L29.2 19.8 V18.8 L17.7 11.8 V7.6 C17.7 4.6 17.2 2.5 16 2.5 Z';
      const cockpitPath = 'M14.7 6.2 Q16 5.1 17.3 6.2 L16.9 7.2 Q16 6.6 15.1 7.2 Z';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Airport ground: asphalt runway with centreline and edge marks -->
        <rect x="2" y="23" width="28" height="7" rx="1.8" fill="${isOutline ? 'none' : isSilhouette ? c.primary : '#475569'}" stroke="${isOutline ? c.stroke : 'none'}" stroke-width="${isOutline ? Math.min(sw, 1.6) : 0}" />
        <line x1="5" y1="26.5" x2="27" y2="26.5" stroke="${isOutline ? c.stroke : '#F8FAFC'}" stroke-width="${isOutline ? 1.2 : 1.1}" stroke-dasharray="3 2.6" />
        ${isOutline ? '' : `<path d="M4.5 24.4h2M25.5 24.4h2M4.5 28.6h2M25.5 28.6h2" stroke="${isSilhouette ? '#FFFFFF' : '#FBBF24'}" stroke-width="0.9" fill="none" />`}
        <!-- Jet descending toward the runway (nose down-right) -->
        <g transform="translate(15 12) rotate(118) scale(${k}) translate(-16 -16)">
          <!-- Under-wing engine pods -->
          <rect x="8.3" y="13.4" width="2.1" height="3.6" rx="1.0" fill="${nacelleFill}" stroke="${nacelleStroke}" stroke-width="${lw * 0.6}" />
          <rect x="21.6" y="13.4" width="2.1" height="3.6" rx="1.0" fill="${nacelleFill}" stroke="${nacelleStroke}" stroke-width="${lw * 0.6}" />
          <!-- Fuselage and sleek swept wings -->
          <path d="${jetPath}" fill="${bodyFill}" stroke="${bodyStroke}" stroke-width="${lw}" />
          <!-- Cockpit windshield -->
          <path d="${cockpitPath}" fill="${detail}" ${isOutline ? `stroke="${c.stroke}" stroke-width="${lw * 0.6}"` : ''} />
        </g>
      </g>`;
    },
  },
  {
    id: 'satellite',
    char: '🛰',
    name: 'Satellite',
    unicodeHex: 'U+1F6F0',
    category: 'objects-places',
    tags: ['satellite', 'space', 'orbit', 'telecom', 'gps', 'iss', 'solar', 'transmission', '🛰'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#2563EB', fillSecondary: '#E2E8F0', fillAccent: '#FBBF24', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <g transform="rotate(-35 16 16)">
            <!-- Central Module Body -->
            <rect x="13" y="11" width="6" height="10" rx="1" />
            <!-- Solar Panels -->
            <rect x="3" y="13" width="8" height="6" />
            <rect x="21" y="13" width="8" height="6" />
            <!-- Antenna -->
            <line x1="16" y1="11" x2="16" y2="6" />
            <circle cx="16" cy="5" r="1.5" />
          </g>
        </g>`;
      }
      return `${badge}<g>
        <g transform="rotate(-35 16 16)">
          <!-- Solar Array Wings (Deep Blue with Grid Lines) -->
          <rect x="2.5" y="12.5" width="8.5" height="7" rx="0.5" fill="${c.primary}" stroke="#1E3A8A" stroke-width="0.8" />
          <line x1="6.8" y1="12.5" x2="6.8" y2="19.5" stroke="#93C5FD" stroke-width="0.6" />
          <line x1="2.5" y1="16" x2="11" y2="16" stroke="#93C5FD" stroke-width="0.6" />
          <rect x="21" y="12.5" width="8.5" height="7" rx="0.5" fill="${c.primary}" stroke="#1E3A8A" stroke-width="0.8" />
          <line x1="25.2" y1="12.5" x2="25.2" y2="19.5" stroke="#93C5FD" stroke-width="0.6" />
          <line x1="21" y1="16" x2="29.5" y2="16" stroke="#93C5FD" stroke-width="0.6" />
          <!-- Central Satellite Chassis (Gold / Metallic) -->
          <rect x="12.5" y="10.5" width="7" height="11" rx="1.5" fill="${c.accent}" stroke="#D97706" stroke-width="1" />
          <!-- Communications Dish & Feeder Horn -->
          <line x1="16" y1="10.5" x2="16" y2="5" stroke="#64748B" stroke-width="1.2" />
          <circle cx="16" cy="4.5" r="1.8" fill="#EF4444" />
        </g>
      </g>`;
    },
  },
  {
    id: 'motor-boat',
    char: '🛥',
    name: 'Motor Boat',
    unicodeHex: 'U+1F6E5',
    category: 'sports-travel',
    tags: ['motor boat', 'speed', 'speedboat', 'yacht', 'water', 'lake', 'sea', 'ocean', 'cruise', '🛥'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#2563EB',
        fillSecondary: '#F8FAFC',
        fillAccent: '#38BDF8',
        stroke: '#1E3A8A',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Sleek left-facing speedboat / yacht
      const hullPath = 'M2.6 17.8 L11.4 16.5 H28.0 L26.2 22.8 H7.8 C5.0 21.8 3.4 19.8 2.6 17.8 Z';
      const cabinPath = 'M10.4 16.8 L14.8 11.4 H23.6 L25.0 16.6 Z';
      const windshieldPath = 'M11.6 16.5 L15.2 12.2 H18.6 L16.8 16.5 Z';
      const waterWave = 'M2.5 23.6 Q6.2 22.0 10.0 23.4 Q14.0 24.8 18.0 23.4 Q22.0 22.0 26.0 23.4 Q28.0 24.1 29.8 23.4';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Cabin Superstructure & Windshield -->
          <path d="${cabinPath}" />
          <path d="${windshieldPath}" stroke-width="${fine}" />
          <!-- Radar Mast & Bow Rail -->
          <path d="M19.8 11.4 L21.2 8.8 H23.2" stroke-width="${fine}" />
          <line x1="4.8" y1="17.2" x2="9.8" y2="15.4" stroke-width="${fine}" />
          <!-- Sleek Hull & Portholes -->
          <path d="${hullPath}" />
          <circle cx="19.8" cy="14.5" r="0.85" stroke-width="${fine}" />
          <circle cx="22.4" cy="14.5" r="0.85" stroke-width="${fine}" />
          <path d="M6.2 19.6 H26.8" stroke-width="${fine}" />
          <!-- Ocean Wake Waves -->
          <path d="${waterWave}" />
          <path d="M5.5 26.4 Q11.0 25.0 16.5 26.4 Q22.0 27.6 28.5 26.0" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="M19.8 11.4 L21.2 8.8 H23.2" fill="none" stroke="${c.primary}" stroke-width="1.3" />
          <path d="${cabinPath}" fill="${c.primary}" />
          <path d="${windshieldPath}" fill="#FFFFFF" />
          <circle cx="19.8" cy="14.5" r="0.9" fill="#FFFFFF" />
          <circle cx="22.4" cy="14.5" r="0.9" fill="#FFFFFF" />
          <path d="${hullPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <path d="M6.2 19.5 H26.6" stroke="#FFFFFF" stroke-width="1.1" fill="none" />
          <path d="${waterWave}" stroke="${c.primary}" stroke-width="1.8" fill="none" />
          <path d="M6.0 26.4 Q11.5 25.2 17.0 26.4 Q22.5 27.4 28.5 26.2" stroke="${c.primary}" stroke-width="1.4" fill="none" opacity="0.7" />
        </g>`;
      }

      const hullCol = c.primary;
      const deckCol = isDuotone ? '#FFFFFF' : c.secondary;
      const waterCol = isDuotone ? c.secondary : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-motorboat-clip-${opts.style}">
            <path d="${hullPath}" />
          </clipPath>
        </defs>

        <!-- Bow Rail & Flybridge Antenna -->
        <path d="M4.6 17.4 L9.6 15.4 L11.4 16.4" fill="none" stroke="#94A3B8" stroke-width="0.9" />
        <path d="M19.8 11.6 L21.4 8.8 H23.4" fill="none" stroke="#64748B" stroke-width="1.1" />

        <!-- Upper Cabin & Angled Tinted Windshield -->
        <path d="${cabinPath}" fill="${deckCol}" stroke="#64748B" stroke-width="0.9" />
        <path d="${windshieldPath}" fill="#0F172A" />
        <path d="M12.6 15.9 L15.2 12.7 H17.0 L14.4 15.9 Z" fill="${waterCol}" opacity="0.55" />
        <circle cx="19.8" cy="14.5" r="0.9" fill="${waterCol}" stroke="#334155" stroke-width="0.45" />
        <circle cx="22.4" cy="14.5" r="0.9" fill="${waterCol}" stroke="#334155" stroke-width="0.45" />

        <!-- Streamlined Boat Hull with Racing Stripe -->
        <path d="${hullPath}" fill="${deckCol}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#wimoji-motorboat-clip-${opts.style})">
          <!-- Lower Blue Hull -->
          <rect x="2" y="19.6" width="27" height="4.5" fill="${hullCol}" />
          <!-- Accent Trim Line -->
          <line x1="3.2" y1="18.6" x2="28.0" y2="18.6" stroke="${isDuotone ? c.stroke : '#EF4444'}" stroke-width="0.9" />
        </g>
        <path d="${hullPath}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Sea Waterline & Frothy Stern Wake -->
        <path d="M2.2 24.4 Q6.0 22.8 10.0 24.0 Q14.0 25.2 18.0 24.0 Q22.0 22.8 26.0 24.0 Q28.2 24.6 30.0 23.8 V28.5 H2.2 Z" fill="${waterCol}" opacity="0.28" />
        <path d="${waterWave}" stroke="${waterCol}" stroke-width="1.9" fill="none" />
        <path d="M23.8 22.8 Q26.6 22.2 29.2 23.0" stroke="#FFFFFF" stroke-width="1.0" fill="none" opacity="0.9" />
        <path d="M6.0 26.5 Q11.5 25.3 17.0 26.5 Q22.5 27.5 28.5 26.3" stroke="${isDuotone ? c.primary : '#0284C7'}" stroke-width="1.35" fill="none" opacity="0.75" />
      </g>`;
    },
  },
];