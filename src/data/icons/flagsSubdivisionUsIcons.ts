import { WimojiIconDef, WimojiStyleOptions } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';
import {
  FLAG_X,
  FLAG_Y,
  FLAG_W,
  FLAG_H,
  FLAG_RECT_ATTRS,
  flagFrameBorder,
  renderUnionJack,
  renderUnionJackOutline,
  renderUnionJackSilhouetteCutout,
  star5Points,
  starNPoints,
  crescentPath,
  renderHorizontalTriband,
} from './flagsCountryAIcons';
import { renderVerticalTriband } from './flagsCountryBIcons';
import { buildSubdivisionTagChar, buildSubdivisionUnicodeHex } from './flagsSubdivisionCaIcons';

function makeSealFlag(
  opts: WimojiStyleOptions,
  clipId: string,
  fieldCol: string,
  sealColorSvg: string,
  sealOutlineSvg: string,
  sealSilhouetteSvg: string,
  optsExtra?: { borderStroke?: string; lightField?: boolean }
): string {
  const c = resolveColors(opts, {
    fillPrimary: fieldCol,
    fillSecondary: '#FACC15',
    stroke: '#1E293B',
  });
  const badge = getBadgeMarkup(opts);
  const sw = opts.strokeWidth ?? 2;
  const o = opts.style === 'outline';
  const d = opts.style === 'duotone';
  const s = opts.style === 'silhouette';

  if (o) {
    return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <rect ${FLAG_RECT_ATTRS} />
      ${sealOutlineSvg}
    </g>`;
  }

  if (s) {
    if (optsExtra?.lightField) {
      return `${badge}<g>
        <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.4" />
        ${sealSilhouetteSvg}
      </g>`;
    }
    return `${badge}<g>
      <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
      ${sealSilhouetteSvg}
    </g>`;
  }

  const bg = d ? (optsExtra?.lightField ? '#FFFFFF' : c.primary) : fieldCol;
  return `${badge}<defs><clipPath id="${clipId}"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
  <g clip-path="url(#${clipId})">
    <rect ${FLAG_RECT_ATTRS} fill="${bg}" />
    ${sealColorSvg}
  </g>
  ${flagFrameBorder(d ? c.stroke : optsExtra?.borderStroke ?? '#94A3B8', 0.45)}`;
}

export const subdivisionFlagsUsIcons: WimojiIconDef[] = [
  // 1. Alabama (US-AL)
  {
    id: 'flag-us-al',
    char: buildSubdivisionTagChar('usal'),
    name: 'Flag: Alabama',
    unicodeHex: buildSubdivisionUnicodeHex('usal'),
    category: 'extras-unicode',
    tags: ['flag', 'alabama', 'us-al', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#B10021', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      if (o) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-al-out"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <g clip-path="url(#wimoji-flag-us-al-out)">
            <line x1="2" y1="6" x2="30" y2="26" stroke-width="${Math.max(1.4, sw * 0.75)}" />
            <line x1="30" y1="6" x2="2" y2="26" stroke-width="${Math.max(1.4, sw * 0.75)}" />
          </g>
          <rect ${FLAG_RECT_ATTRS} />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-al-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-al-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.6" />
          <line x1="2" y1="6" x2="30" y2="26" stroke="${c.primary}" stroke-width="3.6" />
          <line x1="30" y1="6" x2="2" y2="26" stroke="${c.primary}" stroke-width="3.6" />
        </g>`;
      }
      const redCol = d ? c.primary : '#B10021';
      return `${badge}<defs><clipPath id="wimoji-flag-us-al-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-al-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" />
        <line x1="2" y1="6" x2="30" y2="26" stroke="${redCol}" stroke-width="3.8" />
        <line x1="30" y1="6" x2="2" y2="26" stroke="${redCol}" stroke-width="3.8" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.55)}`;
    },
  },

  // 2. Alaska (US-AK)
  {
    id: 'flag-us-ak',
    char: buildSubdivisionTagChar('usak'),
    name: 'Flag: Alaska',
    unicodeHex: buildSubdivisionUnicodeHex('usak'),
    category: 'extras-unicode',
    tags: ['flag', 'alaska', 'us-ak', 'usa', 'united states', 'state', 'big dipper', 'polaris', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0F204B', fillSecondary: '#FFB612', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const dipper: Array<[number, number]> = [
        [6.8, 13.8],
        [9.8, 15.6],
        [12.4, 17.5],
        [15.0, 19.6],
        [14.8, 22.8],
        [18.2, 23.4],
        [19.2, 20.4],
      ];
      const polaris: [number, number] = [25.6, 9.6];

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          ${dipper.map(([sx, sy]) => `<circle cx="${sx}" cy="${sy}" r="0.7" fill="${c.stroke}" stroke="none" />`).join('')}
          <polygon points="${star5Points(polaris[0], polaris[1], 1.8, 0.75)}" stroke-width="${Math.max(0.85, sw * 0.45)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          ${dipper.map(([sx, sy]) => `<circle cx="${sx}" cy="${sy}" r="0.95" fill="#FFFFFF" />`).join('')}
          <polygon points="${star5Points(polaris[0], polaris[1], 1.8, 0.75)}" fill="#FFFFFF" />
        </g>`;
      }
      const bg = d ? c.primary : '#0F204B';
      const gold = d ? c.secondary : '#FFB612';
      return `${badge}<defs><clipPath id="wimoji-flag-us-ak-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-ak-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${bg}" />
        ${dipper.map(([sx, sy]) => `<polygon points="${star5Points(sx, sy, 1.05, 0.44)}" fill="${gold}" />`).join('')}
        <polygon points="${star5Points(polaris[0], polaris[1], 1.85, 0.78)}" fill="${gold}" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#1E3A8A', 0.45)}`;
    },
  },

  // 3. Arizona (US-AZ)
  {
    id: 'flag-us-az',
    char: buildSubdivisionTagChar('usaz'),
    name: 'Flag: Arizona',
    unicodeHex: buildSubdivisionUnicodeHex('usaz'),
    category: 'extras-unicode',
    tags: ['flag', 'arizona', 'us-az', 'usa', 'united states', 'state', 'sunburst', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#CE5C17', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const star = star5Points(16, 16, 4.6, 1.85);
      const rays = [
        '16,16 2,6 6.2,6',
        '16,16 10.6,6 14.4,6',
        '16,16 17.6,6 21.4,6',
        '16,16 25.8,6 30,6',
        '16,16 2,16 2,10.5',
        '16,16 30,10.5 30,16',
      ];

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <path d="M2 16 H11.8 M20.2 16 H30" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <path d="M16 11.4 L6 6 M16 11.4 L16 6 M16 11.4 L26 6" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <polygon points="${star}" stroke-width="${Math.max(1.0, sw * 0.5)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-az-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-az-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="2" y="6" width="28" height="10" fill="#FFFFFF" opacity="0.22" />
          ${rays.map((pts) => `<polygon points="${pts}" fill="#FFFFFF" opacity="0.35" />`).join('')}
          <polygon points="${star}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.9" />
        </g>`;
      }
      const blue = d ? c.primary : '#002868';
      const red = d ? c.secondary : '#BF0A30';
      const yellow = d ? '#FFFFFF' : '#FED700';
      const copper = d ? c.secondary : '#CE5C17';
      return `${badge}<defs><clipPath id="wimoji-flag-us-az-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-az-clip)">
        <rect x="${FLAG_X}" y="${FLAG_Y}" width="${FLAG_W}" height="10" fill="${yellow}" />
        ${rays.map((pts) => `<polygon points="${pts}" fill="${red}" />`).join('')}
        <rect x="${FLAG_X}" y="16" width="${FLAG_W}" height="10" fill="${blue}" />
        <polygon points="${star}" fill="${copper}" stroke="${d ? '#FFFFFF' : '#7C2D12'}" stroke-width="0.3" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#1E3A8A', 0.45)}`;
    },
  },

  // 4. Arkansas (US-AR)
  {
    id: 'flag-us-ar',
    char: buildSubdivisionTagChar('usar'),
    name: 'Flag: Arkansas',
    unicodeHex: buildSubdivisionUnicodeHex('usar'),
    category: 'extras-unicode',
    tags: ['flag', 'arkansas', 'us-ar', 'usa', 'united states', 'state', 'diamond', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#BF0A30', fillSecondary: '#002868', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const diamond = '16,8.2 26.8,16 16,23.8 5.2,16';
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <polygon points="${diamond}" stroke-width="${Math.max(1.0, sw * 0.55)}" />
          <line x1="12.2" y1="16" x2="19.8" y2="16" stroke-width="${Math.max(1.0, sw * 0.5)}" />
          <circle cx="16" cy="12.6" r="0.8" fill="${c.stroke}" stroke="none" />
          <circle cx="13.2" cy="19.2" r="0.7" fill="${c.stroke}" stroke="none" />
          <circle cx="16" cy="19.8" r="0.7" fill="${c.stroke}" stroke="none" />
          <circle cx="18.8" cy="19.2" r="0.7" fill="${c.stroke}" stroke="none" />
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <polygon points="${diamond}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.2" />
          <text x="16" y="16.36" font-size="0.96" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="${c.primary}">ARKANSAS</text>
          <polygon points="${star5Points(16, 12.4, 1.15, 0.48)}" fill="${c.primary}" />
          <polygon points="${star5Points(13.2, 19.2, 1.0, 0.42)}" fill="${c.primary}" />
          <polygon points="${star5Points(16, 19.9, 1.0, 0.42)}" fill="${c.primary}" />
          <polygon points="${star5Points(18.8, 19.2, 1.0, 0.42)}" fill="${c.primary}" />
        </g>`;
      }
      const red = d ? c.primary : '#BF0A30';
      const blue = d ? c.secondary : '#002868';
      return `${badge}<defs><clipPath id="wimoji-flag-us-ar-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-ar-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${red}" />
        <polygon points="${diamond}" fill="#FFFFFF" stroke="${blue}" stroke-width="2.0" stroke-linejoin="round" />
        <text x="16" y="16.36" font-size="0.96" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="${blue}">ARKANSAS</text>
        <polygon points="${star5Points(16, 12.4, 1.15, 0.48)}" fill="${blue}" />
        <polygon points="${star5Points(13.2, 19.2, 1.0, 0.42)}" fill="${blue}" />
        <polygon points="${star5Points(16, 19.9, 1.0, 0.42)}" fill="${blue}" />
        <polygon points="${star5Points(18.8, 19.2, 1.0, 0.42)}" fill="${blue}" />
        <circle cx="11.2" cy="12.4" r="0.45" fill="#FFFFFF" />
        <circle cx="20.8" cy="12.4" r="0.45" fill="#FFFFFF" />
        <circle cx="11.2" cy="19.6" r="0.45" fill="#FFFFFF" />
        <circle cx="20.8" cy="19.6" r="0.45" fill="#FFFFFF" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },

  // 5. California (US-CA)
  {
    id: 'flag-us-ca',
    char: buildSubdivisionTagChar('usca'),
    name: 'Flag: California',
    unicodeHex: buildSubdivisionUnicodeHex('usca'),
    category: 'extras-unicode',
    tags: ['flag', 'california', 'us-ca', 'usa', 'united states', 'state', 'bear', 'grizzly', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#B71234', fillSecondary: '#78350F', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const star = star5Points(7.0, 10.6, 2.0, 0.8);
      const bear = 'M11.6 18.8 L11.4 16.0 C11.4 14.3 13.0 13.6 15.2 13.6 L18.2 13.2 C19.5 13.2 20.6 13.9 21.0 15.0 L21.4 18.8 H19.6 L19.3 16.8 H17.2 L16.9 18.8 H15.2 L15.0 16.8 H13.4 L13.1 18.8 Z';
      const grass = 'M10.2 19.4 Q16.0 18.1 22.0 19.4 Z';

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="2" y1="22.4" x2="30" y2="22.4" stroke-width="${Math.max(1.0, sw * 0.5)}" />
          <polygon points="${star}" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <path d="${bear}" stroke-width="${Math.max(0.9, sw * 0.45)}" />
          <line x1="10.2" y1="19.6" x2="21.8" y2="19.6" stroke-width="${Math.max(0.85, sw * 0.42)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-ca-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-ca-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.4" />
          <rect x="2" y="22.4" width="28" height="3.6" fill="${c.primary}" />
          <polygon points="${star}" fill="${c.primary}" />
          <path d="${bear}" fill="${c.primary}" />
          <path d="${grass}" fill="${c.primary}" />
          <text x="16" y="21.45" font-size="1.15" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="${c.primary}">CALIFORNIA REPUBLIC</text>
        </g>`;
      }

      const red = d ? c.primary : '#B71234';
      const brown = d ? c.secondary : '#78350F';
      const green = d ? c.primary : '#15803D';
      return `${badge}<defs><clipPath id="wimoji-flag-us-ca-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-ca-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" />
        <rect x="2" y="22.4" width="28" height="3.6" fill="${red}" />
        <polygon points="${star}" fill="${red}" />
        <path d="${grass}" fill="${green}" />
        <path d="${bear}" fill="${brown}" />
        <circle cx="12.2" cy="14.6" r="0.6" fill="#451A03" />
        <text x="16" y="21.45" font-size="1.15" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="${d ? c.stroke : '#334155'}">CALIFORNIA REPUBLIC</text>
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.55)}`;
    },
  },

  // 6. Colorado (US-CO)
  {
    id: 'flag-us-co',
    char: buildSubdivisionTagChar('usco'),
    name: 'Flag: Colorado',
    unicodeHex: buildSubdivisionUnicodeHex('usco'),
    category: 'extras-unicode',
    tags: ['flag', 'colorado', 'us-co', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const cPath = 'M17.2 12.2 A5.2 5.2 0 1 0 17.2 19.8 L15.2 17.9 A2.6 2.6 0 1 1 15.2 14.1 Z';
      return renderHorizontalTriband(
        opts,
        'wimoji-flag-us-co-clip',
        '#002868',
        '#FFFFFF',
        '#002868',
        `<g>
          <path d="M18.0 13.0 A5.4 5.4 0 1 0 18.0 19.0 L15.8 17.5 A2.8 2.8 0 1 1 15.8 14.5 Z" fill="${opts.style === 'duotone' ? resolveColors(opts, { fillSecondary: '#BF0A30' }).secondary : '#BF0A30'}" />
          <circle cx="13.2" cy="16" r="2.75" fill="${opts.style === 'duotone' ? '#FFFFFF' : '#FFD700'}" />
        </g>`,
        `<circle cx="13.2" cy="16" r="4.6" stroke-width="1.1" />
         <circle cx="13.2" cy="16" r="2.1" stroke-width="0.85" />`,
        `<path d="${cPath}" fill="#FFFFFF" />
         <circle cx="13.2" cy="16" r="2.4" fill="${resolveColors(opts, { fillPrimary: '#002868' }).primary}" />`
      );
    },
  },

  // 7. Connecticut (US-CT)
  {
    id: 'flag-us-ct',
    char: buildSubdivisionTagChar('usct'),
    name: 'Flag: Connecticut',
    unicodeHex: buildSubdivisionUnicodeHex('usct'),
    category: 'extras-unicode',
    tags: ['flag', 'connecticut', 'us-ct', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const shield = 'M11.8 9.6 H20.2 V14.8 C20.2 17.8 16 20.2 16 20.2 C16 20.2 11.8 17.8 11.8 14.8 Z';
      return makeSealFlag(
        opts,
        'wimoji-flag-us-ct-clip',
        '#002868',
        `<g>
          <path d="${shield}" fill="#FFFFFF" stroke="${opts.style === 'duotone' ? c.secondary : '#FACC15'}" stroke-width="0.9" />
          <circle cx="14.2" cy="12.6" r="1.0" fill="#15803D" />
          <circle cx="17.8" cy="12.6" r="1.0" fill="#15803D" />
          <circle cx="16.0" cy="16.4" r="1.0" fill="#15803D" />
          <path d="M11.6 21.8 Q16 23.0 20.4 21.8" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" fill="none" />
        </g>`,
        `<path d="${shield}" stroke-width="1.0" />
         <path d="M11.6 21.8 Q16 23.0 20.4 21.8" stroke-width="0.9" />`,
        `<path d="${shield}" fill="#FFFFFF" />
         <circle cx="14.2" cy="12.8" r="0.9" fill="${c.primary}" />
         <circle cx="17.8" cy="12.8" r="0.9" fill="${c.primary}" />
         <circle cx="16.0" cy="16.4" r="0.9" fill="${c.primary}" />
         <path d="M11.6 21.8 Q16 23.0 20.4 21.8" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" fill="none" />`
      );
    },
  },

  // 8. Delaware (US-DE)
  {
    id: 'flag-us-de',
    char: buildSubdivisionTagChar('usde'),
    name: 'Flag: Delaware',
    unicodeHex: buildSubdivisionUnicodeHex('usde'),
    category: 'extras-unicode',
    tags: ['flag', 'delaware', 'us-de', 'usa', 'united states', 'state', 'diamond', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#528B8B', fillSecondary: '#E6C280', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const diamond = '16,7.6 25.4,15.2 16,22.8 6.6,15.2';
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <polygon points="${diamond}" stroke-width="${Math.max(1.0, sw * 0.5)}" />
          <rect x="14.2" y="13.0" width="3.6" height="4.4" rx="0.8" stroke-width="${Math.max(0.85, sw * 0.42)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <polygon points="${diamond}" fill="#FFFFFF" />
          <rect x="14.2" y="13.0" width="3.6" height="4.4" rx="0.8" fill="${c.primary}" />
          <text x="16" y="25.05" font-size="1.15" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">DECEMBER 7, 1787</text>
        </g>`;
      }
      return `${badge}<defs><clipPath id="wimoji-flag-us-de-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-de-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${d ? c.primary : '#528B8B'}" />
        <polygon points="${diamond}" fill="${d ? c.secondary : '#E6C280'}" />
        <rect x="14.2" y="13.0" width="3.6" height="4.4" rx="0.8" fill="#FFFFFF" stroke="#002868" stroke-width="0.6" />
        <line x1="14.4" y1="15.2" x2="17.6" y2="15.2" stroke="#002868" stroke-width="1.0" />
        <circle cx="16" cy="11.2" r="0.9" fill="#15803D" />
        <line x1="12.8" y1="13.4" x2="12.8" y2="17.4" stroke="#78350F" stroke-width="1.0" stroke-linecap="round" />
        <line x1="19.2" y1="13.4" x2="19.2" y2="17.4" stroke="#002868" stroke-width="1.0" stroke-linecap="round" />
        <text x="16" y="25.05" font-size="1.15" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">DECEMBER 7, 1787</text>
      </g>
      ${flagFrameBorder(d ? c.stroke : '#64748B', 0.45)}`;
    },
  },

  // 9. District of Columbia (US-DC)
  {
    id: 'flag-us-dc',
    char: buildSubdivisionTagChar('usdc'),
    name: 'Flag: District of Columbia',
    unicodeHex: buildSubdivisionUnicodeHex('usdc'),
    category: 'extras-unicode',
    tags: ['flag', 'washington dc', 'district of columbia', 'us-dc', 'usa', 'united states', 'capital', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#E81B39', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const stars = [8.5, 16.0, 23.5].map((sx) => star5Points(sx, 10.2, 2.0, 0.8));
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          ${stars.map((pts) => `<polygon points="${pts}" stroke-width="${Math.max(0.85, sw * 0.42)}" />`).join('')}
          <line x1="2" y1="15.8" x2="30" y2="15.8" stroke-width="${Math.max(1.2, sw * 0.65)}" />
          <line x1="2" y1="21.0" x2="30" y2="21.0" stroke-width="${Math.max(1.2, sw * 0.65)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-dc-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-dc-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.4" />
          ${stars.map((pts) => `<polygon points="${pts}" fill="${c.primary}" />`).join('')}
          <rect x="2" y="14.4" width="28" height="2.8" fill="${c.primary}" />
          <rect x="2" y="19.6" width="28" height="2.8" fill="${c.primary}" />
        </g>`;
      }
      const red = d ? c.primary : '#E81B39';
      return `${badge}<defs><clipPath id="wimoji-flag-us-dc-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-dc-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" />
        ${stars.map((pts) => `<polygon points="${pts}" fill="${red}" />`).join('')}
        <rect x="2" y="14.4" width="28" height="2.8" fill="${red}" />
        <rect x="2" y="19.6" width="28" height="2.8" fill="${red}" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.55)}`;
    },
  },

  // 10. Florida (US-FL)
  {
    id: 'flag-us-fl',
    char: buildSubdivisionTagChar('usfl'),
    name: 'Flag: Florida',
    unicodeHex: buildSubdivisionUnicodeHex('usfl'),
    category: 'extras-unicode',
    tags: ['flag', 'florida', 'us-fl', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#D21034', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      if (o) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-fl-out"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <g clip-path="url(#wimoji-flag-us-fl-out)">
            <line x1="2" y1="6" x2="30" y2="26" stroke-width="${Math.max(1.2, sw * 0.6)}" />
            <line x1="30" y1="6" x2="2" y2="26" stroke-width="${Math.max(1.2, sw * 0.6)}" />
          </g>
          <circle cx="16" cy="16" r="4.0" fill="#FFFFFF" stroke="${c.stroke}" stroke-width="${Math.max(1.0, sw * 0.5)}" />
          <path d="M16 14.5 V18.5 M14.3 15.5 L16 14.5 L17.7 15.5" stroke-width="${Math.max(0.85, sw * 0.4)}" />
          <rect ${FLAG_RECT_ATTRS} />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-fl-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-fl-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.5" />
          <line x1="2" y1="6" x2="30" y2="26" stroke="${c.primary}" stroke-width="3.2" />
          <line x1="30" y1="6" x2="2" y2="26" stroke="${c.primary}" stroke-width="3.2" />
          <circle cx="16" cy="16" r="4.2" fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.2" />
          <circle cx="16" cy="16" r="2.1" fill="${c.primary}" />
        </g>`;
      }
      const red = d ? c.primary : '#D21034';
      const gold = d ? c.secondary : '#FACC15';
      return `${badge}<defs><clipPath id="wimoji-flag-us-fl-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-fl-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" />
        <line x1="2" y1="6" x2="30" y2="26" stroke="${red}" stroke-width="3.4" />
        <line x1="30" y1="6" x2="2" y2="26" stroke="${red}" stroke-width="3.4" />
        <circle cx="16" cy="16" r="4.2" fill="${gold}" stroke="#78350F" stroke-width="0.6" />
        <circle cx="16" cy="16" r="3.1" fill="#38BDF8" />
        <path d="M13.2 17.0 A3.0 3.0 0 0 0 18.8 17.0 Z" fill="#15803D" />
        <circle cx="16" cy="14.5" r="1.1" fill="#FDE047" />
        <line x1="16" y1="15.0" x2="16" y2="17.8" stroke="#78350F" stroke-width="0.7" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.55)}`;
    },
  },

  // 11. Georgia (US-GA)
  {
    id: 'flag-us-ga',
    char: buildSubdivisionTagChar('usga'),
    name: 'Flag: Georgia',
    unicodeHex: buildSubdivisionUnicodeHex('usga'),
    category: 'extras-unicode',
    tags: ['flag', 'georgia', 'us-ga', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#BF0A30', fillSecondary: '#002868', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const ringPts: string[] = [];
      for (let i = 0; i < 13; i++) {
        const a = (i * 2 * Math.PI) / 13;
        ringPts.push(
          `<circle cx="${(8.2 + 3.8 * Math.cos(a)).toFixed(2)}" cy="${(12.6 + 3.8 * Math.sin(a)).toFixed(2)}" r="0.45" fill="#FFFFFF" />`
        );
      }

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <path d="M14.4 6 V19.3 H2" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <line x1="14.4" y1="12.7" x2="30" y2="12.7" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <line x1="2" y1="19.3" x2="30" y2="19.3" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <circle cx="8.2" cy="12.6" r="3.4" stroke-width="${Math.max(0.8, sw * 0.4)}" stroke-dasharray="1.2 1.2" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-ga-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-ga-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="2" y="12.7" width="28" height="6.6" fill="#FFFFFF" />
          <rect x="2" y="6" width="12.4" height="13.3" fill="${c.primary}" />
          <circle cx="8.2" cy="12.6" r="3.3" fill="none" stroke="#FFFFFF" stroke-width="0.9" stroke-dasharray="1.1 1.0" />
          <circle cx="8.2" cy="12.6" r="1.3" fill="#FFFFFF" />
        </g>`;
      }
      const red = d ? c.primary : '#BF0A30';
      const blue = d ? c.secondary : '#002868';
      return `${badge}<defs><clipPath id="wimoji-flag-us-ga-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-ga-clip)">
        <rect x="2" y="6" width="28" height="6.7" fill="${red}" />
        <rect x="2" y="12.7" width="28" height="6.6" fill="#FFFFFF" />
        <rect x="2" y="19.3" width="28" height="6.7" fill="${red}" />
        <rect x="2" y="6" width="12.4" height="13.3" fill="${blue}" />
        ${ringPts.join('')}
        <path d="M6.4 14.1 V11.4 H10.0 V14.1" stroke="#FACC15" stroke-width="0.85" fill="none" />
        <line x1="8.2" y1="11.4" x2="8.2" y2="14.1" stroke="#FACC15" stroke-width="0.7" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },

  // 12. Hawaii (US-HI)
  {
    id: 'flag-us-hi',
    char: buildSubdivisionTagChar('ushi'),
    name: 'Flag: Hawaii',
    unicodeHex: buildSubdivisionUnicodeHex('ushi'),
    category: 'extras-unicode',
    tags: ['flag', 'hawaii', 'us-hi', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#C8102E', fillSecondary: '#012169', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const stripeCols = ['#FFFFFF', '#C8102E', '#012169', '#FFFFFF', '#C8102E', '#012169', '#FFFFFF', '#C8102E'];
      const sh = FLAG_H / 8;

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          ${renderUnionJackOutline(FLAG_X, FLAG_Y, 13.0, 10.0, c.stroke, sw)}
          ${[1, 2, 3, 4, 5, 6, 7]
            .map((i) => {
              const y = (FLAG_Y + i * sh).toFixed(2);
              const xStart = i * sh < 10.0 ? 15.0 : FLAG_X;
              return `<line x1="${xStart}" y1="${y}" x2="30" y2="${y}" stroke-width="${Math.max(0.75, sw * 0.38)}" />`;
            })
            .join('')}
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-hi-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-hi-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.4" />
          ${stripeCols
            .map((col, i) =>
              col !== '#FFFFFF'
                ? `<rect x="${FLAG_X}" y="${(FLAG_Y + i * sh).toFixed(2)}" width="${FLAG_W}" height="${(sh + 0.1).toFixed(2)}" fill="${c.primary}" />`
                : ''
            )
            .join('')}
          <rect x="${FLAG_X}" y="${FLAG_Y}" width="13.0" height="10.0" fill="${c.primary}" />
          ${renderUnionJackSilhouetteCutout(FLAG_X, FLAG_Y, 13.0, 10.0)}
        </g>`;
      }

      return `${badge}<defs><clipPath id="wimoji-flag-us-hi-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-hi-clip)">
        ${stripeCols
          .map((col, i) => {
            const fill = d ? (col === '#FFFFFF' ? '#FFFFFF' : col === '#C8102E' ? c.primary : c.secondary) : col;
            return `<rect x="${FLAG_X}" y="${(FLAG_Y + i * sh).toFixed(2)}" width="${FLAG_W}" height="${(sh + 0.15).toFixed(2)}" fill="${fill}" />`;
          })
          .join('')}
        ${
          d
            ? `<rect x="${FLAG_X}" y="${FLAG_Y}" width="13.0" height="10.0" fill="${c.secondary}" />
               <path d="M2 6 L15 16 M15 6 L2 16" stroke="#FFFFFF" stroke-width="1.4" />
               <path d="M8.5 6 V16 M2 11 H15" stroke="#FFFFFF" stroke-width="2.2" />`
            : renderUnionJack(FLAG_X, FLAG_Y, 13.0, 10.0, 'wimoji-flag-us-hi-uj')
        }
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.5)}`;
    },
  },

  // 13. Idaho (US-ID)
  {
    id: 'flag-us-id',
    char: buildSubdivisionTagChar('usid'),
    name: 'Flag: Idaho',
    unicodeHex: buildSubdivisionUnicodeHex('usid'),
    category: 'extras-unicode',
    tags: ['flag', 'idaho', 'us-id', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      return makeSealFlag(
        opts,
        'wimoji-flag-us-id-clip',
        '#002868',
        `<g>
          <circle cx="16" cy="14.0" r="4.8" fill="#E0F2FE" stroke="${opts.style === 'duotone' ? c.secondary : '#FACC15'}" stroke-width="1.0" />
          <polygon points="12.4,16.5 15.2,12.4 18.2,16.5" fill="#15803D" />
          <polygon points="15.0,16.5 17.5,13.2 19.6,16.5" fill="#0F766E" />
          <rect x="9.6" y="20.2" width="12.8" height="2.2" rx="0.6" fill="#BF0A30" stroke="#FACC15" stroke-width="0.4" />
          <text x="16" y="21.65" font-size="0.9" font-weight="900" letter-spacing="0.03" text-anchor="middle" fill="#FFFFFF">STATE OF IDAHO</text>
        </g>`,
        `<circle cx="16" cy="14.0" r="4.5" stroke-width="0.95" />
         <path d="M10.4 21.3 H21.6" stroke-width="1.1" />`,
        `<circle cx="16" cy="14.0" r="4.6" fill="#FFFFFF" />
         <polygon points="12.5,16.6 16,12.1 19.5,16.6" fill="${c.primary}" />
         <rect x="9.6" y="20.2" width="12.8" height="2.2" rx="0.6" fill="#FFFFFF" />
         <text x="16" y="21.65" font-size="0.9" font-weight="900" letter-spacing="0.03" text-anchor="middle" fill="${c.primary}">STATE OF IDAHO</text>`
      );
    },
  },

  // 14. Illinois (US-IL)
  {
    id: 'flag-us-il',
    char: buildSubdivisionTagChar('usil'),
    name: 'Flag: Illinois',
    unicodeHex: buildSubdivisionUnicodeHex('usil'),
    category: 'extras-unicode',
    tags: ['flag', 'illinois', 'us-il', 'usa', 'united states', 'state', 'eagle', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#BF0A30', stroke: '#1E293B' });
      const ilBlue = opts.style === 'duotone' ? c.primary : '#002868';
      return makeSealFlag(
        opts,
        'wimoji-flag-us-il-clip',
        '#FFFFFF',
        `<g>
          <path d="M11.2 14.5 C12.4 10.4 19.6 10.4 20.8 14.5 L18.2 14.2 L16 16.4 L13.8 14.2 Z" fill="#78350F" />
          <circle cx="16" cy="11.5" r="1.3" fill="#FFFFFF" stroke="#78350F" stroke-width="0.5" />
          <rect x="14.4" y="14.0" width="3.2" height="3.5" rx="0.6" fill="#FFFFFF" stroke="#002868" stroke-width="0.55" />
          <rect x="14.5" y="14.0" width="3.0" height="1.2" fill="#002868" />
          <path d="M11.6 18.6 Q16 20.0 20.4 18.6" stroke="#15803D" stroke-width="1.1" fill="none" />
          <path d="M12.8 13.1 Q16 14.0 19.2 13.1" stroke="#BF0A30" stroke-width="0.85" fill="none" />
          <text x="16" y="23.4" font-size="2.05" font-weight="900" letter-spacing="0.06" text-anchor="middle" fill="${ilBlue}">ILLINOIS</text>
        </g>`,
        `<path d="M11.4 14.5 C12.8 10.6 19.2 10.6 20.6 14.5" stroke-width="1.0" />
         <rect x="14.2" y="13.8" width="3.6" height="3.6" rx="0.6" stroke-width="0.85" />
         <path d="M11.8 19.0 Q16 20.2 20.2 19.0" stroke-width="0.9" />
         <line x1="11.2" y1="22.8" x2="20.8" y2="22.8" stroke-width="1.0" />`,
        `<path d="M11.2 14.5 C12.4 10.4 19.6 10.4 20.8 14.5 L18.2 14.2 L16 17.6 L13.8 14.2 Z" fill="${c.primary}" />
         <path d="M11.8 19.0 Q16 20.2 20.2 19.0" stroke="${c.primary}" stroke-width="1.3" fill="none" />
         <text x="16" y="23.4" font-size="2.05" font-weight="900" letter-spacing="0.06" text-anchor="middle" fill="${c.primary}">ILLINOIS</text>`,
        { lightField: true }
      );
    },
  },

  // 15. Indiana (US-IN)
  {
    id: 'flag-us-in',
    char: buildSubdivisionTagChar('usin'),
    name: 'Flag: Indiana',
    unicodeHex: buildSubdivisionUnicodeHex('usin'),
    category: 'extras-unicode',
    tags: ['flag', 'indiana', 'us-in', 'usa', 'united states', 'state', 'torch', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FFD700', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const outerStars: string[] = [];
      for (let i = 0; i < 13; i++) {
        const a = (-90 + (i * 360) / 13) * (Math.PI / 180);
        outerStars.push(
          `<circle cx="${(16 + 7.2 * Math.cos(a)).toFixed(2)}" cy="${(16 + 7.2 * Math.sin(a)).toFixed(2)}" r="0.52" fill="${o ? c.stroke : d ? c.secondary : '#FFD700'}" />`
        );
      }

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="16" y1="14.4" x2="16" y2="21.0" stroke-width="${Math.max(1.1, sw * 0.55)}" />
          <path d="M14.8 14.0 Q16 11.0 17.2 14.0 Z" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <circle cx="16" cy="16" r="6.8" stroke-width="${Math.max(0.75, sw * 0.38)}" stroke-dasharray="1.0 2.2" />
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <text x="16" y="12.7" font-size="1.12" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">INDIANA</text>
          <rect x="15.3" y="15.0" width="1.4" height="6.0" rx="0.6" fill="#FFFFFF" />
          <path d="M14.6 14.8 C14.6 13.5 16 12.8 16 12.8 C16 12.8 17.4 13.5 17.4 14.8 Z" fill="#FFFFFF" />
          <circle cx="16" cy="16" r="7.0" fill="none" stroke="#FFFFFF" stroke-width="1.0" stroke-dasharray="1.1 2.2" />
        </g>`;
      }
      const bg = d ? c.primary : '#002868';
      const gold = d ? c.secondary : '#FFD700';
      return `${badge}<defs><clipPath id="wimoji-flag-us-in-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-in-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${bg}" />
        ${outerStars.join('')}
        <polygon points="${star5Points(16, 10.4, 1.05, 0.44)}" fill="${gold}" />
        <text x="16" y="12.7" font-size="1.12" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="${gold}">INDIANA</text>
        <path d="M15.1 15.2 H16.9 L16.4 21.0 H15.6 Z" fill="${gold}" />
        <path d="M14.7 15.0 C14.5 13.7 16 12.9 16 12.9 C16 12.9 17.5 13.7 17.3 15.0 Z" fill="${d ? '#FFFFFF' : '#F97316'}" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#1E3A8A', 0.45)}`;
    },
  },

  // 16. Iowa (US-IA)
  {
    id: 'flag-us-ia',
    char: buildSubdivisionTagChar('usia'),
    name: 'Flag: Iowa',
    unicodeHex: buildSubdivisionUnicodeHex('usia'),
    category: 'extras-unicode',
    tags: ['flag', 'iowa', 'us-ia', 'usa', 'united states', 'state', 'eagle', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#BF0A30', stroke: '#1E293B' });
      const iaRed = opts.style === 'duotone' ? c.secondary : '#BF0A30';
      return renderVerticalTriband(
        opts,
        'wimoji-flag-us-ia-clip',
        '#002868',
        '#FFFFFF',
        '#BF0A30',
        `<g>
          <path d="M12.2 14.4 C13.6 11.2 18.4 11.2 19.8 14.4 L16 13.2 Z" fill="#78350F" />
          <circle cx="16" cy="12.0" r="0.95" fill="#FFFFFF" stroke="#78350F" stroke-width="0.4" />
          <path d="M11.6 16.3 Q16 17.7 20.4 16.3" stroke="#002868" stroke-width="1.0" fill="none" />
          <text x="16" y="21.6" font-size="2.0" font-weight="900" letter-spacing="0.05" text-anchor="middle" fill="${iaRed}">IOWA</text>
        </g>`,
        `<path d="M12.5 14.4 C14.0 11.6 18.0 11.6 19.5 14.4" stroke-width="0.9" />
         <path d="M12.0 16.8 Q16 18.0 20.0 16.8" stroke-width="0.85" />
         <line x1="13.2" y1="20.8" x2="18.8" y2="20.8" stroke-width="1.0" />`,
        `<g>
          <path d="M12.4 14.6 C13.8 11.2 18.2 11.2 19.6 14.6 L16 13.4 Z" fill="#FFFFFF" />
          <text x="16" y="21.6" font-size="2.0" font-weight="900" letter-spacing="0.05" text-anchor="middle" fill="#FFFFFF">IOWA</text>
        </g>`
      );
    },
  },

  // 17. Kansas (US-KS)
  {
    id: 'flag-us-ks',
    char: buildSubdivisionTagChar('usks'),
    name: 'Flag: Kansas',
    unicodeHex: buildSubdivisionUnicodeHex('usks'),
    category: 'extras-unicode',
    tags: ['flag', 'kansas', 'us-ks', 'usa', 'united states', 'state', 'sunflower', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const ksGold = opts.style === 'duotone' ? c.secondary : '#FACC15';
      return makeSealFlag(
        opts,
        'wimoji-flag-us-ks-clip',
        '#002868',
        `<g>
          <polygon points="${starNPoints(16, 9.2, 10, 1.9, 1.15)}" fill="#FACC15" />
          <circle cx="16" cy="9.2" r="0.8" fill="#78350F" />
          <circle cx="16" cy="15.2" r="3.9" fill="#E0F2FE" stroke="#FACC15" stroke-width="0.85" />
          <path d="M12.7 16.2 H19.3 A3.7 3.7 0 0 1 12.7 16.2 Z" fill="#15803D" />
          <path d="M13.1 14.5 Q16 13.0 18.9 14.5" stroke="#F97316" stroke-width="0.85" fill="none" />
          <text x="16" y="23.1" font-size="2.05" font-weight="900" letter-spacing="0.06" text-anchor="middle" fill="${ksGold}">KANSAS</text>
        </g>`,
        `<circle cx="16" cy="9.2" r="1.4" stroke-width="0.85" />
         <circle cx="16" cy="15.2" r="3.8" stroke-width="0.95" />
         <line x1="11.4" y1="22.4" x2="20.6" y2="22.4" stroke-width="1.0" />`,
        `<circle cx="16" cy="9.2" r="1.6" fill="#FFFFFF" />
         <circle cx="16" cy="15.2" r="3.9" fill="#FFFFFF" />
         <text x="16" y="23.1" font-size="2.05" font-weight="900" letter-spacing="0.06" text-anchor="middle" fill="#FFFFFF">KANSAS</text>`
      );
    },
  },

  // 18. Kentucky (US-KY)
  {
    id: 'flag-us-ky',
    char: buildSubdivisionTagChar('usky'),
    name: 'Flag: Kentucky',
    unicodeHex: buildSubdivisionUnicodeHex('usky'),
    category: 'extras-unicode',
    tags: ['flag', 'kentucky', 'us-ky', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const kyGold = opts.style === 'duotone' ? c.secondary : '#FACC15';
      return makeSealFlag(
        opts,
        'wimoji-flag-us-ky-clip',
        '#002868',
        `<g>
          <text x="16" y="10.0" font-size="1.0" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="${kyGold}">KENTUCKY</text>
          <circle cx="16" cy="16.2" r="4.6" fill="#1E3A8A" stroke="#FACC15" stroke-width="1.0" />
          <circle cx="16" cy="16.2" r="3.2" fill="#FFFFFF" />
          <circle cx="14.9" cy="15.6" r="1.0" fill="#1E293B" />
          <circle cx="17.1" cy="15.6" r="1.0" fill="#78350F" />
          <path d="M11.6 21.0 Q16 23.0 20.4 21.0" stroke="#FACC15" stroke-width="1.1" stroke-linecap="round" fill="none" />
        </g>`,
        `<circle cx="16" cy="16.2" r="4.5" stroke-width="1.0" />
         <circle cx="16" cy="16.2" r="2.4" stroke-width="0.8" />`,
        `<text x="16" y="10.0" font-size="1.0" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">KENTUCKY</text>
         <circle cx="16" cy="16.2" r="4.5" fill="#FFFFFF" />
         <circle cx="16" cy="16.2" r="2.5" fill="${c.primary}" />`
      );
    },
  },

  // 19. Louisiana (US-LA)
  {
    id: 'flag-us-la',
    char: buildSubdivisionTagChar('usla'),
    name: 'Flag: Louisiana',
    unicodeHex: buildSubdivisionUnicodeHex('usla'),
    category: 'extras-unicode',
    tags: ['flag', 'louisiana', 'us-la', 'usa', 'united states', 'state', 'pelican', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#005EB8', fillSecondary: '#FACC15', stroke: '#1E293B' });
      return makeSealFlag(
        opts,
        'wimoji-flag-us-la-clip',
        '#005EB8',
        `<g>
          <ellipse cx="16" cy="17.0" rx="4.0" ry="1.6" fill="#D97706" />
          <ellipse cx="16.2" cy="14.2" rx="2.9" ry="2.1" fill="#FFFFFF" />
          <path d="M13.6 13.0 C12.4 10.6 14.8 9.6 15.8 11.4" stroke="#FFFFFF" stroke-width="1.2" fill="none" stroke-linecap="round" />
          <circle cx="14.8" cy="14.5" r="0.6" fill="#EF4444" />
          <rect x="8.8" y="20.4" width="14.4" height="2.0" rx="0.6" fill="#FFFFFF" />
          <text x="16" y="21.7" font-size="0.68" font-weight="900" letter-spacing="0.01" text-anchor="middle" fill="#002868">UNION JUSTICE CONFIDENCE</text>
        </g>`,
        `<ellipse cx="16" cy="15.0" rx="3.7" ry="2.6" stroke-width="0.95" />
         <path d="M10.8 21.4 Q16 22.8 21.2 21.4" stroke-width="0.9" />`,
        `<ellipse cx="16" cy="14.8" rx="3.5" ry="2.5" fill="#FFFFFF" />
         <rect x="8.8" y="20.4" width="14.4" height="2.0" rx="0.6" fill="#FFFFFF" />
         <text x="16" y="21.7" font-size="0.68" font-weight="900" letter-spacing="0.01" text-anchor="middle" fill="${c.primary}">UNION JUSTICE CONFIDENCE</text>`
      );
    },
  },

  // 20. Maine (US-ME)
  {
    id: 'flag-us-me',
    char: buildSubdivisionTagChar('usme'),
    name: 'Flag: Maine',
    unicodeHex: buildSubdivisionUnicodeHex('usme'),
    category: 'extras-unicode',
    tags: ['flag', 'maine', 'us-me', 'usa', 'united states', 'state', 'pine', 'moose', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const shield = 'M12.6 12.2 H19.4 V16.4 C19.4 18.6 16 20.2 16 20.2 C16 20.2 12.6 18.6 12.6 16.4 Z';
      return makeSealFlag(
        opts,
        'wimoji-flag-us-me-clip',
        '#002868',
        `<g>
          <polygon points="${star5Points(16, 8.6, 1.15, 0.46)}" fill="#FACC15" />
          <text x="16" y="10.9" font-size="0.88" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">DIRIGO</text>
          <path d="${shield}" fill="#E0F2FE" stroke="#FACC15" stroke-width="0.8" />
          <polygon points="16,12.8 13.8,17.2 18.2,17.2" fill="#15803D" />
          <ellipse cx="16" cy="18.0" rx="1.5" ry="0.85" fill="#78350F" />
          <rect x="11.2" y="21.1" width="9.6" height="2.0" rx="0.6" fill="#BF0A30" />
          <text x="16" y="22.45" font-size="1.05" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">MAINE</text>
        </g>`,
        `<path d="${shield}" stroke-width="0.95" />
         <polygon points="16,13.0 14.0,17.0 18.0,17.0" stroke-width="0.8" />`,
        `<text x="16" y="10.9" font-size="0.88" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">DIRIGO</text>
         <path d="${shield}" fill="#FFFFFF" />
         <polygon points="16,13.0 14.0,17.2 18.0,17.2" fill="${c.primary}" />
         <rect x="11.2" y="21.1" width="9.6" height="2.0" rx="0.6" fill="#FFFFFF" />
         <text x="16" y="22.45" font-size="1.05" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="${c.primary}">MAINE</text>`
      );
    },
  },

  // 21. Maryland (US-MD)
  {
    id: 'flag-us-md',
    char: buildSubdivisionTagChar('usmd'),
    name: 'Flag: Maryland',
    unicodeHex: buildSubdivisionUnicodeHex('usmd'),
    category: 'extras-unicode',
    tags: ['flag', 'maryland', 'us-md', 'usa', 'united states', 'state', 'calvert', 'crossland', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EAAA00', fillSecondary: '#9D2235', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const calvert = (qx: number, qy: number, goldCol: string, blkCol: string) => `
        <rect x="${qx}" y="${qy}" width="14" height="10" fill="${goldCol}" />
        <rect x="${qx + 2.3}" y="${qy}" width="2.3" height="10" fill="${blkCol}" />
        <rect x="${qx + 7.0}" y="${qy}" width="2.3" height="10" fill="${blkCol}" />
        <rect x="${qx + 11.7}" y="${qy}" width="2.3" height="10" fill="${blkCol}" />
        <polygon points="${qx},${qy + 2.5} ${qx + 14},${qy + 7.5} ${qx + 14},${qy + 10} ${qx},${qy + 5.0}" fill="${blkCol}" />
        <polygon points="${qx + 2.3},${qy + 3.3} ${qx + 4.6},${qy + 4.1} ${qx + 4.6},${qy + 6.6} ${qx + 2.3},${qy + 5.8}" fill="${goldCol}" />
        <polygon points="${qx + 7.0},${qy + 5.0} ${qx + 9.3},${qy + 5.8} ${qx + 9.3},${qy + 8.3} ${qx + 7.0},${qy + 7.5}" fill="${goldCol}" />`;

      const crossland = (qx: number, qy: number, redCol: string) => `
        <rect x="${qx}" y="${qy}" width="7" height="5" fill="#FFFFFF" />
        <rect x="${qx + 7}" y="${qy}" width="7" height="5" fill="${redCol}" />
        <rect x="${qx}" y="${qy + 5}" width="7" height="5" fill="${redCol}" />
        <rect x="${qx + 7}" y="${qy + 5}" width="7" height="5" fill="#FFFFFF" />
        <path d="M${qx + 7} ${qy + 1.4} V${qy + 5}" stroke="${redCol}" stroke-width="1.5" />
        <path d="M${qx + 2.8} ${qy + 5} H${qx + 7}" stroke="${redCol}" stroke-width="1.5" />
        <path d="M${qx + 7} ${qy + 5} V${qy + 8.6}" stroke="#FFFFFF" stroke-width="1.5" />
        <path d="M${qx + 7} ${qy + 5} H${qx + 11.2}" stroke="#FFFFFF" stroke-width="1.5" />`;

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="16" y1="6" x2="16" y2="26" stroke-width="${Math.max(1.0, sw * 0.5)}" />
          <line x1="2" y1="16" x2="30" y2="16" stroke-width="${Math.max(1.0, sw * 0.5)}" />
          <line x1="2" y1="8.5" x2="16" y2="13.5" stroke-width="${Math.max(0.85, sw * 0.4)}" />
          <line x1="16" y1="18.5" x2="30" y2="23.5" stroke-width="${Math.max(0.85, sw * 0.4)}" />
          <path d="M23 7.5 V14.5 M18 11 H28" stroke-width="${Math.max(0.85, sw * 0.4)}" />
          <path d="M9 17.5 V24.5 M4 21 H14" stroke-width="${Math.max(0.85, sw * 0.4)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-md-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-md-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="16" y="6" width="7" height="5" fill="#FFFFFF" />
          <rect x="23" y="11" width="7" height="5" fill="#FFFFFF" />
          <rect x="2" y="16" width="7" height="5" fill="#FFFFFF" />
          <rect x="9" y="21" width="7" height="5" fill="#FFFFFF" />
          <line x1="4.5" y1="6" x2="4.5" y2="16" stroke="#FFFFFF" stroke-width="1.4" />
          <line x1="10.5" y1="6" x2="10.5" y2="16" stroke="#FFFFFF" stroke-width="1.4" />
          <line x1="18.5" y1="16" x2="18.5" y2="26" stroke="#FFFFFF" stroke-width="1.4" />
          <line x1="24.5" y1="16" x2="24.5" y2="26" stroke="#FFFFFF" stroke-width="1.4" />
        </g>`;
      }

      const gold = d ? c.primary : '#EAAA00';
      const blk = d ? '#1E293B' : '#111827';
      const red = d ? c.secondary : '#9D2235';
      return `${badge}<defs><clipPath id="wimoji-flag-us-md-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-md-clip)">
        ${calvert(2, 6, gold, blk)}
        ${crossland(16, 6, red)}
        ${crossland(2, 16, red)}
        ${calvert(16, 16, gold, blk)}
      </g>
      ${flagFrameBorder(d ? c.stroke : '#64748B', 0.45)}`;
    },
  },

  // 22. Massachusetts (US-MA)
  {
    id: 'flag-us-ma',
    char: buildSubdivisionTagChar('usma'),
    name: 'Flag: Massachusetts',
    unicodeHex: buildSubdivisionUnicodeHex('usma'),
    category: 'extras-unicode',
    tags: ['flag', 'massachusetts', 'us-ma', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const shield = 'M12.6 11.4 H19.4 V16.2 C19.4 18.8 16 20.6 16 20.6 C16 20.6 12.6 18.8 12.6 16.2 Z';
      return makeSealFlag(
        opts,
        'wimoji-flag-us-ma-clip',
        '#FFFFFF',
        `<g>
          <path d="M13.5 9.8 H18.5" stroke="#002868" stroke-width="1.0" stroke-linecap="round" />
          <path d="${shield}" fill="#002868" stroke="#FACC15" stroke-width="0.7" />
          <circle cx="14.2" cy="13.2" r="0.7" fill="#FFFFFF" />
          <line x1="16" y1="13.2" x2="16" y2="18.6" stroke="#FACC15" stroke-width="1.3" stroke-linecap="round" />
          <path d="M11.6 21.8 Q16 23.2 20.4 21.8" stroke="#002868" stroke-width="1.3" stroke-linecap="round" fill="none" />
        </g>`,
        `<path d="${shield}" stroke-width="0.95" />
         <path d="M11.8 21.8 Q16 23.0 20.2 21.8" stroke-width="0.85" />`,
        `<path d="${shield}" fill="${c.primary}" />
         <path d="M11.8 21.8 Q16 23.0 20.2 21.8" stroke="${c.primary}" stroke-width="1.4" stroke-linecap="round" fill="none" />`,
        { lightField: true }
      );
    },
  },

  // 23. Michigan (US-MI)
  {
    id: 'flag-us-mi',
    char: buildSubdivisionTagChar('usmi'),
    name: 'Flag: Michigan',
    unicodeHex: buildSubdivisionUnicodeHex('usmi'),
    category: 'extras-unicode',
    tags: ['flag', 'michigan', 'us-mi', 'usa', 'united states', 'state', 'elk', 'moose', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const shield = 'M13.2 12.2 H18.8 V16.4 C18.8 18.8 16 20.4 16 20.4 C16 20.4 13.2 18.8 13.2 16.4 Z';
      return makeSealFlag(
        opts,
        'wimoji-flag-us-mi-clip',
        '#002868',
        `<g>
          <path d="M11.0 19.2 L12.4 13.8 M21.0 19.2 L19.6 13.8" stroke="#92400E" stroke-width="1.4" stroke-linecap="round" />
          <path d="${shield}" fill="#38BDF8" stroke="#FFFFFF" stroke-width="0.7" />
          <rect x="13.5" y="12.4" width="5.0" height="2.0" fill="#B91C1C" />
          <circle cx="16" cy="17.2" r="1.2" fill="#FACC15" />
          <path d="M11.6 22.0 Q16 23.2 20.4 22.0" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" fill="none" />
        </g>`,
        `<path d="${shield}" stroke-width="0.95" />
         <line x1="11.2" y1="19.0" x2="12.4" y2="14.0" stroke-width="0.85" />
         <line x1="20.8" y1="19.0" x2="19.6" y2="14.0" stroke-width="0.85" />`,
        `<path d="${shield}" fill="#FFFFFF" />
         <line x1="11.2" y1="19.0" x2="12.4" y2="14.0" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" />
         <line x1="20.8" y1="19.0" x2="19.6" y2="14.0" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" />`
      );
    },
  },

  // 24. Minnesota (US-MN)
  {
    id: 'flag-us-mn',
    char: buildSubdivisionTagChar('usmn'),
    name: 'Flag: Minnesota',
    unicodeHex: buildSubdivisionUnicodeHex('usmn'),
    category: 'extras-unicode',
    tags: ['flag', 'minnesota', 'us-mn', 'usa', 'united states', 'state', 'north star', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002D5D', fillSecondary: '#52C4E8', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const kShape = 'M2 6 H14.5 L10.2 16 L14.5 26 H2 Z';
      const northStar = starNPoints(6.8, 16.0, 8, 3.0, 1.15);

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <path d="M14.5 6 L10.2 16 L14.5 26" stroke-width="${Math.max(1.0, sw * 0.55)}" />
          <polygon points="${northStar}" stroke-width="${Math.max(0.85, sw * 0.42)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-mn-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-mn-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <path d="M14.5 6 L30 6 L30 26 L14.5 26 L10.2 16 Z" fill="#FFFFFF" opacity="0.28" />
          <polygon points="${northStar}" fill="#FFFFFF" />
        </g>`;
      }
      const navy = d ? c.primary : '#002D5D';
      const sky = d ? c.secondary : '#52C4E8';
      return `${badge}<defs><clipPath id="wimoji-flag-us-mn-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-mn-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${sky}" />
        <path d="${kShape}" fill="${navy}" />
        <polygon points="${northStar}" fill="#FFFFFF" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#0284C7', 0.45)}`;
    },
  },

  // 25. Mississippi (US-MS)
  {
    id: 'flag-us-ms',
    char: buildSubdivisionTagChar('usms'),
    name: 'Flag: Mississippi',
    unicodeHex: buildSubdivisionUnicodeHex('usms'),
    category: 'extras-unicode',
    tags: ['flag', 'mississippi', 'us-ms', 'usa', 'united states', 'state', 'magnolia', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#BF0A30', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const blossom = 'M16 12.1 C17.4 13.0 18.6 14.1 17.5 15.6 C19.0 16.2 17.8 17.6 16 16.9 C14.2 17.6 13.0 16.2 14.5 15.6 C13.4 14.1 14.6 13.0 16 12.1 Z';
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="7.5" y1="6" x2="7.5" y2="26" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <line x1="24.5" y1="6" x2="24.5" y2="26" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <circle cx="16" cy="16" r="4.8" stroke-width="${Math.max(0.8, sw * 0.4)}" stroke-dasharray="1.2 1.2" />
          <path d="${blossom}" stroke-width="${Math.max(0.85, sw * 0.42)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-ms-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-ms-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <line x1="7.5" y1="6" x2="7.5" y2="26" stroke="#FFFFFF" stroke-width="1.2" />
          <line x1="24.5" y1="6" x2="24.5" y2="26" stroke="#FFFFFF" stroke-width="1.2" />
          <path d="${blossom}" fill="#FFFFFF" />
          <polygon points="${star5Points(16, 10.4, 1.0, 0.42)}" fill="#FFFFFF" />
          <text x="16" y="19.35" font-size="0.82" font-weight="900" letter-spacing="0.01" text-anchor="middle" fill="#FFFFFF">IN GOD WE TRUST</text>
        </g>`;
      }
      const navy = d ? c.primary : '#002868';
      const red = d ? c.secondary : '#BF0A30';
      const gold = d ? '#FFFFFF' : '#FACC15';
      return `${badge}<defs><clipPath id="wimoji-flag-us-ms-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-ms-clip)">
        <rect x="2" y="6" width="5.2" height="20" fill="${red}" />
        <rect x="7.2" y="6" width="0.9" height="20" fill="${gold}" />
        <rect x="8.1" y="6" width="15.8" height="20" fill="${navy}" />
        <rect x="23.9" y="6" width="0.9" height="20" fill="${gold}" />
        <rect x="24.8" y="6" width="5.2" height="20" fill="${red}" />
        <circle cx="16" cy="16.0" r="5.3" fill="none" stroke="#FFFFFF" stroke-width="0.68" stroke-dasharray="1.0 1.45" />
        <polygon points="${star5Points(16, 10.4, 1.1, 0.46)}" fill="${gold}" />
        <path d="${blossom}" fill="#FFFFFF" />
        <circle cx="16" cy="14.9" r="0.85" fill="${gold}" />
        <text x="16" y="19.35" font-size="0.82" font-weight="900" letter-spacing="0.01" text-anchor="middle" fill="${gold}">IN GOD WE TRUST</text>
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },

  // 26. Missouri (US-MO)
  {
    id: 'flag-us-mo',
    char: buildSubdivisionTagChar('usmo'),
    name: 'Flag: Missouri',
    unicodeHex: buildSubdivisionUnicodeHex('usmo'),
    category: 'extras-unicode',
    tags: ['flag', 'missouri', 'us-mo', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#BF0A30', fillSecondary: '#002868', stroke: '#1E293B' });
      const moCrescent = crescentPath(16.75, 14.9, 0.72, 0.58, 0.22, -30);
      return renderHorizontalTriband(
        opts,
        'wimoji-flag-us-mo-clip',
        '#BF0A30',
        '#FFFFFF',
        '#002868',
        `<g>
          <circle cx="16" cy="16" r="4.8" fill="#002868" stroke="#FFFFFF" stroke-width="0.85" />
          <circle cx="16" cy="16" r="4.1" fill="none" stroke="#FFFFFF" stroke-width="0.55" stroke-dasharray="0.5 0.9" />
          <circle cx="16" cy="16" r="3.4" fill="#FFFFFF" />
          <path d="M14.1 13.6 H17.9 V16.4 Q16 18.4 14.1 16.4 Z" fill="#BF0A30" stroke="#002868" stroke-width="0.45" />
          <rect x="16.0" y="13.7" width="1.8" height="2.6" fill="#002868" />
          <path d="${moCrescent}" fill="#FFFFFF" />
          <rect x="12.6" y="18.7" width="6.8" height="1.35" rx="0.4" fill="#002868" stroke="#FACC15" stroke-width="0.35" />
          <text x="16" y="19.68" font-size="0.82" font-weight="900" letter-spacing="0.03" text-anchor="middle" fill="#FFFFFF">MISSOURI</text>
        </g>`,
        `<circle cx="16" cy="16" r="4.2" fill="#FFFFFF" stroke="${c.stroke}" stroke-width="0.95" />
         <path d="${moCrescent}" stroke-width="0.6" />
         <circle cx="16" cy="16" r="2.1" stroke-width="0.8" />`,
        `<g>
          <circle cx="16" cy="16" r="4.5" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.9" />
          <path d="M14.1 13.6 H17.9 V16.4 Q16 18.4 14.1 16.4 Z" fill="${c.primary}" />
          <path d="${moCrescent}" fill="#FFFFFF" />
          <text x="16" y="19.8" font-size="0.8" font-weight="900" text-anchor="middle" fill="${c.primary}">MISSOURI</text>
        </g>`
      );
    },
  },

  // 27. Montana (US-MT)
  {
    id: 'flag-us-mt',
    char: buildSubdivisionTagChar('usmt'),
    name: 'Flag: Montana',
    unicodeHex: buildSubdivisionUnicodeHex('usmt'),
    category: 'extras-unicode',
    tags: ['flag', 'montana', 'us-mt', 'usa', 'united states', 'state', 'mountains', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      return makeSealFlag(
        opts,
        'wimoji-flag-us-mt-clip',
        '#002868',
        `<g>
          <text x="16" y="10.4" font-size="1.08" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FACC15">MONTANA</text>
          <circle cx="16" cy="16.8" r="4.6" fill="#E0F2FE" stroke="#FACC15" stroke-width="0.9" />
          <polygon points="12.2,18.5 15.2,13.9 18.0,18.5" fill="#78350F" />
          <polygon points="15.0,18.5 17.6,14.7 19.8,18.5" fill="#15803D" />
          <rect x="12.6" y="18.5" width="6.8" height="1.5" fill="#FACC15" />
        </g>`,
        `<circle cx="16" cy="16.6" r="4.4" stroke-width="0.95" />
         <line x1="11.4" y1="9.8" x2="20.6" y2="9.8" stroke-width="1.0" />`,
        `<text x="16" y="10.4" font-size="1.08" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">MONTANA</text>
         <circle cx="16" cy="16.8" r="4.5" fill="#FFFFFF" />
         <polygon points="12.5,18.5 16,13.9 19.5,18.5" fill="${c.primary}" />`
      );
    },
  },

  // 28. Nebraska (US-NE)
  {
    id: 'flag-us-ne',
    char: buildSubdivisionTagChar('usne'),
    name: 'Flag: Nebraska',
    unicodeHex: buildSubdivisionUnicodeHex('usne'),
    category: 'extras-unicode',
    tags: ['flag', 'nebraska', 'us-ne', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      return makeSealFlag(
        opts,
        'wimoji-flag-us-ne-clip',
        '#002868',
        `<g>
          <circle cx="16" cy="15.4" r="4.8" fill="#FACC15" stroke="#B45309" stroke-width="0.6" />
          <circle cx="16" cy="15.4" r="3.6" fill="#E0F2FE" />
          <path d="M12.6 16.7 H19.4 A3.6 3.6 0 0 1 12.6 16.7 Z" fill="#15803D" />
          <rect x="14.1" y="14.6" width="3.8" height="1.9" fill="#78350F" />
          <circle cx="16" cy="13.0" r="0.85" fill="#FACC15" />
          <text x="16" y="22.4" font-size="1.0" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FACC15">NEBRASKA</text>
        </g>`,
        `<circle cx="16" cy="15.4" r="4.6" stroke-width="0.95" />
         <circle cx="16" cy="15.4" r="3.1" stroke-width="0.75" />`,
        `<circle cx="16" cy="15.4" r="4.7" fill="#FFFFFF" />
         <circle cx="16" cy="15.4" r="3.0" fill="${c.primary}" />
         <rect x="14.3" y="14.5" width="3.4" height="1.7" fill="#FFFFFF" />
         <text x="16" y="22.4" font-size="1.0" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">NEBRASKA</text>`
      );
    },
  },

  // 29. Nevada (US-NV)
  {
    id: 'flag-us-nv',
    char: buildSubdivisionTagChar('usnv'),
    name: 'Flag: Nevada',
    unicodeHex: buildSubdivisionUnicodeHex('usnv'),
    category: 'extras-unicode',
    tags: ['flag', 'nevada', 'us-nv', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0033A0', fillSecondary: '#FACC15', stroke: '#1E293B' });
      return makeSealFlag(
        opts,
        'wimoji-flag-us-nv-clip',
        '#0033A0',
        `<g>
          <path d="M5.2 10.6 Q8.6 8.2 12.0 10.6" stroke="#FACC15" stroke-width="1.6" stroke-linecap="round" fill="none" />
          <text x="8.6" y="9.85" font-size="0.68" font-weight="900" text-anchor="middle" fill="#1E293B">BATTLE BORN</text>
          <polygon points="${star5Points(8.6, 12.6, 1.85, 0.76)}" fill="#E2E8F0" />
          <text x="8.6" y="15.55" font-size="0.95" font-weight="900" letter-spacing="0.03" text-anchor="middle" fill="#FACC15">NEVADA</text>
          <path d="M5.4 14.5 C5.8 16.5 7.2 17.2 8.6 17.2 C10.0 17.2 11.4 16.5 11.8 14.5" stroke="#15803D" stroke-width="1.05" stroke-linecap="round" fill="none" />
        </g>`,
        `<polygon points="${star5Points(8.6, 12.6, 1.8, 0.75)}" stroke-width="0.85" />
         <path d="M5.4 10.4 Q8.6 8.6 11.8 10.4" stroke-width="0.8" />
         <path d="M5.8 14.5 Q8.6 17.0 11.4 14.5" stroke-width="0.8" />`,
        `<polygon points="${star5Points(8.6, 12.6, 1.85, 0.76)}" fill="#FFFFFF" />
         <text x="8.6" y="9.8" font-size="0.68" font-weight="900" text-anchor="middle" fill="#FFFFFF">BATTLE BORN</text>
         <text x="8.6" y="15.55" font-size="0.95" font-weight="900" letter-spacing="0.03" text-anchor="middle" fill="#FFFFFF">NEVADA</text>
         <path d="M5.8 14.5 Q8.6 17.0 11.4 14.5" stroke="#FFFFFF" stroke-width="1.0" stroke-linecap="round" fill="none" />`
      );
    },
  },

  // 30. New Hampshire (US-NH)
  {
    id: 'flag-us-nh',
    char: buildSubdivisionTagChar('usnh'),
    name: 'Flag: New Hampshire',
    unicodeHex: buildSubdivisionUnicodeHex('usnh'),
    category: 'extras-unicode',
    tags: ['flag', 'new hampshire', 'us-nh', 'usa', 'united states', 'state', 'ship', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      return makeSealFlag(
        opts,
        'wimoji-flag-us-nh-clip',
        '#002868',
        `<g>
          <circle cx="16" cy="16" r="5.0" fill="none" stroke="#15803D" stroke-width="1.4" />
          <circle cx="16" cy="16" r="4.0" fill="#E0F2FE" stroke="#FACC15" stroke-width="0.7" />
          <path d="M13.2 17.2 H18.8 L18.0 18.6 H14.0 Z" fill="#78350F" />
          <line x1="16" y1="13.4" x2="16" y2="17.2" stroke="#78350F" stroke-width="0.8" />
          <polygon points="16,13.6 18.2,16.2 16,16.2" fill="#FFFFFF" />
        </g>`,
        `<circle cx="16" cy="16" r="4.8" stroke-width="0.95" />
         <path d="M13.6 17.4 H18.4 L17.6 18.6 H14.4 Z" stroke-width="0.8" />`,
        `<circle cx="16" cy="16" r="4.8" fill="#FFFFFF" />
         <path d="M13.4 17.4 H18.6 L17.8 18.8 H14.2 Z" fill="${c.primary}" />
         <polygon points="16,13.4 18.2,16.4 16,16.4" fill="${c.primary}" />`
      );
    },
  },

  // 31. New Jersey (US-NJ)
  {
    id: 'flag-us-nj',
    char: buildSubdivisionTagChar('usnj'),
    name: 'Flag: New Jersey',
    unicodeHex: buildSubdivisionUnicodeHex('usnj'),
    category: 'extras-unicode',
    tags: ['flag', 'new jersey', 'us-nj', 'usa', 'united states', 'state', 'buff', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#E3B963', fillSecondary: '#002868', stroke: '#1E293B' });
      const shield = 'M13.4 11.8 H18.6 V16.4 C18.6 18.6 16 20.2 16 20.2 C16 20.2 13.4 18.6 13.4 16.4 Z';
      return makeSealFlag(
        opts,
        'wimoji-flag-us-nj-clip',
        '#E3B963',
        `<g>
          <line x1="11.5" y1="19.6" x2="12.5" y2="13.2" stroke="#002868" stroke-width="1.3" stroke-linecap="round" />
          <line x1="20.5" y1="19.6" x2="19.5" y2="13.2" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" />
          <path d="${shield}" fill="#002868" stroke="#FFFFFF" stroke-width="0.65" />
          <line x1="14.4" y1="13.8" x2="17.6" y2="13.8" stroke="#FACC15" stroke-width="0.8" />
          <line x1="14.4" y1="15.6" x2="17.6" y2="15.6" stroke="#FACC15" stroke-width="0.8" />
          <line x1="14.8" y1="17.4" x2="17.2" y2="17.4" stroke="#FACC15" stroke-width="0.8" />
          <path d="M11.6 21.8 H20.4" stroke="#002868" stroke-width="1.2" stroke-linecap="round" />
        </g>`,
        `<path d="${shield}" stroke-width="0.95" />
         <path d="M11.6 21.8 H20.4" stroke-width="0.9" />`,
        `<path d="${shield}" fill="#FFFFFF" />
         <rect x="11.6" y="21.2" width="8.8" height="1.3" rx="0.6" fill="#FFFFFF" />`,
        { borderStroke: '#B45309' }
      );
    },
  },

  // 32. New Mexico (US-NM)
  {
    id: 'flag-us-nm',
    char: buildSubdivisionTagChar('usnm'),
    name: 'Flag: New Mexico',
    unicodeHex: buildSubdivisionUnicodeHex('usnm'),
    category: 'extras-unicode',
    tags: ['flag', 'new mexico', 'us-nm', 'usa', 'united states', 'state', 'zia', 'sun', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FFD700', fillSecondary: '#BF0A30', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const ziaLines = `
        <line x1="14.6" y1="9.6" x2="14.6" y2="13.4" />
        <line x1="16.0" y1="8.8" x2="16.0" y2="13.2" />
        <line x1="17.4" y1="9.6" x2="17.4" y2="13.4" />
        <line x1="14.6" y1="18.6" x2="14.6" y2="22.4" />
        <line x1="16.0" y1="18.8" x2="16.0" y2="23.2" />
        <line x1="17.4" y1="18.6" x2="17.4" y2="22.4" />
        <line x1="9.6" y1="14.6" x2="13.4" y2="14.6" />
        <line x1="8.8" y1="16.0" x2="13.2" y2="16.0" />
        <line x1="9.6" y1="17.4" x2="13.4" y2="17.4" />
        <line x1="18.6" y1="14.6" x2="22.4" y2="14.6" />
        <line x1="18.8" y1="16.0" x2="23.2" y2="16.0" />
        <line x1="18.6" y1="17.4" x2="22.4" y2="17.4" />`;

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <circle cx="16" cy="16" r="2.1" stroke-width="${Math.max(0.9, sw * 0.45)}" />
          <g stroke-width="${Math.max(0.75, sw * 0.36)}">${ziaLines}</g>
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <circle cx="16" cy="16" r="2.2" fill="none" stroke="#FFFFFF" stroke-width="1.1" />
          <g stroke="#FFFFFF" stroke-width="0.9" stroke-linecap="round">${ziaLines}</g>
        </g>`;
      }
      const bg = d ? c.primary : '#FFD700';
      const red = d ? c.secondary : '#BF0A30';
      return `${badge}<defs><clipPath id="wimoji-flag-us-nm-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-nm-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${bg}" />
        <circle cx="16" cy="16" r="2.2" fill="none" stroke="${red}" stroke-width="1.15" />
        <g stroke="${red}" stroke-width="0.95" stroke-linecap="round">${ziaLines}</g>
      </g>
      ${flagFrameBorder(d ? c.stroke : '#D97706', 0.45)}`;
    },
  },

  // 33. New York (US-NY)
  {
    id: 'flag-us-ny',
    char: buildSubdivisionTagChar('usny'),
    name: 'Flag: New York',
    unicodeHex: buildSubdivisionUnicodeHex('usny'),
    category: 'extras-unicode',
    tags: ['flag', 'new york', 'us-ny', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002D72', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const shield = 'M13.2 12.2 H18.8 V16.4 C18.8 18.8 16 20.4 16 20.4 C16 20.4 13.2 18.8 13.2 16.4 Z';
      return makeSealFlag(
        opts,
        'wimoji-flag-us-ny-clip',
        '#002D72',
        `<g>
          <line x1="11.2" y1="19.6" x2="12.2" y2="12.8" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" />
          <line x1="20.8" y1="19.6" x2="19.8" y2="12.8" stroke="#FACC15" stroke-width="1.4" stroke-linecap="round" />
          <circle cx="16" cy="10.2" r="1.1" fill="#FACC15" />
          <path d="${shield}" fill="#E0F2FE" stroke="#FACC15" stroke-width="0.7" />
          <rect x="13.4" y="16.4" width="5.2" height="2.4" fill="#0284C7" />
          <circle cx="16" cy="14.2" r="1.1" fill="#FACC15" />
          <rect x="11.2" y="21.0" width="9.6" height="1.6" rx="0.5" fill="#FFFFFF" />
          <text x="16" y="22.1" font-size="0.86" font-weight="900" letter-spacing="0.03" text-anchor="middle" fill="#002D72">EXCELSIOR</text>
        </g>`,
        `<path d="${shield}" stroke-width="0.95" />
         <line x1="11.4" y1="19.2" x2="12.2" y2="13.0" stroke-width="0.8" />
         <line x1="20.6" y1="19.2" x2="19.8" y2="13.0" stroke-width="0.8" />`,
        `<path d="${shield}" fill="#FFFFFF" />
         <circle cx="16" cy="10.2" r="1.1" fill="#FFFFFF" />
         <rect x="11.2" y="21.0" width="9.6" height="1.6" rx="0.5" fill="#FFFFFF" />
         <text x="16" y="22.1" font-size="0.86" font-weight="900" letter-spacing="0.03" text-anchor="middle" fill="${c.primary}">EXCELSIOR</text>`
      );
    },
  },

  // 34. North Carolina (US-NC)
  {
    id: 'flag-us-nc',
    char: buildSubdivisionTagChar('usnc'),
    name: 'Flag: North Carolina',
    unicodeHex: buildSubdivisionUnicodeHex('usnc'),
    category: 'extras-unicode',
    tags: ['flag', 'north carolina', 'us-nc', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#BF0A30', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const star = star5Points(7.0, 16.0, 2.5, 1.0);
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="12" y1="6" x2="12" y2="26" stroke-width="${Math.max(1.0, sw * 0.55)}" />
          <line x1="12" y1="16" x2="30" y2="16" stroke-width="${Math.max(1.0, sw * 0.55)}" />
          <polygon points="${star}" stroke-width="${Math.max(0.85, sw * 0.45)}" />
          <path d="M4.5 9.8 H9.5 M4.5 22.2 H9.5" stroke-width="${Math.max(0.8, sw * 0.4)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-nc-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-nc-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.4" />
          <rect x="2" y="6" width="10" height="20" fill="${c.primary}" />
          <rect x="12" y="6" width="18" height="10" fill="${c.primary}" opacity="0.72" />
          <polygon points="${star}" fill="#FFFFFF" />
          <text x="4.0" y="16.42" font-size="1.1" font-weight="900" text-anchor="middle" fill="#FFFFFF">N</text>
          <text x="10.0" y="16.42" font-size="1.1" font-weight="900" text-anchor="middle" fill="#FFFFFF">C</text>
          <rect x="4.1" y="9.0" width="5.8" height="1.4" rx="0.5" fill="#FFFFFF" />
          <rect x="4.1" y="21.6" width="5.8" height="1.4" rx="0.5" fill="#FFFFFF" />
        </g>`;
      }
      const blue = d ? c.primary : '#002868';
      const red = d ? c.secondary : '#BF0A30';
      const gold = d ? '#FFFFFF' : '#FACC15';
      return `${badge}<defs><clipPath id="wimoji-flag-us-nc-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-nc-clip)">
        <rect x="2" y="6" width="10" height="20" fill="${blue}" />
        <rect x="12" y="6" width="18" height="10" fill="${red}" />
        <rect x="12" y="16" width="18" height="10" fill="#FFFFFF" />
        <polygon points="${star}" fill="#FFFFFF" />
        <text x="4.0" y="16.45" font-size="1.15" font-weight="900" text-anchor="middle" fill="${gold}">N</text>
        <text x="10.0" y="16.45" font-size="1.15" font-weight="900" text-anchor="middle" fill="${gold}">C</text>
        <rect x="4.1" y="9.1" width="5.8" height="1.5" rx="0.5" fill="${gold}" />
        <text x="7.0" y="10.18" font-size="0.86" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="#1E293B">1775</text>
        <rect x="4.1" y="21.4" width="5.8" height="1.5" rx="0.5" fill="${gold}" />
        <text x="7.0" y="22.48" font-size="0.86" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="#1E293B">1776</text>
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },

  // 35. North Dakota (US-ND)
  {
    id: 'flag-us-nd',
    char: buildSubdivisionTagChar('usnd'),
    name: 'Flag: North Dakota',
    unicodeHex: buildSubdivisionUnicodeHex('usnd'),
    category: 'extras-unicode',
    tags: ['flag', 'north dakota', 'us-nd', 'usa', 'united states', 'state', 'eagle', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      return makeSealFlag(
        opts,
        'wimoji-flag-us-nd-clip',
        '#002868',
        `<g>
          <path d="M12.4 12.2 A4.2 4.2 0 0 1 19.6 12.2" stroke="#FACC15" stroke-width="1.0" stroke-dasharray="1.0 1.2" fill="none" />
          <path d="M10.8 14.8 L14.8 14.2 L16 12.6 L17.2 14.2 L21.2 14.8 L18.0 17.4 L16 19.2 L14.0 17.4 Z" fill="#92400E" />
          <rect x="14.5" y="14.8" width="3.0" height="3.2" rx="0.5" fill="#FFFFFF" stroke="#002868" stroke-width="0.45" />
          <rect x="14.6" y="14.8" width="2.8" height="1.1" fill="#002868" />
          <rect x="10.2" y="20.8" width="11.6" height="1.8" rx="0.5" fill="#BF0A30" />
          <text x="16" y="22.02" font-size="0.82" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="#FFFFFF">NORTH DAKOTA</text>
        </g>`,
        `<path d="M11.0 15.0 L16 13.0 L21.0 15.0 L16 19.2 Z" stroke-width="0.95" />
         <path d="M11.8 21.6 Q16 22.8 20.2 21.6" stroke-width="0.9" />`,
        `<path d="M11.0 14.8 L16 12.8 L21.0 14.8 L17.8 18.8 H14.2 Z" fill="#FFFFFF" />
         <rect x="10.2" y="20.8" width="11.6" height="1.8" rx="0.5" fill="#FFFFFF" />
         <text x="16" y="22.02" font-size="0.82" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="${c.primary}">NORTH DAKOTA</text>`
      );
    },
  },

  // 36. Ohio (US-OH) — Iconic Ohio Burgee Swallowtail
  {
    id: 'flag-us-oh',
    char: buildSubdivisionTagChar('usoh'),
    name: 'Flag: Ohio',
    unicodeHex: buildSubdivisionUnicodeHex('usoh'),
    category: 'extras-unicode',
    tags: ['flag', 'ohio', 'us-oh', 'usa', 'united states', 'state', 'burgee', 'swallowtail', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#C8102E', fillSecondary: '#002868', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const burgeePath = 'M3 6.2 L29 9.8 L22.8 16 L29 22.2 L3 25.8 Z';
      const triPath = 'M3 6.2 L16.5 16 L3 25.8 Z';

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${burgeePath}" />
          <path d="M3 6.2 L16.5 16 L3 25.8" stroke-width="${Math.max(1.0, sw * 0.5)}" />
          <circle cx="8.2" cy="16" r="2.2" stroke-width="${Math.max(0.85, sw * 0.45)}" />
          <line x1="11.2" y1="12.2" x2="25.5" y2="12.2" stroke-width="${Math.max(0.75, sw * 0.38)}" />
          <line x1="16.5" y1="16.0" x2="22.8" y2="16.0" stroke-width="${Math.max(0.75, sw * 0.38)}" />
          <line x1="11.2" y1="19.8" x2="25.5" y2="19.8" stroke-width="${Math.max(0.75, sw * 0.38)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-oh-sil"><path d="${burgeePath}" /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-oh-sil)">
          <path d="${burgeePath}" fill="${c.primary}" />
          <rect x="3" y="10.2" width="26" height="3.8" fill="#FFFFFF" opacity="0.28" />
          <rect x="3" y="18.0" width="26" height="3.8" fill="#FFFFFF" opacity="0.28" />
          <path d="${triPath}" fill="${c.primary}" />
          <circle cx="8.2" cy="16" r="2.4" fill="#FFFFFF" />
          <circle cx="8.2" cy="16" r="1.2" fill="${c.primary}" />
        </g>`;
      }
      const red = d ? c.primary : '#C8102E';
      const blue = d ? c.secondary : '#002868';
      return `${badge}<defs><clipPath id="wimoji-flag-us-oh-clip"><path d="${burgeePath}" /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-oh-clip)">
        <rect x="2" y="6" width="28" height="4.2" fill="${red}" />
        <rect x="2" y="10.2" width="28" height="3.8" fill="#FFFFFF" />
        <rect x="2" y="14.0" width="28" height="4.0" fill="${red}" />
        <rect x="2" y="18.0" width="28" height="3.8" fill="#FFFFFF" />
        <rect x="2" y="21.8" width="28" height="4.2" fill="${red}" />
        <path d="${triPath}" fill="${blue}" />
        <circle cx="8.2" cy="16" r="2.5" fill="#FFFFFF" />
        <circle cx="8.2" cy="16" r="1.45" fill="${red}" />
        <circle cx="5.4" cy="12.2" r="0.45" fill="#FFFFFF" />
        <circle cx="11.2" cy="13.8" r="0.45" fill="#FFFFFF" />
        <circle cx="5.4" cy="19.8" r="0.45" fill="#FFFFFF" />
        <circle cx="11.2" cy="18.2" r="0.45" fill="#FFFFFF" />
      </g>
      <path d="${burgeePath}" fill="none" stroke="${d ? c.stroke : '#94A3B8'}" stroke-width="0.6" opacity="0.55" />`;
    },
  },

  // 37. Oklahoma (US-OK)
  {
    id: 'flag-us-ok',
    char: buildSubdivisionTagChar('usok'),
    name: 'Flag: Oklahoma',
    unicodeHex: buildSubdivisionUnicodeHex('usok'),
    category: 'extras-unicode',
    tags: ['flag', 'oklahoma', 'us-ok', 'usa', 'united states', 'state', 'shield', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0072CE', fillSecondary: '#E7D1A7', stroke: '#1E293B' });
      return makeSealFlag(
        opts,
        'wimoji-flag-us-ok-clip',
        '#0072CE',
        `<g>
          <circle cx="16" cy="14.8" r="4.5" fill="#E7D1A7" stroke="#92400E" stroke-width="0.65" />
          <line x1="12.4" y1="17.8" x2="19.6" y2="11.8" stroke="#B91C1C" stroke-width="1.2" stroke-linecap="round" />
          <line x1="12.4" y1="11.8" x2="19.6" y2="17.8" stroke="#15803D" stroke-width="1.1" stroke-linecap="round" />
          <text x="16" y="21.6" font-size="1.05" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">OKLAHOMA</text>
        </g>`,
        `<circle cx="16" cy="14.8" r="4.4" stroke-width="0.95" />
         <line x1="12.5" y1="17.6" x2="19.5" y2="12.0" stroke-width="0.85" />`,
        `<circle cx="16" cy="14.8" r="4.5" fill="#FFFFFF" />
         <line x1="12.6" y1="17.4" x2="19.4" y2="12.2" stroke="${c.primary}" stroke-width="1.2" stroke-linecap="round" />
         <text x="16" y="21.6" font-size="1.05" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">OKLAHOMA</text>`
      );
    },
  },

  // 38. Oregon (US-OR)
  {
    id: 'flag-us-or',
    char: buildSubdivisionTagChar('usor'),
    name: 'Flag: Oregon',
    unicodeHex: buildSubdivisionUnicodeHex('usor'),
    category: 'extras-unicode',
    tags: ['flag', 'oregon', 'us-or', 'usa', 'united states', 'state', 'beaver', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const shield = 'M12.6 11.4 H19.4 V16.2 C19.4 18.8 16 20.6 16 20.6 C16 20.6 12.6 18.8 12.6 16.2 Z';
      return makeSealFlag(
        opts,
        'wimoji-flag-us-or-clip',
        '#002868',
        `<g>
          <circle cx="16" cy="16" r="5.6" fill="none" stroke="#FACC15" stroke-width="0.7" stroke-dasharray="1.0 1.2" />
          <path d="${shield}" fill="#E0F2FE" stroke="#FACC15" stroke-width="0.85" />
          <polygon points="12.8,16.4 15.4,13.0 19.2,16.4" fill="#15803D" />
          <rect x="12.8" y="16.4" width="6.4" height="2.2" fill="#0284C7" />
        </g>`,
        `<path d="${shield}" stroke-width="0.95" />
         <circle cx="16" cy="16" r="5.4" stroke-width="0.7" stroke-dasharray="1.0 1.4" />`,
        `<path d="${shield}" fill="#FFFFFF" />
         <polygon points="13.2,17.0 16,13.2 18.8,17.0" fill="${c.primary}" />`
      );
    },
  },

  // 39. Pennsylvania (US-PA)
  {
    id: 'flag-us-pa',
    char: buildSubdivisionTagChar('uspa'),
    name: 'Flag: Pennsylvania',
    unicodeHex: buildSubdivisionUnicodeHex('uspa'),
    category: 'extras-unicode',
    tags: ['flag', 'pennsylvania', 'us-pa', 'usa', 'united states', 'state', 'keystone', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const shield = 'M13.2 12.4 H18.8 V16.4 C18.8 18.8 16 20.4 16 20.4 C16 20.4 13.2 18.8 13.2 16.4 Z';
      return makeSealFlag(
        opts,
        'wimoji-flag-us-pa-clip',
        '#002868',
        `<g>
          <path d="M10.8 19.2 C10.4 15.8 11.4 13.6 12.8 13.0" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none" />
          <path d="M21.2 19.2 C21.6 15.8 20.6 13.6 19.2 13.0" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none" />
          <path d="${shield}" fill="#FFFFFF" stroke="#FACC15" stroke-width="0.7" />
          <rect x="13.4" y="12.6" width="5.2" height="2.4" fill="#0284C7" />
          <rect x="13.4" y="15.0" width="5.2" height="2.2" fill="#FACC15" />
          <circle cx="16" cy="10.4" r="1.2" fill="#92400E" />
          <rect x="10.8" y="21.1" width="10.4" height="1.7" rx="0.5" fill="#BF0A30" />
          <text x="16" y="22.25" font-size="0.78" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="#FFFFFF">VIRTUE LIBERTY</text>
        </g>`,
        `<path d="${shield}" stroke-width="0.95" />
         <circle cx="16" cy="10.4" r="1.1" stroke-width="0.8" />
         <path d="M11.6 22.0 H20.4" stroke-width="0.9" />`,
        `<path d="${shield}" fill="#FFFFFF" />
         <circle cx="16" cy="10.4" r="1.2" fill="#FFFFFF" />
         <rect x="10.8" y="21.1" width="10.4" height="1.7" rx="0.5" fill="#FFFFFF" />
         <text x="16" y="22.25" font-size="0.78" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="${c.primary}">VIRTUE LIBERTY</text>`
      );
    },
  },

  // 40. Rhode Island (US-RI)
  {
    id: 'flag-us-ri',
    char: buildSubdivisionTagChar('usri'),
    name: 'Flag: Rhode Island',
    unicodeHex: buildSubdivisionUnicodeHex('usri'),
    category: 'extras-unicode',
    tags: ['flag', 'rhode island', 'us-ri', 'usa', 'united states', 'state', 'anchor', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FACC15', fillSecondary: '#002868', stroke: '#1E293B' });
      const anchor = 'M16 11.2 V19.2 M13.4 13.4 H18.6 M12.2 16.9 A4.0 3.2 0 0 0 19.8 16.9';
      const ringStars: string[] = [];
      for (let i = 0; i < 13; i++) {
        const a = (i * 2 * Math.PI) / 13;
        ringStars.push(
          `<circle cx="${(16 + 6.4 * Math.cos(a)).toFixed(2)}" cy="${(16 + 6.4 * Math.sin(a)).toFixed(2)}" r="0.52" fill="${opts.style === 'duotone' ? c.primary : '#FACC15'}" />`
        );
      }
      return makeSealFlag(
        opts,
        'wimoji-flag-us-ri-clip',
        '#FFFFFF',
        `<g>
          ${ringStars.join('')}
          <path d="${anchor}" stroke="${opts.style === 'duotone' ? c.primary : '#F59E0B'}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          <rect x="12.6" y="20.8" width="6.8" height="1.9" rx="0.6" fill="#002868" />
          <text x="16" y="22.15" font-size="1.1" font-weight="900" letter-spacing="0.05" text-anchor="middle" fill="#FACC15">HOPE</text>
        </g>`,
        `<path d="${anchor}" stroke-width="1.05" />
         <rect x="12.6" y="20.8" width="6.8" height="1.8" rx="0.6" stroke-width="0.75" />
         <circle cx="16" cy="16" r="6.3" stroke-width="0.75" stroke-dasharray="1.0 1.8" />`,
        `<path d="${anchor}" stroke="${c.primary}" stroke-width="1.4" stroke-linecap="round" fill="none" />
         <rect x="12.6" y="20.8" width="6.8" height="1.9" rx="0.6" fill="${c.primary}" />
         <text x="16" y="22.15" font-size="1.1" font-weight="900" letter-spacing="0.05" text-anchor="middle" fill="#FFFFFF">HOPE</text>
         <circle cx="16" cy="16" r="6.3" fill="none" stroke="${c.primary}" stroke-width="0.95" stroke-dasharray="1.0 1.8" />`,
        { lightField: true }
      );
    },
  },

  // 41. South Carolina (US-SC)
  {
    id: 'flag-us-sc',
    char: buildSubdivisionTagChar('ussc'),
    name: 'Flag: South Carolina',
    unicodeHex: buildSubdivisionUnicodeHex('ussc'),
    category: 'extras-unicode',
    tags: ['flag', 'south carolina', 'us-sc', 'usa', 'united states', 'state', 'palmetto', 'crescent', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#003366', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const crescent = crescentPath(8.1, 10.3, 2.45, 1.98, 0.72, -30);
      const palm = `
        <path d="M16 14.0 V23.4" stroke-width="1.5" stroke-linecap="round" fill="none" />
        <path d="M16 14.0 C14.0 12.0 11.8 12.6 11.2 14.0 M16 14.0 C14.4 13.8 12.6 14.6 12.0 15.8 M16 14.0 C18.0 12.0 20.2 12.6 20.8 14.0 M16 14.0 C17.6 13.8 19.4 14.6 20.0 15.8 M16 14.0 C15.2 11.4 16.8 11.4 16 14.0" stroke-width="1.15" stroke-linecap="round" fill="none" />`;

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <path d="${crescent}" stroke-width="${Math.max(0.85, sw * 0.45)}" />
          <g stroke="${c.stroke}">${palm}</g>
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <path d="${crescent}" fill="#FFFFFF" />
          <g stroke="#FFFFFF">${palm}</g>
        </g>`;
      }
      const navy = d ? c.primary : '#003366';
      return `${badge}<defs><clipPath id="wimoji-flag-us-sc-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-sc-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${navy}" />
        <path d="${crescent}" fill="#FFFFFF" />
        <g stroke="#FFFFFF">${palm}</g>
      </g>
      ${flagFrameBorder(d ? c.stroke : '#1E3A8A', 0.45)}`;
    },
  },

  // 42. South Dakota (US-SD)
  {
    id: 'flag-us-sd',
    char: buildSubdivisionTagChar('ussd'),
    name: 'Flag: South Dakota',
    unicodeHex: buildSubdivisionUnicodeHex('ussd'),
    category: 'extras-unicode',
    tags: ['flag', 'south dakota', 'us-sd', 'usa', 'united states', 'state', 'sunburst', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0077C8', fillSecondary: '#FACC15', stroke: '#1E293B' });
      return makeSealFlag(
        opts,
        'wimoji-flag-us-sd-clip',
        '#0077C8',
        `<g>
          <text x="16" y="9.2" font-size="1.22" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">SOUTH DAKOTA</text>
          <polygon points="${starNPoints(16, 16, 16, 5.6, 3.8)}" fill="#FACC15" />
          <circle cx="16" cy="16" r="3.4" fill="#E0F2FE" stroke="#FFFFFF" stroke-width="0.55" />
          <path d="M12.9 17.0 H19.1 A3.3 3.3 0 0 1 12.9 17.0 Z" fill="#15803D" />
          <path d="M13.1 15.2 L15.4 14.0 L18.9 15.6" stroke="#78350F" stroke-width="0.85" fill="none" />
          <text x="16" y="23.9" font-size="0.92" font-weight="900" letter-spacing="0.03" text-anchor="middle" fill="#FFFFFF">THE MOUNT RUSHMORE STATE</text>
        </g>`,
        `<polygon points="${starNPoints(16, 16, 12, 5.2, 3.7)}" stroke-width="0.85" />
         <circle cx="16" cy="16" r="3.1" stroke-width="0.85" />`,
        `<text x="16" y="9.2" font-size="1.22" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">SOUTH DAKOTA</text>
         <polygon points="${starNPoints(16, 16, 14, 5.4, 3.8)}" fill="#FFFFFF" />
         <circle cx="16" cy="16" r="3.2" fill="${c.primary}" />
         <text x="16" y="23.9" font-size="0.92" font-weight="900" letter-spacing="0.03" text-anchor="middle" fill="#FFFFFF">THE MOUNT RUSHMORE STATE</text>`
      );
    },
  },

  // 43. Tennessee (US-TN)
  {
    id: 'flag-us-tn',
    char: buildSubdivisionTagChar('ustn'),
    name: 'Flag: Tennessee',
    unicodeHex: buildSubdivisionUnicodeHex('ustn'),
    category: 'extras-unicode',
    tags: ['flag', 'tennessee', 'us-tn', 'usa', 'united states', 'state', 'tristar', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#CC0000', fillSecondary: '#002D65', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const triStars = [
        star5Points(14.5, 13.2, 1.45, 0.58),
        star5Points(17.5, 16.0, 1.45, 0.58),
        star5Points(13.6, 18.2, 1.45, 0.58),
      ];

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="26.5" y1="6" x2="26.5" y2="26" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <circle cx="15.2" cy="16" r="5.6" stroke-width="${Math.max(1.0, sw * 0.55)}" />
          ${triStars.map((pts) => `<polygon points="${pts}" stroke-width="${Math.max(0.75, sw * 0.36)}" />`).join('')}
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-tn-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-tn-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="26.2" y="6" width="1.1" height="20" fill="#FFFFFF" />
          <circle cx="15.2" cy="16" r="5.8" fill="#FFFFFF" />
          <circle cx="15.2" cy="16" r="4.8" fill="${c.primary}" />
          ${triStars.map((pts) => `<polygon points="${pts}" fill="#FFFFFF" />`).join('')}
        </g>`;
      }

      const red = d ? c.primary : '#CC0000';
      const blue = d ? c.secondary : '#002D65';
      return `${badge}<defs><clipPath id="wimoji-flag-us-tn-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-tn-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${red}" />
        <rect x="26.0" y="6" width="1.2" height="20" fill="#FFFFFF" />
        <rect x="27.2" y="6" width="2.8" height="20" fill="${blue}" />
        <circle cx="15.2" cy="16" r="5.8" fill="#FFFFFF" />
        <circle cx="15.2" cy="16" r="4.9" fill="${blue}" />
        ${triStars.map((pts) => `<polygon points="${pts}" fill="#FFFFFF" />`).join('')}
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },

  // 44. Texas (US-TX)
  {
    id: 'flag-us-tx',
    char: buildSubdivisionTagChar('ustx'),
    name: 'Flag: Texas',
    unicodeHex: buildSubdivisionUnicodeHex('ustx'),
    category: 'extras-unicode',
    tags: ['flag', 'texas', 'us-tx', 'usa', 'united states', 'state', 'lone star', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#BF0A30', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const star = star5Points(6.7, 16.0, 2.7, 1.05);
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="11.4" y1="6" x2="11.4" y2="26" stroke-width="${Math.max(1.0, sw * 0.55)}" />
          <line x1="11.4" y1="16" x2="30" y2="16" stroke-width="${Math.max(1.0, sw * 0.55)}" />
          <polygon points="${star}" stroke-width="${Math.max(0.85, sw * 0.45)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-tx-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-tx-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.4" />
          <rect x="2" y="6" width="9.4" height="20" fill="${c.primary}" />
          <rect x="11.4" y="16" width="18.6" height="10" fill="${c.primary}" opacity="0.82" />
          <polygon points="${star}" fill="#FFFFFF" />
        </g>`;
      }
      const blue = d ? c.primary : '#002868';
      const red = d ? c.secondary : '#BF0A30';
      return `${badge}<defs><clipPath id="wimoji-flag-us-tx-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-tx-clip)">
        <rect x="2" y="6" width="9.4" height="20" fill="${blue}" />
        <rect x="11.4" y="6" width="18.6" height="10" fill="#FFFFFF" />
        <rect x="11.4" y="16" width="18.6" height="10" fill="${red}" />
        <polygon points="${star}" fill="#FFFFFF" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },

  // 45. Utah (US-UT) — 2024 Beehive Flag
  {
    id: 'flag-us-ut',
    char: buildSubdivisionTagChar('usut'),
    name: 'Flag: Utah',
    unicodeHex: buildSubdivisionUnicodeHex('usut'),
    category: 'extras-unicode',
    tags: ['flag', 'utah', 'us-ut', 'usa', 'united states', 'state', 'beehive', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#071D49', fillSecondary: '#AA0200', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const hex = '16,10.2 20.6,12.9 20.6,18.3 16,21.0 11.4,18.3 11.4,12.9';
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <path d="M2 16 L8.5 11.8 L16 16 L23.5 11.8 L30 16" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <line x1="2" y1="20.4" x2="30" y2="20.4" stroke-width="${Math.max(0.85, sw * 0.42)}" />
          <polygon points="${hex}" fill="#FFFFFF" stroke="${c.stroke}" stroke-width="${Math.max(1.0, sw * 0.5)}" />
          <ellipse cx="16" cy="15.8" rx="1.9" ry="2.2" stroke-width="${Math.max(0.8, sw * 0.4)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-ut-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-ut-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <polygon points="2,16.6 8.5,11.6 16,16.4 23.5,11.6 30,16.6 30,20.5 2,20.5" fill="#FFFFFF" />
          <polygon points="${hex}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <ellipse cx="16" cy="15.8" rx="1.8" ry="2.1" fill="#FFFFFF" />
        </g>`;
      }
      const navy = d ? c.primary : '#071D49';
      const red = d ? c.secondary : '#AA0200';
      const gold = d ? '#FFFFFF' : '#FFB81D';
      return `${badge}<defs><clipPath id="wimoji-flag-us-ut-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-ut-clip)">
        <rect x="2" y="6" width="28" height="10" fill="${navy}" />
        <polygon points="2,16.2 8.2,11.6 14.5,15.6 19.0,12.2 24.0,14.8 30,11.8 30,20.4 2,20.4" fill="#FFFFFF" />
        <rect x="2" y="20.4" width="28" height="5.6" fill="${red}" />
        <polygon points="${hex}" fill="${navy}" stroke="${gold}" stroke-width="0.95" />
        <ellipse cx="16" cy="16.2" rx="1.9" ry="2.2" fill="${gold}" />
        <line x1="14.3" y1="15.6" x2="17.7" y2="15.6" stroke="${navy}" stroke-width="0.55" />
        <line x1="14.3" y1="16.8" x2="17.7" y2="16.8" stroke="${navy}" stroke-width="0.55" />
        <polygon points="${star5Points(16, 12.6, 0.95, 0.4)}" fill="#FFFFFF" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },

  // 46. Vermont (US-VT)
  {
    id: 'flag-us-vt',
    char: buildSubdivisionTagChar('usvt'),
    name: 'Flag: Vermont',
    unicodeHex: buildSubdivisionUnicodeHex('usvt'),
    category: 'extras-unicode',
    tags: ['flag', 'vermont', 'us-vt', 'usa', 'united states', 'state', 'pine', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#15803D', stroke: '#1E293B' });
      const shield = 'M12.6 11.0 H19.4 V15.8 C19.4 18.2 16 19.8 16 19.8 C16 19.8 12.6 18.2 12.6 15.8 Z';
      return makeSealFlag(
        opts,
        'wimoji-flag-us-vt-clip',
        '#002868',
        `<g>
          <path d="${shield}" fill="#E0F2FE" stroke="#FACC15" stroke-width="0.75" />
          <path d="M12.8 15.6 H19.2 V18.0 L16 19.6 L12.8 18.0 Z" fill="#15803D" />
          <polygon points="16,11.8 14.3,15.8 17.7,15.8" fill="#15803D" />
          <rect x="11.2" y="20.9" width="9.6" height="1.9" rx="0.5" fill="#BF0A30" />
          <text x="16" y="22.18" font-size="1.0" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">VERMONT</text>
        </g>`,
        `<path d="${shield}" stroke-width="0.95" />
         <polygon points="16,12.0 14.3,15.8 17.7,15.8" stroke-width="0.8" />`,
        `<path d="${shield}" fill="#FFFFFF" />
         <polygon points="16,12.0 14.3,16.0 17.7,16.0" fill="${c.primary}" />
         <rect x="11.2" y="20.9" width="9.6" height="1.9" rx="0.5" fill="#FFFFFF" />
         <text x="16" y="22.18" font-size="1.0" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="${c.primary}">VERMONT</text>`
      );
    },
  },

  // 47. Virginia (US-VA)
  {
    id: 'flag-us-va',
    char: buildSubdivisionTagChar('usva'),
    name: 'Flag: Virginia',
    unicodeHex: buildSubdivisionUnicodeHex('usva'),
    category: 'extras-unicode',
    tags: ['flag', 'virginia', 'us-va', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      return makeSealFlag(
        opts,
        'wimoji-flag-us-va-clip',
        '#002868',
        `<g>
          <text x="16" y="9.8" font-size="1.02" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">VIRGINIA</text>
          <circle cx="16" cy="15.8" r="4.8" fill="#FFFFFF" stroke="#15803D" stroke-width="1.0" />
          <circle cx="16" cy="15.8" r="3.4" fill="#E0F2FE" />
          <line x1="15.0" y1="13.2" x2="15.0" y2="17.4" stroke="#002868" stroke-width="1.2" stroke-linecap="round" />
          <line x1="17.2" y1="13.8" x2="17.2" y2="17.2" stroke="#B91C1C" stroke-width="0.95" stroke-linecap="round" />
          <line x1="13.8" y1="17.7" x2="18.2" y2="17.7" stroke="#78350F" stroke-width="0.95" stroke-linecap="round" />
          <text x="16" y="22.6" font-size="0.78" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="#FFFFFF">SIC SEMPER TYRANNIS</text>
        </g>`,
        `<circle cx="16" cy="15.8" r="4.6" stroke-width="0.95" />
         <circle cx="16" cy="15.8" r="2.9" stroke-width="0.75" />`,
        `<text x="16" y="9.8" font-size="1.02" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">VIRGINIA</text>
         <circle cx="16" cy="15.8" r="4.6" fill="#FFFFFF" />
         <circle cx="16" cy="15.8" r="3.0" fill="${c.primary}" />
         <text x="16" y="22.6" font-size="0.78" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="#FFFFFF">SIC SEMPER TYRANNIS</text>`
      );
    },
  },

  // 48. Washington (US-WA)
  {
    id: 'flag-us-wa',
    char: buildSubdivisionTagChar('uswa'),
    name: 'Flag: Washington',
    unicodeHex: buildSubdivisionUnicodeHex('uswa'),
    category: 'extras-unicode',
    tags: ['flag', 'washington', 'us-wa', 'usa', 'united states', 'state', 'green', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#00843D', fillSecondary: '#FACC15', stroke: '#1E293B' });
      return makeSealFlag(
        opts,
        'wimoji-flag-us-wa-clip',
        '#00843D',
        `<g>
          <circle cx="16" cy="16" r="5.2" fill="#FACC15" stroke="#1E293B" stroke-width="0.45" />
          <circle cx="16" cy="16" r="3.9" fill="#38BDF8" />
          <circle cx="16" cy="15.0" r="1.4" fill="#FDE68A" />
          <path d="M14.2 14.4 Q16 12.6 17.8 14.4" stroke="#E2E8F0" stroke-width="1.2" fill="none" stroke-linecap="round" />
          <path d="M13.6 19.0 A2.6 2.2 0 0 1 18.4 19.0" fill="#1E293B" />
        </g>`,
        `<circle cx="16" cy="16" r="5.0" stroke-width="0.95" />
         <circle cx="16" cy="15.6" r="2.2" stroke-width="0.8" />`,
        `<circle cx="16" cy="16" r="5.0" fill="#FFFFFF" />
         <circle cx="16" cy="15.4" r="2.1" fill="${c.primary}" />`,
        { borderStroke: '#065F46' }
      );
    },
  },

  // 49. West Virginia (US-WV)
  {
    id: 'flag-us-wv',
    char: buildSubdivisionTagChar('uswv'),
    name: 'Flag: West Virginia',
    unicodeHex: buildSubdivisionUnicodeHex('uswv'),
    category: 'extras-unicode',
    tags: ['flag', 'west virginia', 'us-wv', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const shield = 'M12.6 11.8 H19.4 V16.0 C19.4 18.2 16 19.8 16 19.8 C16 19.8 12.6 18.2 12.6 16.0 Z';
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <rect x="4.5" y="8.5" width="23" height="15" rx="1.5" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <path d="${shield}" stroke-width="${Math.max(0.9, sw * 0.45)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-wv-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-wv-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="4.6" y="8.6" width="22.8" height="14.8" rx="1.4" fill="#FFFFFF" />
          <text x="16" y="10.6" font-size="0.82" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="${c.primary}">STATE OF WEST VIRGINIA</text>
          <path d="${shield}" fill="${c.primary}" />
          <rect x="10.2" y="20.6" width="11.6" height="1.6" rx="0.4" fill="${c.primary}" />
          <text x="16" y="21.68" font-size="0.62" font-weight="900" text-anchor="middle" fill="#FFFFFF">MONTANI SEMPER LIBERI</text>
        </g>`;
      }
      const blue = d ? c.primary : '#002868';
      const gold = d ? c.secondary : '#FACC15';
      return `${badge}<defs><clipPath id="wimoji-flag-us-wv-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-wv-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${blue}" />
        <rect x="4.6" y="8.6" width="22.8" height="14.8" rx="1.4" fill="#FFFFFF" />
        <text x="16" y="10.6" font-size="0.82" font-weight="900" letter-spacing="0.02" text-anchor="middle" fill="${blue}">STATE OF WEST VIRGINIA</text>
        <path d="M11.6 19.2 C10.4 17.4 10.6 14.0 12.2 12.6 M20.4 19.2 C21.6 17.4 21.4 14.0 19.8 12.6" stroke="#15803D" stroke-width="1.2" fill="none" stroke-linecap="round" />
        <path d="${shield}" fill="#E2E8F0" stroke="${gold}" stroke-width="0.8" />
        <rect x="15.2" y="13.2" width="1.6" height="4.8" fill="#475569" />
        <rect x="10.2" y="20.6" width="11.6" height="1.6" rx="0.4" fill="#BF0A30" />
        <text x="16" y="21.68" font-size="0.62" font-weight="900" text-anchor="middle" fill="#FFFFFF">MONTANI SEMPER LIBERI</text>
      </g>
      ${flagFrameBorder(d ? c.stroke : '#1E3A8A', 0.45)}`;
    },
  },

  // 50. Wisconsin (US-WI)
  {
    id: 'flag-us-wi',
    char: buildSubdivisionTagChar('uswi'),
    name: 'Flag: Wisconsin',
    unicodeHex: buildSubdivisionUnicodeHex('uswi'),
    category: 'extras-unicode',
    tags: ['flag', 'wisconsin', 'us-wi', 'usa', 'united states', 'state', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const shield = 'M13.2 12.2 H18.8 V16.4 C18.8 18.8 16 20.4 16 20.4 C16 20.4 13.2 18.8 13.2 16.4 Z';
      return makeSealFlag(
        opts,
        'wimoji-flag-us-wi-clip',
        '#002868',
        `<g>
          <text x="16" y="10.3" font-size="1.02" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">WISCONSIN</text>
          <line x1="11.4" y1="19.2" x2="12.2" y2="13.2" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" />
          <line x1="20.6" y1="19.2" x2="19.8" y2="13.2" stroke="#FACC15" stroke-width="1.3" stroke-linecap="round" />
          <path d="${shield}" fill="#FACC15" stroke="#FFFFFF" stroke-width="0.6" />
          <path d="M16 12.4 V20.0 M13.4 16.0 H18.6" stroke="#002868" stroke-width="0.7" />
          <text x="16" y="22.8" font-size="1.05" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">1848</text>
        </g>`,
        `<path d="${shield}" stroke-width="0.95" />
         <line x1="11.2" y1="9.6" x2="20.8" y2="9.6" stroke-width="0.95" />
         <line x1="13.2" y1="22.4" x2="18.8" y2="22.4" stroke-width="0.95" />`,
        `<text x="16" y="10.3" font-size="1.02" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">WISCONSIN</text>
         <path d="${shield}" fill="#FFFFFF" />
         <text x="16" y="22.8" font-size="1.05" font-weight="900" letter-spacing="0.04" text-anchor="middle" fill="#FFFFFF">1848</text>`
      );
    },
  },

  // 51. Wyoming (US-WY)
  {
    id: 'flag-us-wy',
    char: buildSubdivisionTagChar('uswy'),
    name: 'Flag: Wyoming',
    unicodeHex: buildSubdivisionUnicodeHex('uswy'),
    category: 'extras-unicode',
    tags: ['flag', 'wyoming', 'us-wy', 'usa', 'united states', 'state', 'bison', 'buffalo', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#002868', fillSecondary: '#BF0A30', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const bison = 'M11.6 15.2 C11.6 13.4 13.4 12.8 15.2 13.0 L18.4 13.4 C19.8 13.6 20.6 14.6 20.6 16.0 V19.0 H19.2 V17.2 H16.8 V19.0 H15.4 V17.2 H13.6 V19.0 H12.2 V16.4 Z';
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <rect x="5.2" y="9.2" width="21.6" height="13.6" rx="1.2" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <path d="${bison}" stroke-width="${Math.max(0.9, sw * 0.45)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-us-wy-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-us-wy-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="4.6" y="8.6" width="22.8" height="14.8" rx="1.4" fill="none" stroke="#FFFFFF" stroke-width="1.2" />
          <path d="${bison}" fill="#FFFFFF" />
          <circle cx="15.8" cy="15.4" r="1.1" fill="${c.primary}" />
        </g>`;
      }
      const blue = d ? c.primary : '#002868';
      const red = d ? c.secondary : '#BF0A30';
      return `${badge}<defs><clipPath id="wimoji-flag-us-wy-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-us-wy-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${red}" />
        <rect x="4.2" y="8.2" width="23.6" height="15.6" rx="1.5" fill="#FFFFFF" />
        <rect x="5.4" y="9.4" width="21.2" height="13.2" rx="1.0" fill="${blue}" />
        <path d="${bison}" fill="#FFFFFF" />
        <circle cx="15.8" cy="15.4" r="1.4" fill="${blue}" stroke="#FFFFFF" stroke-width="0.45" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },
];
