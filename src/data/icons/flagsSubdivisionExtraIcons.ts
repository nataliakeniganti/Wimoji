import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';
import {
  FLAG_X,
  FLAG_Y,
  FLAG_W,
  FLAG_H,
  FLAG_RECT_ATTRS,
  flagFrameBorder,
  star5Points,
} from './flagsCountryAIcons';
import { renderVerticalTriband } from './flagsCountryBIcons';
import { buildSubdivisionTagChar, buildSubdivisionUnicodeHex } from './flagsSubdivisionCaIcons';

export const subdivisionFlagsExtraIcons: WimojiIconDef[] = [
  // 1. Azores (PT-20)
  {
    id: 'flag-pt-20',
    char: buildSubdivisionTagChar('pt20'),
    name: 'Flag: Azores',
    unicodeHex: buildSubdivisionUnicodeHex('pt20'),
    category: 'extras-unicode',
    tags: [
      'flag',
      'azores',
      'acores',
      'açores',
      'pt-20',
      'portugal',
      'autonomous region',
      'goshawk',
      'subdivision',
      'non-rgi',
      'extras-unicode',
    ],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#003399',
        fillSecondary: '#FACC15',
        stroke: '#1E293B',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const splitX = 13.2;
      const goshawk =
        'M13.2 14.0 C14.6 13.6 16.4 14.2 17.6 15.6 C15.8 15.5 14.6 16.0 13.4 17.2 L12.0 19.2 L11.4 16.8 C10.0 15.8 8.8 15.5 8.8 15.5 C10.4 14.2 11.8 13.6 13.2 14.0 Z';

      const arcStars: Array<[number, number]> = [];
      for (let i = 0; i < 9; i++) {
        const angle = (-155 + i * 16.25) * (Math.PI / 180);
        arcStars.push([
          Number((splitX + 4.4 * Math.cos(angle)).toFixed(2)),
          Number((13.8 + 4.2 * Math.sin(angle)).toFixed(2)),
        ]);
      }

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="${splitX}" y1="${FLAG_Y}" x2="${splitX}" y2="${FLAG_Y + FLAG_H}" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <path d="M4.2 8.2 H7.6 V10.8 C7.6 12.2 5.9 13.2 5.9 13.2 C5.9 13.2 4.2 12.2 4.2 10.8 Z" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <path d="${goshawk}" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          ${arcStars.map(([sx, sy]) => `<circle cx="${sx}" cy="${sy}" r="0.38" fill="${c.stroke}" stroke="none" />`).join('')}
        </g>`;
      }

      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-pt-20-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-pt-20-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.4" />
          <rect x="${FLAG_X}" y="${FLAG_Y}" width="11.2" height="${FLAG_H}" fill="${c.primary}" />
          <path d="M4.2 8.2 H7.6 V10.8 C7.6 12.2 5.9 13.2 5.9 13.2 C5.9 13.2 4.2 12.2 4.2 10.8 Z" fill="#FFFFFF" />
          <path d="${goshawk}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.65" />
          ${arcStars
            .map(([sx, sy]) => `<circle cx="${sx}" cy="${sy}" r="0.55" fill="${sx < splitX ? '#FFFFFF' : c.primary}" />`)
            .join('')}
        </g>`;
      }

      const blue = d ? c.primary : '#003399';
      const gold = d ? c.secondary : '#FACC15';
      const red = d ? c.secondary : '#D80621';

      return `${badge}<defs><clipPath id="wimoji-flag-pt-20-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-pt-20-clip)">
        <rect x="${FLAG_X}" y="${FLAG_Y}" width="11.2" height="${FLAG_H}" fill="${blue}" />
        <rect x="${splitX}" y="${FLAG_Y}" width="16.8" height="${FLAG_H}" fill="#FFFFFF" />
        <!-- Portuguese shield canton -->
        <path d="M4.2 8.0 H7.8 V10.8 C7.8 12.4 6.0 13.4 6.0 13.4 C6.0 13.4 4.2 12.4 4.2 10.8 Z" fill="${red}" />
        <path d="M4.9 8.7 H7.1 V10.7 C7.1 11.7 6.0 12.4 6.0 12.4 C6.0 12.4 4.9 11.7 4.9 10.7 Z" fill="#FFFFFF" />
        <circle cx="6.0" cy="10.4" r="0.65" fill="${blue}" />
        <!-- 9 stars -->
        ${arcStars.map(([sx, sy]) => `<polygon points="${star5Points(sx, sy, 0.72, 0.3)}" fill="${gold}" />`).join('')}
        <!-- Goshawk -->
        <path d="${goshawk}" fill="${gold}" stroke="#92400E" stroke-width="0.35" stroke-linejoin="round" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },

  // 2. Madeira (PT-30)
  {
    id: 'flag-pt-30',
    char: buildSubdivisionTagChar('pt30'),
    name: 'Flag: Madeira',
    unicodeHex: buildSubdivisionUnicodeHex('pt30'),
    category: 'extras-unicode',
    tags: [
      'flag',
      'madeira',
      'pt-30',
      'portugal',
      'autonomous region',
      'order of christ',
      'subdivision',
      'non-rgi',
      'extras-unicode',
    ],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#0038A8',
        fillSecondary: '#FED100',
        stroke: '#1E293B',
      });
      const redCross =
        'M14.3 11.2 H17.7 L17.0 14.3 L20.8 13.6 V18.4 L17.0 17.7 L17.7 20.8 H14.3 L15.0 17.7 L11.2 18.4 V13.6 L15.0 14.3 Z';
      const innerCross = 'M15.4 12.6 H16.6 V15.4 H19.4 V16.6 H16.6 V19.4 H15.4 V16.6 H12.6 V15.4 H15.4 Z';

      if (opts.style === 'duotone') {
        const badge = getBadgeMarkup(opts);
        return `${badge}<defs><clipPath id="wimoji-flag-pt-30-duo"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-pt-30-duo)">
          <rect x="${FLAG_X}" y="${FLAG_Y}" width="9.33" height="${FLAG_H}" fill="${c.primary}" />
          <rect x="11.33" y="${FLAG_Y}" width="9.34" height="${FLAG_H}" fill="${c.secondary}" />
          <rect x="20.67" y="${FLAG_Y}" width="9.33" height="${FLAG_H}" fill="${c.primary}" />
          <path d="${redCross}" fill="${c.primary}" />
          <path d="${innerCross}" fill="#FFFFFF" />
        </g>
        ${flagFrameBorder(c.stroke, 0.45)}`;
      }

      return renderVerticalTriband(
        opts,
        'wimoji-flag-pt-30-clip',
        '#0038A8',
        '#FED100',
        '#0038A8',
        `<g>
          <path d="${redCross}" fill="#D80621" />
          <path d="${innerCross}" fill="#FFFFFF" />
        </g>`,
        `<path d="${redCross}" stroke-width="0.9" />`,
        `<path d="${redCross}" fill="#FFFFFF" />
         <path d="${innerCross}" fill="${c.primary}" />`
      );
    },
  },

  // 3. Johnston Atoll (UM-67)
  {
    id: 'flag-um-67',
    char: buildSubdivisionTagChar('um67'),
    name: 'Flag: Johnston Atoll',
    unicodeHex: buildSubdivisionUnicodeHex('um67'),
    category: 'extras-unicode',
    tags: [
      'flag',
      'johnston atoll',
      'um-67',
      'united states minor outlying islands',
      'usa',
      'pacific',
      'subdivision',
      'non-rgi',
      'extras-unicode',
    ],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#005EB8', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const bird =
        'M11.6 15.2 C13.2 12.6 15.2 12.8 16.0 14.6 C16.8 12.8 18.8 12.6 20.4 15.2 C18.5 15.0 17.2 15.8 16.0 17.2 C14.8 15.8 13.5 15.0 11.6 15.2 Z';
      const stars: Array<[number, number]> = [
        [12.2, 11.4],
        [14.7, 10.6],
        [17.3, 10.6],
        [19.8, 11.4],
      ];

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="2" y1="9.2" x2="30" y2="9.2" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <line x1="2" y1="22.8" x2="30" y2="22.8" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <path d="${bird}" stroke-width="${Math.max(0.9, sw * 0.45)}" />
          ${stars.map(([sx, sy]) => `<circle cx="${sx}" cy="${sy}" r="0.5" fill="${c.stroke}" stroke="none" />`).join('')}
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-um-67-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-um-67-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.4" />
          <rect x="2" y="6" width="28" height="3.2" fill="${c.primary}" />
          <rect x="2" y="22.8" width="28" height="3.2" fill="${c.primary}" />
          <path d="${bird}" fill="${c.primary}" />
          ${stars.map(([sx, sy]) => `<circle cx="${sx}" cy="${sy}" r="0.7" fill="${c.primary}" />`).join('')}
        </g>`;
      }
      const blue = d ? c.primary : '#005EB8';
      const gold = d ? c.secondary : '#FACC15';
      return `${badge}<defs><clipPath id="wimoji-flag-um-67-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-um-67-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" />
        <rect x="2" y="6" width="28" height="3.2" fill="${blue}" />
        <rect x="2" y="22.8" width="28" height="3.2" fill="${blue}" />
        <path d="${bird}" fill="${blue}" />
        <path d="M12.2 19.2 Q16 17.8 19.8 19.2" stroke="${blue}" stroke-width="1.2" stroke-linecap="round" fill="none" />
        ${stars.map(([sx, sy]) => `<polygon points="${star5Points(sx, sy, 0.9, 0.38)}" fill="${gold}" />`).join('')}
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },

  // 4. Midway Islands (UM-71)
  {
    id: 'flag-um-71',
    char: buildSubdivisionTagChar('um71'),
    name: 'Flag: Midway Islands',
    unicodeHex: buildSubdivisionUnicodeHex('um71'),
    category: 'extras-unicode',
    tags: [
      'flag',
      'midway islands',
      'midway atoll',
      'um-71',
      'united states minor outlying islands',
      'usa',
      'albatross',
      'subdivision',
      'non-rgi',
      'extras-unicode',
    ],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0038A8', fillSecondary: '#14B8A6', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const albatross =
        'M9.4 13.8 C12.2 12.2 14.4 13.2 16.0 15.0 C17.6 13.2 19.8 12.2 22.6 13.8 C20.4 15.0 18.4 16.2 16.0 18.4 C13.6 16.2 11.6 15.0 9.4 13.8 Z';

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="2" y1="19.0" x2="30" y2="19.0" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <line x1="2" y1="21.0" x2="30" y2="21.0" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <path d="${albatross}" stroke-width="${Math.max(0.95, sw * 0.48)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-um-71-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-um-71-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="2" y="19.0" width="28" height="2.0" fill="#FFFFFF" />
          <path d="${albatross}" fill="#FFFFFF" />
        </g>`;
      }
      const skyBlue = d ? c.primary : '#0038A8';
      const teal = d ? c.secondary : '#14B8A6';
      return `${badge}<defs><clipPath id="wimoji-flag-um-71-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-um-71-clip)">
        <rect x="2" y="6" width="28" height="13.0" fill="${skyBlue}" />
        <rect x="2" y="19.0" width="28" height="2.0" fill="#FFFFFF" />
        <rect x="2" y="21.0" width="28" height="5.0" fill="${teal}" />
        <path d="${albatross}" fill="#FFFFFF" stroke="#0F172A" stroke-width="0.45" stroke-linejoin="round" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#1E3A8A', 0.45)}`;
    },
  },

  // 5. Navassa Island (UM-76)
  {
    id: 'flag-um-76',
    char: buildSubdivisionTagChar('um76'),
    name: 'Flag: Navassa Island',
    unicodeHex: buildSubdivisionUnicodeHex('um76'),
    category: 'extras-unicode',
    tags: [
      'flag',
      'navassa island',
      'um-76',
      'united states minor outlying islands',
      'usa',
      'lighthouse',
      'subdivision',
      'non-rgi',
      'extras-unicode',
    ],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0038A8', fillSecondary: '#15803D', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const island = 'M7.4 17.5 L11.2 15.6 H20.8 L24.6 17.5 Z';
      const tower = 'M15.1 10.6 H16.9 V15.6 H15.1 Z';

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="2" y1="16.4" x2="30" y2="16.4" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <path d="${island}" stroke-width="${Math.max(0.9, sw * 0.45)}" />
          <path d="${tower}" stroke-width="${Math.max(0.85, sw * 0.42)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-um-76-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-um-76-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.4" />
          <rect x="2" y="16.4" width="28" height="9.6" fill="${c.primary}" />
          <path d="${island}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <path d="${tower}" fill="${c.primary}" />
        </g>`;
      }
      const blue = d ? c.primary : '#0038A8';
      const green = d ? c.secondary : '#15803D';
      return `${badge}<defs><clipPath id="wimoji-flag-um-76-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-um-76-clip)">
        <rect x="2" y="6" width="28" height="10.4" fill="#FFFFFF" />
        <rect x="2" y="16.4" width="28" height="9.6" fill="${blue}" />
        <path d="${island}" fill="${green}" />
        <path d="${tower}" fill="#CBD5E1" stroke="#475569" stroke-width="0.4" />
        <polygon points="14.7,10.6 16.0,9.4 17.3,10.6" fill="${green}" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.5)}`;
    },
  },

  // 6. Wake Island (UM-79)
  {
    id: 'flag-um-79',
    char: buildSubdivisionTagChar('um79'),
    name: 'Flag: Wake Island',
    unicodeHex: buildSubdivisionUnicodeHex('um79'),
    category: 'extras-unicode',
    tags: [
      'flag',
      'wake island',
      'um-79',
      'united states minor outlying islands',
      'usa',
      'pacific',
      'subdivision',
      'non-rgi',
      'extras-unicode',
    ],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#BF0A30', fillSecondary: '#002868', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const hoistTri = 'M2 6 L16.2 16 L2 26 Z';
      const stars: Array<[number, number]> = [
        [4.2, 10.6],
        [11.4, 16.0],
        [4.2, 21.4],
      ];

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <path d="M2 6 L16.2 16 L2 26" stroke-width="${Math.max(1.0, sw * 0.5)}" />
          <line x1="16.2" y1="16" x2="30" y2="16" stroke-width="${Math.max(1.0, sw * 0.5)}" />
          <circle cx="7.0" cy="16.0" r="2.0" stroke-width="${Math.max(0.85, sw * 0.42)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-um-79-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-um-79-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.4" />
          <rect x="2" y="16" width="28" height="10" fill="${c.primary}" opacity="0.72" />
          <path d="${hoistTri}" fill="${c.primary}" />
          <text x="6.8" y="13.2" font-size="0.82" font-weight="900" letter-spacing="0.03" text-anchor="middle" fill="#FFFFFF">WAKE</text>
          <circle cx="7.0" cy="16.0" r="1.9" fill="#FFFFFF" />
          <text x="6.8" y="19.6" font-size="0.78" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="#FFFFFF">ISLAND</text>
          ${stars.map(([sx, sy]) => `<circle cx="${sx}" cy="${sy}" r="0.65" fill="#FFFFFF" />`).join('')}
        </g>`;
      }
      const red = d ? c.primary : '#BF0A30';
      const blue = d ? c.secondary : '#002868';
      const gold = d ? '#FFFFFF' : '#FACC15';
      return `${badge}<defs><clipPath id="wimoji-flag-um-79-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-um-79-clip)">
        <rect x="2" y="6" width="28" height="10" fill="#FFFFFF" />
        <rect x="2" y="16" width="28" height="10" fill="${red}" />
        <path d="${hoistTri}" fill="${blue}" />
        <text x="6.8" y="13.2" font-size="0.82" font-weight="900" letter-spacing="0.03" text-anchor="middle" fill="#FFFFFF">WAKE</text>
        <circle cx="7.0" cy="16.0" r="1.95" fill="${gold}" />
        <path d="M5.9 15.8 L7.0 14.9 L7.9 16.0 L6.8 16.9" stroke="${blue}" stroke-width="0.62" fill="none" stroke-linecap="round" />
        <text x="6.8" y="19.6" font-size="0.78" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="#FFFFFF">ISLAND</text>
        ${stars.map(([sx, sy]) => `<polygon points="${star5Points(sx, sy, 0.85, 0.34)}" fill="${gold}" />`).join('')}
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },

  // 7. Baker Island (UM-81)
  {
    id: 'flag-um-81',
    char: buildSubdivisionTagChar('um81'),
    name: 'Flag: Baker Island',
    unicodeHex: buildSubdivisionUnicodeHex('um81'),
    category: 'extras-unicode',
    tags: [
      'flag',
      'baker island',
      'um-81',
      'united states minor outlying islands',
      'usa',
      'pacific',
      'equator',
      'subdivision',
      'non-rgi',
      'extras-unicode',
    ],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0038A8', fillSecondary: '#BF0A30', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const islandStar = star5Points(9.2, 10.6, 2.0, 0.8);
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="2" y1="15.0" x2="30" y2="15.0" stroke-width="${Math.max(0.85, sw * 0.4)}" />
          <line x1="2" y1="18.2" x2="30" y2="18.2" stroke-width="${Math.max(0.85, sw * 0.4)}" />
          <polygon points="${islandStar}" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <ellipse cx="21.0" cy="11.8" rx="3.4" ry="1.8" stroke-width="${Math.max(0.8, sw * 0.4)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-um-81-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-um-81-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="2" y="15.2" width="28" height="2.8" fill="#FFFFFF" />
          <polygon points="${islandStar}" fill="#FFFFFF" />
          <ellipse cx="21.0" cy="11.6" rx="3.2" ry="1.6" fill="#FFFFFF" />
        </g>`;
      }
      const blue = d ? c.primary : '#0038A8';
      const red = d ? c.secondary : '#BF0A30';
      return `${badge}<defs><clipPath id="wimoji-flag-um-81-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-um-81-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${blue}" />
        <rect x="2" y="14.4" width="28" height="1.2" fill="#FFFFFF" />
        <rect x="2" y="15.6" width="28" height="1.6" fill="${red}" />
        <rect x="2" y="17.2" width="28" height="1.2" fill="#FFFFFF" />
        <polygon points="${islandStar}" fill="#FFFFFF" />
        <ellipse cx="21.2" cy="11.4" rx="3.3" ry="1.6" fill="#FDE68A" stroke="#15803D" stroke-width="0.6" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#1E3A8A', 0.45)}`;
    },
  },

  // 8. Howland Island (UM-84)
  {
    id: 'flag-um-84',
    char: buildSubdivisionTagChar('um84'),
    name: 'Flag: Howland Island',
    unicodeHex: buildSubdivisionUnicodeHex('um84'),
    category: 'extras-unicode',
    tags: [
      'flag',
      'howland island',
      'um-84',
      'united states minor outlying islands',
      'usa',
      'earhart',
      'equator',
      'subdivision',
      'non-rgi',
      'extras-unicode',
    ],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const beacon = 'M15.0 13.8 H17.0 L17.6 18.6 H14.4 Z';
      const stars: Array<[number, number]> = [
        [7.6, 10.6],
        [10.2, 12.6],
        [23.8, 21.8],
      ];

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="2" y1="16.0" x2="30" y2="16.0" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <path d="${beacon}" stroke-width="${Math.max(0.9, sw * 0.45)}" />
          ${stars.map(([sx, sy]) => `<circle cx="${sx}" cy="${sy}" r="0.55" fill="${c.stroke}" stroke="none" />`).join('')}
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-um-84-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-um-84-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="2" y="15.2" width="28" height="2.0" fill="#FFFFFF" />
          <path d="${beacon}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.6" />
          ${stars.map(([sx, sy]) => `<circle cx="${sx}" cy="${sy}" r="0.85" fill="#FFFFFF" />`).join('')}
        </g>`;
      }
      const blue = d ? c.primary : '#002868';
      const gold = d ? c.secondary : '#FACC15';
      return `${badge}<defs><clipPath id="wimoji-flag-um-84-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-um-84-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${blue}" />
        <rect x="2" y="14.8" width="28" height="1.2" fill="#FFFFFF" />
        <rect x="2" y="16.0" width="28" height="1.2" fill="${gold}" />
        <rect x="2" y="17.2" width="28" height="1.2" fill="#FFFFFF" />
        <path d="${beacon}" fill="#FFFFFF" stroke="${gold}" stroke-width="0.55" />
        <polygon points="${star5Points(16.0, 11.4, 1.4, 0.56)}" fill="${gold}" />
        ${stars.map(([sx, sy]) => `<polygon points="${star5Points(sx, sy, 1.05, 0.42)}" fill="#FFFFFF" />`).join('')}
      </g>
      ${flagFrameBorder(d ? c.stroke : '#1E3A8A', 0.45)}`;
    },
  },

  // 9. Jarvis Island (UM-86)
  {
    id: 'flag-um-86',
    char: buildSubdivisionTagChar('um86'),
    name: 'Flag: Jarvis Island',
    unicodeHex: buildSubdivisionUnicodeHex('um86'),
    category: 'extras-unicode',
    tags: [
      'flag',
      'jarvis island',
      'um-86',
      'united states minor outlying islands',
      'usa',
      'equator',
      'subdivision',
      'non-rgi',
      'extras-unicode',
    ],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0038A8', fillSecondary: '#15803D', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const southStar = star5Points(22.4, 21.4, 2.0, 0.8);
      const island = 'M6.2 14.0 L10.0 10.6 L13.8 14.0 Z';
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="2" y1="15.0" x2="30" y2="15.0" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <path d="${island}" stroke-width="${Math.max(0.9, sw * 0.45)}" />
          <polygon points="${southStar}" stroke-width="${Math.max(0.85, sw * 0.42)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-um-86-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-um-86-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="2" y="14.8" width="28" height="2.4" fill="#FFFFFF" />
          <path d="${island}" fill="#FFFFFF" />
          <polygon points="${southStar}" fill="#FFFFFF" />
        </g>`;
      }
      const blue = d ? c.primary : '#0038A8';
      const green = d ? c.secondary : '#15803D';
      const red = d ? c.secondary : '#BF0A30';
      return `${badge}<defs><clipPath id="wimoji-flag-um-86-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-um-86-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${blue}" />
        <rect x="2" y="14.2" width="28" height="1.2" fill="${red}" />
        <rect x="2" y="15.4" width="28" height="1.4" fill="#FFFFFF" />
        <rect x="2" y="16.8" width="28" height="1.2" fill="${red}" />
        <path d="${island}" fill="${green}" stroke="#FFFFFF" stroke-width="0.45" />
        <polygon points="${southStar}" fill="#FFFFFF" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#1E3A8A', 0.45)}`;
    },
  },

  // 10. Kingman Reef (UM-89)
  {
    id: 'flag-um-89',
    char: buildSubdivisionTagChar('um89'),
    name: 'Flag: Kingman Reef',
    unicodeHex: buildSubdivisionUnicodeHex('um89'),
    category: 'extras-unicode',
    tags: [
      'flag',
      'kingman reef',
      'um-89',
      'united states minor outlying islands',
      'usa',
      'shark',
      'reef',
      'subdivision',
      'non-rgi',
      'extras-unicode',
    ],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#06B6D4', fillSecondary: '#64748B', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const shark =
        'M8.6 17.6 C11.4 15.8 14.0 15.6 15.4 15.6 L16.2 12.2 L18.0 15.6 C20.2 15.8 22.0 16.5 23.4 17.4 C21.8 18.4 19.6 19.0 16.2 19.0 C13.6 19.0 11.4 18.6 10.2 18.2 L8.2 20.0 L9.2 17.6 Z';

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="2" y1="19.3" x2="30" y2="19.3" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <path d="${shark}" stroke-width="${Math.max(0.95, sw * 0.48)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-um-89-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-um-89-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="2" y="19.3" width="28" height="6.7" fill="#FFFFFF" opacity="0.28" />
          <path d="${shark}" fill="#FFFFFF" />
        </g>`;
      }
      const aqua = d ? c.primary : '#06B6D4';
      const grey = d ? c.secondary : '#64748B';
      return `${badge}<defs><clipPath id="wimoji-flag-um-89-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-um-89-clip)">
        <rect x="2" y="6" width="28" height="13.3" fill="${aqua}" />
        <rect x="2" y="19.3" width="28" height="6.7" fill="${grey}" />
        <path d="${shark}" fill="#0F172A" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#0284C7', 0.45)}`;
    },
  },

  // 11. Palmyra Atoll (UM-95)
  {
    id: 'flag-um-95',
    char: buildSubdivisionTagChar('um95'),
    name: 'Flag: Palmyra Atoll',
    unicodeHex: buildSubdivisionUnicodeHex('um95'),
    category: 'extras-unicode',
    tags: [
      'flag',
      'palmyra atoll',
      'um-95',
      'united states minor outlying islands',
      'usa',
      'sun',
      'subdivision',
      'non-rgi',
      'extras-unicode',
    ],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#DC2626', fillSecondary: '#0038A8', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const sun = 'M11.6 17.6 A4.4 4.4 0 0 1 20.4 17.6 Z';
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="2" y1="17.6" x2="30" y2="17.6" stroke-width="${Math.max(0.9, sw * 0.45)}" />
          <line x1="2" y1="21.8" x2="30" y2="21.8" stroke-width="${Math.max(0.9, sw * 0.45)}" />
          <path d="${sun}" stroke-width="${Math.max(0.9, sw * 0.45)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-um-95-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-um-95-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="2" y="17.6" width="28" height="4.2" fill="#FFFFFF" />
          <path d="${sun}" fill="#FFFFFF" />
        </g>`;
      }
      const red = d ? c.primary : '#DC2626';
      const blue = d ? c.secondary : '#0038A8';
      const gold = d ? '#FFFFFF' : '#FACC15';
      return `${badge}<defs><clipPath id="wimoji-flag-um-95-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-um-95-clip)">
        <rect x="2" y="6" width="28" height="11.6" fill="${red}" />
        <path d="${sun}" fill="${gold}" />
        <rect x="2" y="17.6" width="28" height="4.2" fill="${blue}" />
        <rect x="2" y="21.8" width="28" height="4.2" fill="${gold}" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },
];
