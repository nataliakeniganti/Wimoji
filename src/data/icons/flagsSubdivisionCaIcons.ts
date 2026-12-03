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
} from './flagsCountryAIcons';

export function buildSubdivisionTagChar(code: string): string {
  const letters = code.toLowerCase().replace(/[^a-z0-9]/g, '');
  const tags = Array.from(letters).map((ch) => 0xe0000 + ch.charCodeAt(0));
  return String.fromCodePoint(0x1f3f4, ...tags, 0xe007f);
}

export function buildSubdivisionUnicodeHex(code: string): string {
  const letters = code.toLowerCase().replace(/[^a-z0-9]/g, '');
  const tags = Array.from(letters).map(
    (ch) => `U+${(0xe0000 + ch.charCodeAt(0)).toString(16).toUpperCase()}`
  );
  return ['U+1F3F4', ...tags, 'U+E007F'].join(' ');
}

function makeCanadianEnsign(
  opts: WimojiStyleOptions,
  clipId: string,
  emblemColor: string,
  emblemOutline: string,
  emblemSilhouette: string
): string {
  const c = resolveColors(opts, { fillPrimary: '#D80621', fillSecondary: '#012169', stroke: '#1E293B' });
  const badge = getBadgeMarkup(opts);
  const sw = opts.strokeWidth ?? 2;
  const o = opts.style === 'outline';
  const d = opts.style === 'duotone';
  const s = opts.style === 'silhouette';

  if (o) {
    return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <rect ${FLAG_RECT_ATTRS} />
      ${renderUnionJackOutline(FLAG_X, FLAG_Y, 13.0, 9.6, c.stroke, sw)}
      ${emblemOutline}
    </g>`;
  }

  if (s) {
    return `${badge}<defs><clipPath id="${clipId}-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
    <g clip-path="url(#${clipId}-sil)">
      <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
      ${renderUnionJackSilhouetteCutout(FLAG_X, FLAG_Y, 13.0, 9.6)}
      ${emblemSilhouette}
    </g>`;
  }

  const redCol = d ? c.primary : '#D80621';
  return `${badge}<defs><clipPath id="${clipId}"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
  <g clip-path="url(#${clipId})">
    <rect ${FLAG_RECT_ATTRS} fill="${redCol}" />
    ${
      d
        ? `<rect x="${FLAG_X}" y="${FLAG_Y}" width="13.0" height="9.6" fill="${c.secondary}" />
           <path d="M${FLAG_X} ${FLAG_Y} L15 ${FLAG_Y + 9.6} M15 ${FLAG_Y} L${FLAG_X} ${FLAG_Y + 9.6}" stroke="#FFFFFF" stroke-width="1.4" />
           <path d="M8.5 ${FLAG_Y} V${FLAG_Y + 9.6} M${FLAG_X} ${FLAG_Y + 4.8} H15" stroke="#FFFFFF" stroke-width="2.2" />`
        : renderUnionJack(FLAG_X, FLAG_Y, 13.0, 9.6, `${clipId}-uj`)
    }
    ${emblemColor}
  </g>
  ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.5)}`;
}

export const subdivisionFlagsCaIcons: WimojiIconDef[] = [
  // 1. Alberta (CA-AB)
  {
    id: 'flag-ca-ab',
    char: buildSubdivisionTagChar('caab'),
    name: 'Flag: Alberta',
    unicodeHex: buildSubdivisionUnicodeHex('caab'),
    category: 'extras-unicode',
    tags: ['flag', 'alberta', 'ca-ab', 'canada', 'province', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0033A0', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const shieldPath = 'M12.2 9.4 H19.8 V15.2 C19.8 18.8 16.0 21.8 16.0 21.8 C16.0 21.8 12.2 18.8 12.2 15.2 Z';
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <path d="${shieldPath}" stroke-width="${Math.max(1.0, sw * 0.5)}" />
          <path d="M12.2 12.2 H19.8 M16.0 9.4 V12.2" stroke-width="${Math.max(0.85, sw * 0.4)}" />
          <path d="M12.6 15.4 L14.4 13.8 L16.0 15.2 L17.6 13.7 L19.4 15.4" stroke-width="${Math.max(0.85, sw * 0.4)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <path d="${shieldPath}" fill="#FFFFFF" />
          <path d="M12.5 12.2 H19.5 M16.0 9.6 V12.2 M12.8 15.6 L14.5 14.0 L16.0 15.4 L17.5 13.9 L19.2 15.6" stroke="${c.primary}" stroke-width="0.9" fill="none" />
        </g>`;
      }
      const bg = d ? c.primary : '#0033A0';
      return `${badge}<defs><clipPath id="wimoji-flag-ca-ab-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath><clipPath id="wimoji-flag-ca-ab-sh"><path d="${shieldPath}" /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-ca-ab-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${bg}" />
        <g clip-path="url(#wimoji-flag-ca-ab-sh)">
          <rect x="12" y="9" width="8" height="3.2" fill="#FFFFFF" />
          <path d="M16.0 9.4 V12.2 M12.2 10.8 H19.8" stroke="#D80621" stroke-width="1.2" />
          <rect x="12" y="12.2" width="8" height="3.2" fill="${d ? c.secondary : '#38BDF8'}" />
          <polygon points="12.2,15.6 14.4,13.4 16.0,15.1 17.7,13.3 19.8,15.6" fill="#FFFFFF" />
          <rect x="12" y="15.6" width="8" height="2.4" fill="#15803D" />
          <rect x="12" y="18.0" width="8" height="4.2" fill="${d ? c.secondary : '#FACC15'}" />
        </g>
        <path d="${shieldPath}" fill="none" stroke="${d ? '#FFFFFF' : '#FACC15'}" stroke-width="0.7" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#1E3A8A', 0.45)}`;
    },
  },

  // 2. British Columbia (CA-BC)
  {
    id: 'flag-ca-bc',
    char: buildSubdivisionTagChar('cabc'),
    name: 'Flag: British Columbia',
    unicodeHex: buildSubdivisionUnicodeHex('cabc'),
    category: 'extras-unicode',
    tags: ['flag', 'british columbia', 'ca-bc', 'canada', 'province', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0033A0', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const crown = 'M14.2 10.6 L14.6 9.3 L15.4 10.0 L16.0 9.0 L16.6 10.0 L17.4 9.3 L17.8 10.6 Z';
      const waveY = [15.5, 18.2, 20.9, 23.6];
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          ${renderUnionJackOutline(FLAG_X, FLAG_Y, FLAG_W, 8.2, c.stroke, sw)}
          ${waveY.map((wy) => `<path d="M2 ${wy} Q6 ${wy - 1.0} 10 ${wy} T18 ${wy} T26 ${wy} T30 ${wy}" stroke-width="${Math.max(0.85, sw * 0.45)}" />`).join('')}
          <path d="M12.0 24.5 A4.0 4.0 0 0 1 20.0 24.5" stroke-width="${Math.max(0.95, sw * 0.5)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-ca-bc-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-ca-bc-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          ${renderUnionJackSilhouetteCutout(FLAG_X, FLAG_Y, FLAG_W, 8.2)}
          <path d="${crown}" fill="#FFFFFF" />
          ${waveY.map((wy) => `<path d="M2 ${wy} Q6 ${wy - 1.0} 10 ${wy} T18 ${wy} T26 ${wy} T30 ${wy}" stroke="#FFFFFF" stroke-width="1.1" fill="none" />`).join('')}
          <path d="M12.2 25.0 A3.8 3.8 0 0 1 19.8 25.0 Z" fill="#FFFFFF" />
        </g>`;
      }

      const blueCol = d ? c.primary : '#0033A0';
      const goldCol = d ? c.secondary : '#FACC15';
      return `${badge}<defs><clipPath id="wimoji-flag-ca-bc-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-ca-bc-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" />
        ${
          d
            ? `<rect x="${FLAG_X}" y="${FLAG_Y}" width="${FLAG_W}" height="8.2" fill="${blueCol}" />
               <path d="M2 6 L30 14.2 M30 6 L2 14.2" stroke="#FFFFFF" stroke-width="1.6" />
               <path d="M16 6 V14.2 M2 10.1 H30" stroke="#FFFFFF" stroke-width="2.4" />`
            : renderUnionJack(FLAG_X, FLAG_Y, FLAG_W, 8.2, 'wimoji-flag-ca-bc-uj')
        }
        <path d="${crown}" fill="${goldCol}" stroke="#78350F" stroke-width="0.35" />
        ${waveY
          .map(
            (wy) =>
              `<path d="M2 ${wy} Q6 ${wy - 1.0} 10 ${wy} T18 ${wy} T26 ${wy} T30 ${wy}" stroke="${blueCol}" stroke-width="1.35" fill="none" />`
          )
          .join('')}
        <path d="M12.0 25.8 A4.0 4.0 0 0 1 20.0 25.8 Z" fill="${goldCol}" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },

  // 3. Manitoba (CA-MB)
  {
    id: 'flag-ca-mb',
    char: buildSubdivisionTagChar('camb'),
    name: 'Flag: Manitoba',
    unicodeHex: buildSubdivisionUnicodeHex('camb'),
    category: 'extras-unicode',
    tags: ['flag', 'manitoba', 'ca-mb', 'canada', 'province', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const shield = 'M19.2 12.2 H26.0 V17.2 C26.0 20.2 22.6 22.4 22.6 22.4 C22.6 22.4 19.2 20.2 19.2 17.2 Z';
      return makeCanadianEnsign(
        opts,
        'wimoji-flag-ca-mb-clip',
        `<g>
          <path d="${shield}" fill="#15803D" stroke="#FACC15" stroke-width="0.5" />
          <rect x="19.3" y="12.3" width="6.6" height="2.6" fill="#FFFFFF" />
          <path d="M22.6 12.3 V14.9 M19.3 13.6 H25.9" stroke="#D80621" stroke-width="1.0" />
          <ellipse cx="22.6" cy="18.0" rx="2.1" ry="1.3" fill="#78350F" />
          <circle cx="21.1" cy="17.5" r="0.8" fill="#451A03" />
        </g>`,
        `<path d="${shield}" stroke-width="1.0" />
         <path d="M19.3 14.9 H25.9 M22.6 12.2 V14.9" stroke-width="0.8" />
         <circle cx="22.6" cy="18.2" r="1.1" />`,
        `<path d="${shield}" fill="#FFFFFF" />
         <ellipse cx="22.6" cy="18.2" rx="1.8" ry="1.1" fill="${resolveColors(opts, { fillPrimary: '#D80621' }).primary}" />`
      );
    },
  },

  // 4. New Brunswick (CA-NB)
  {
    id: 'flag-ca-nb',
    char: buildSubdivisionTagChar('canb'),
    name: 'Flag: New Brunswick',
    unicodeHex: buildSubdivisionUnicodeHex('canb'),
    category: 'extras-unicode',
    tags: ['flag', 'new brunswick', 'ca-nb', 'canada', 'province', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FACC15', fillSecondary: '#C8102E', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="2" y1="12.5" x2="30" y2="12.5" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <path d="M11.5 9.2 H20.5" stroke-width="${Math.max(1.2, sw * 0.65)}" />
          <path d="M10.5 18.8 H21.5 L20.0 21.5 H12.0 Z" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <path d="M16 14.2 V18.8 M13.2 15.2 H18.8 V17.8 H13.2 Z" stroke-width="${Math.max(0.85, sw * 0.45)}" />
          <path d="M2 22.8 Q8 21.8 14 22.8 T26 22.8 T30 22.8" stroke-width="${Math.max(0.85, sw * 0.45)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <line x1="2.6" y1="12.5" x2="29.4" y2="12.5" stroke="#FFFFFF" stroke-width="1.0" />
          <rect x="11.5" y="8.3" width="9.0" height="2.0" rx="1" fill="#FFFFFF" />
          <path d="M10.5 18.8 H21.5 L20.0 21.5 H12.0 Z" fill="#FFFFFF" />
          <rect x="13.5" y="14.5" width="5.0" height="3.2" fill="#FFFFFF" />
          <path d="M2.6 22.8 Q8 21.8 14 22.8 T26 22.8 T29.4 22.8" stroke="#FFFFFF" stroke-width="1.0" fill="none" />
        </g>`;
      }

      const goldCol = d ? c.primary : '#FACC15';
      const redCol = d ? c.secondary : '#C8102E';
      return `${badge}<defs><clipPath id="wimoji-flag-ca-nb-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-ca-nb-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${goldCol}" />
        <rect x="${FLAG_X}" y="${FLAG_Y}" width="${FLAG_W}" height="6.5" fill="${redCol}" />
        <!-- Gold lion passant -->
        <path d="M11.5 9.6 C12.5 8.5 18.5 8.5 20.2 9.4 L19.4 10.6 H12.2 Z" fill="${goldCol}" />
        <!-- Sea waves -->
        <rect x="${FLAG_X}" y="22.2" width="${FLAG_W}" height="4.0" fill="${d ? '#FFFFFF' : '#005EB8'}" />
        <path d="M2 22.6 Q6 21.6 10 22.6 T18 22.6 T26 22.6 T30 22.6" stroke="#FFFFFF" stroke-width="1.1" fill="none" />
        <!-- Ship -->
        <path d="M10.2 19.2 H21.8 L20.2 21.8 H11.8 Z" fill="#1E293B" />
        <line x1="16" y1="14.0" x2="16" y2="19.2" stroke="#1E293B" stroke-width="0.9" />
        <rect x="13.3" y="14.8" width="5.4" height="3.4" rx="0.4" fill="#FFFFFF" stroke="#1E293B" stroke-width="0.45" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },

  // 5. Newfoundland and Labrador (CA-NL)
  {
    id: 'flag-ca-nl',
    char: buildSubdivisionTagChar('canl'),
    name: 'Flag: Newfoundland and Labrador',
    unicodeHex: buildSubdivisionUnicodeHex('canl'),
    category: 'extras-unicode',
    tags: ['flag', 'newfoundland', 'labrador', 'ca-nl', 'canada', 'province', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0033A0', fillSecondary: '#D80621', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="13.5" y1="6" x2="13.5" y2="26" stroke-width="${Math.max(0.9, sw * 0.45)}" />
          <line x1="2" y1="16" x2="28" y2="16" stroke-width="${Math.max(0.9, sw * 0.45)}" />
          <polygon points="4,8 12,14 4,14" stroke-width="${Math.max(0.8, sw * 0.4)}" />
          <polygon points="4,24 12,18 4,18" stroke-width="${Math.max(0.8, sw * 0.4)}" />
          <polygon points="15.5,8.5 27,15 15.5,15" stroke-width="${Math.max(0.8, sw * 0.4)}" />
          <polygon points="15.5,23.5 27,17 15.5,17" stroke-width="${Math.max(0.8, sw * 0.4)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-ca-nl-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-ca-nl-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.4" />
          <polygon points="3.8,7.5 11.8,14.5 3.8,14.5" fill="${c.primary}" />
          <polygon points="3.8,24.5 11.8,17.5 3.8,17.5" fill="${c.primary}" />
          <polygon points="15.5,8.2 27.5,15.0 15.5,15.0" fill="${c.primary}" />
          <polygon points="15.5,23.8 27.5,17.0 15.5,17.0" fill="${c.primary}" />
          <path d="M13.5 16 H28" stroke="${c.primary}" stroke-width="1.8" />
        </g>`;
      }

      const blueCol = d ? c.primary : '#0033A0';
      const redCol = d ? c.secondary : '#D80621';
      const goldCol = d ? c.secondary : '#FACC15';
      return `${badge}<defs><clipPath id="wimoji-flag-ca-nl-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-ca-nl-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" />
        <!-- Left blue triangles -->
        <polygon points="3.8,7.6 11.6,14.6 3.8,14.6" fill="${blueCol}" />
        <polygon points="3.8,24.4 11.6,17.4 3.8,17.4" fill="${blueCol}" />
        <!-- Right red triangles with gold center -->
        <polygon points="15.6,8.0 27.8,14.6 15.6,14.6" fill="${redCol}" />
        <polygon points="16.8,9.8 24.4,13.8 16.8,13.8" fill="${goldCol}" />
        <polygon points="15.6,24.0 27.8,17.4 15.6,17.4" fill="${redCol}" />
        <polygon points="16.8,22.2 24.4,18.2 16.8,18.2" fill="${goldCol}" />
        <!-- Golden arrow horizontal center -->
        <path d="M13.5 16 H26.5 M24.2 14.3 L27.6 16 L24.2 17.7" stroke="${goldCol}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.55)}`;
    },
  },

  // 6. Nova Scotia (CA-NS)
  {
    id: 'flag-ca-ns',
    char: buildSubdivisionTagChar('cans'),
    name: 'Flag: Nova Scotia',
    unicodeHex: buildSubdivisionUnicodeHex('cans'),
    category: 'extras-unicode',
    tags: ['flag', 'nova scotia', 'ca-ns', 'canada', 'province', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#005EB8', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const shield = 'M12.6 11.4 H19.4 V16.4 C19.4 19.2 16.0 21.4 16.0 21.4 C16.0 21.4 12.6 19.2 12.6 16.4 Z';
      if (o) {
        return `${badge}<defs><clipPath id="wimoji-flag-ca-ns-out"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <g clip-path="url(#wimoji-flag-ca-ns-out)">
            <line x1="2" y1="6" x2="30" y2="26" stroke-width="${Math.max(1.2, sw * 0.65)}" />
            <line x1="30" y1="6" x2="2" y2="26" stroke-width="${Math.max(1.2, sw * 0.65)}" />
          </g>
          <path d="${shield}" fill="#FFFFFF" stroke="${c.stroke}" stroke-width="${Math.max(1.0, sw * 0.5)}" />
          <rect ${FLAG_RECT_ATTRS} />
        </g>`;
      }
      if (s) {
        return `${badge}<defs><clipPath id="wimoji-flag-ca-ns-sil"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
        <g clip-path="url(#wimoji-flag-ca-ns-sil)">
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.6" />
          <line x1="2" y1="6" x2="30" y2="26" stroke="${c.primary}" stroke-width="3.6" />
          <line x1="30" y1="6" x2="2" y2="26" stroke="${c.primary}" stroke-width="3.6" />
          <path d="${shield}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.2" />
          <circle cx="16" cy="16" r="1.4" fill="${c.primary}" />
        </g>`;
      }

      const blueCol = d ? c.primary : '#005EB8';
      const goldCol = d ? c.secondary : '#FACC15';
      const redCol = d ? c.primary : '#D80621';
      return `${badge}<defs><clipPath id="wimoji-flag-ca-ns-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-ca-ns-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" />
        <line x1="2" y1="6" x2="30" y2="26" stroke="${blueCol}" stroke-width="3.8" />
        <line x1="30" y1="6" x2="2" y2="26" stroke="${blueCol}" stroke-width="3.8" />
        <path d="${shield}" fill="${goldCol}" stroke="${redCol}" stroke-width="0.9" />
        <path d="M16.0 13.4 L17.3 15.2 L16.5 18.8 L14.7 17.0 Z" fill="${redCol}" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.55)}`;
    },
  },

  // 7. Northwest Territories (CA-NT)
  {
    id: 'flag-ca-nt',
    char: buildSubdivisionTagChar('cant'),
    name: 'Flag: Northwest Territories',
    unicodeHex: buildSubdivisionUnicodeHex('cant'),
    category: 'extras-unicode',
    tags: ['flag', 'northwest territories', 'ca-nt', 'canada', 'territory', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0033A0', fillSecondary: '#15803D', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const shield = 'M12.2 10.6 H19.8 V16.2 C19.8 19.6 16.0 21.8 16.0 21.8 C16.0 21.8 12.2 19.6 12.2 16.2 Z';
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="9" y1="6" x2="9" y2="26" stroke-width="${Math.max(1, sw * 0.5)}" />
          <line x1="23" y1="6" x2="23" y2="26" stroke-width="${Math.max(1, sw * 0.5)}" />
          <path d="${shield}" stroke-width="${Math.max(1, sw * 0.5)}" />
          <path d="M12.4 14.0 H19.6 M12.6 18.6 L19.4 14.2" stroke-width="${Math.max(0.85, sw * 0.4)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="9.0" y="${FLAG_Y + 0.6}" width="14.0" height="${FLAG_H - 1.2}" fill="#FFFFFF" />
          <path d="${shield}" fill="${c.primary}" />
        </g>`;
      }
      const blueCol = d ? c.primary : '#0033A0';
      return `${badge}<defs><clipPath id="wimoji-flag-ca-nt-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath><clipPath id="wimoji-flag-ca-nt-sh"><path d="${shield}" /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-ca-nt-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" />
        <rect x="${FLAG_X}" y="${FLAG_Y}" width="7.0" height="${FLAG_H}" fill="${blueCol}" />
        <rect x="23.0" y="${FLAG_Y}" width="7.0" height="${FLAG_H}" fill="${blueCol}" />
        <g clip-path="url(#wimoji-flag-ca-nt-sh)">
          <rect x="12" y="10.5" width="8" height="3.2" fill="#FFFFFF" />
          <path d="M12.2 12.2 Q14.1 11.4 16.0 12.2 T19.8 12.2" stroke="#38BDF8" stroke-width="0.9" fill="none" />
          <polygon points="12,13.7 20,13.7 12,21.8" fill="${d ? c.secondary : '#15803D'}" />
          <polygon points="20,13.7 20,22 12,21.8" fill="${d ? c.primary : '#C8102E'}" />
          <circle cx="17.2" cy="17.6" r="0.7" fill="#FACC15" />
        </g>
        <path d="${shield}" fill="none" stroke="#FACC15" stroke-width="0.75" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.5)}`;
    },
  },

  // 8. Nunavut (CA-NU)
  {
    id: 'flag-ca-nu',
    char: buildSubdivisionTagChar('canu'),
    name: 'Flag: Nunavut',
    unicodeHex: buildSubdivisionUnicodeHex('canu'),
    category: 'extras-unicode',
    tags: ['flag', 'nunavut', 'ca-nu', 'canada', 'territory', 'inuksuk', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FACC15', fillSecondary: '#D80621', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const inuksuk = 'M14.7 10.6 H17.3 V12.2 H14.7 Z M12.4 12.8 H19.6 V14.6 H12.4 Z M14.2 15.2 H17.8 V17.2 H14.2 Z M13.4 17.7 H15.5 V21.5 H13.4 Z M16.5 17.7 H18.6 V21.5 H16.5 Z';
      const star = star5Points(24.6, 10.2, 2.1, 0.85);
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <path d="${inuksuk}" stroke-width="${Math.max(0.85, sw * 0.45)}" />
          <polygon points="${star}" stroke-width="${Math.max(0.85, sw * 0.45)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="16.0" y="${FLAG_Y + 0.6}" width="13.4" height="${FLAG_H - 1.2}" fill="#FFFFFF" />
          <path d="${inuksuk}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.6" />
          <polygon points="${star}" fill="${c.primary}" />
        </g>`;
      }

      return `${badge}<defs><clipPath id="wimoji-flag-ca-nu-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-ca-nu-clip)">
        <rect x="${FLAG_X}" y="${FLAG_Y}" width="14.0" height="${FLAG_H}" fill="${d ? c.primary : '#FACC15'}" />
        <rect x="16.0" y="${FLAG_Y}" width="14.0" height="${FLAG_H}" fill="#FFFFFF" />
        <path d="${inuksuk}" fill="${d ? c.secondary : '#D80621'}" />
        <polygon points="${star}" fill="${d ? c.primary : '#0033A0'}" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.5)}`;
    },
  },

  // 9. Ontario (CA-ON)
  {
    id: 'flag-ca-on',
    char: buildSubdivisionTagChar('caon'),
    name: 'Flag: Ontario',
    unicodeHex: buildSubdivisionUnicodeHex('caon'),
    category: 'extras-unicode',
    tags: ['flag', 'ontario', 'ca-on', 'canada', 'province', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const shield = 'M19.2 12.2 H26.0 V17.2 C26.0 20.2 22.6 22.4 22.6 22.4 C22.6 22.4 19.2 20.2 19.2 17.2 Z';
      return makeCanadianEnsign(
        opts,
        'wimoji-flag-ca-on-clip',
        `<g>
          <path d="${shield}" fill="#15803D" stroke="#FACC15" stroke-width="0.5" />
          <rect x="19.3" y="12.3" width="6.6" height="2.6" fill="#FFFFFF" />
          <path d="M22.6 12.3 V14.9 M19.3 13.6 H25.9" stroke="#D80621" stroke-width="1.0" />
          <circle cx="21.2" cy="17.2" r="0.8" fill="#FACC15" />
          <circle cx="24.0" cy="17.2" r="0.8" fill="#FACC15" />
          <circle cx="22.6" cy="19.6" r="0.8" fill="#FACC15" />
        </g>`,
        `<path d="${shield}" stroke-width="1.0" />
         <path d="M19.3 14.9 H25.9 M22.6 12.2 V14.9" stroke-width="0.8" />
         <circle cx="22.6" cy="18.2" r="1.0" />`,
        `<path d="${shield}" fill="#FFFFFF" />
         <circle cx="22.6" cy="18.2" r="1.2" fill="${resolveColors(opts, { fillPrimary: '#D80621' }).primary}" />`
      );
    },
  },

  // 10. Prince Edward Island (CA-PE)
  {
    id: 'flag-ca-pe',
    char: buildSubdivisionTagChar('cape'),
    name: 'Flag: Prince Edward Island',
    unicodeHex: buildSubdivisionUnicodeHex('cape'),
    category: 'extras-unicode',
    tags: ['flag', 'prince edward island', 'pei', 'ca-pe', 'canada', 'province', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#C8102E', fillSecondary: '#FACC15', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="2" y1="12.5" x2="27.5" y2="12.5" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <line x1="27.5" y1="6" x2="27.5" y2="26" stroke-width="${Math.max(0.9, sw * 0.45)}" />
          <ellipse cx="15" cy="22.2" rx="8.5" ry="1.6" stroke-width="${Math.max(0.85, sw * 0.45)}" />
          <circle cx="18.8" cy="17.2" r="2.6" stroke-width="${Math.max(0.85, sw * 0.45)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" stroke="${c.primary}" stroke-width="1.4" />
          <rect x="2.6" y="6.6" width="24.5" height="6.0" fill="${c.primary}" />
          <path d="M10.5 9.6 H18.5" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" />
          <ellipse cx="15.0" cy="22.4" rx="8.0" ry="1.5" fill="${c.primary}" />
          <circle cx="18.5" cy="17.4" r="2.6" fill="${c.primary}" />
        </g>`;
      }

      const redCol = d ? c.primary : '#C8102E';
      const goldCol = d ? c.secondary : '#FACC15';
      return `${badge}<defs><clipPath id="wimoji-flag-ca-pe-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-ca-pe-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="#FFFFFF" />
        <rect x="${FLAG_X}" y="${FLAG_Y}" width="25.2" height="6.5" fill="${redCol}" />
        <path d="M10.5 9.6 C12.0 8.5 17.5 8.5 19.2 9.4 L18.4 10.6 H11.2 Z" fill="${goldCol}" />
        <!-- Right alternating red/white fringe -->
        <rect x="27.4" y="6" width="2.6" height="4" fill="${redCol}" />
        <rect x="27.4" y="14" width="2.6" height="4" fill="${redCol}" />
        <rect x="27.4" y="22" width="2.6" height="4" fill="${redCol}" />
        <!-- Green island & oak trees -->
        <ellipse cx="15.0" cy="22.4" rx="8.4" ry="1.6" fill="${d ? c.primary : '#15803D'}" />
        <line x1="18.5" y1="19.5" x2="18.5" y2="21.8" stroke="#78350F" stroke-width="1.1" />
        <circle cx="18.5" cy="17.4" r="2.8" fill="${d ? c.primary : '#15803D'}" />
        <circle cx="10.2" cy="19.8" r="1.2" fill="${d ? c.primary : '#15803D'}" />
        <circle cx="12.6" cy="19.8" r="1.2" fill="${d ? c.primary : '#15803D'}" />
        <circle cx="14.8" cy="19.8" r="1.2" fill="${d ? c.primary : '#15803D'}" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.5)}`;
    },
  },

  // 11. Quebec (CA-QC)
  {
    id: 'flag-ca-qc',
    char: buildSubdivisionTagChar('caqc'),
    name: 'Flag: Quebec',
    unicodeHex: buildSubdivisionUnicodeHex('caqc'),
    category: 'extras-unicode',
    tags: ['flag', 'quebec', 'québec', 'ca-qc', 'canada', 'province', 'fleur-de-lis', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#003399', fillSecondary: '#FFFFFF', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const fleur = (cx: number, cy: number) =>
        `<path d="M${cx} ${cy - 2.3} C${cx + 0.9} ${cy - 1.0} ${cx + 0.6} ${cy} ${cx} ${cy + 0.5} C${cx - 0.6} ${cy} ${cx - 0.9} ${cy - 1.0} ${cx} ${cy - 2.3} Z
                 M${cx - 1.6} ${cy + 0.2} C${cx - 1.8} ${cy - 0.9} ${cx - 0.4} ${cy - 0.8} ${cx - 0.2} ${cy + 0.6} Z
                 M${cx + 1.6} ${cy + 0.2} C${cx + 1.8} ${cy - 0.9} ${cx + 0.4} ${cy - 0.8} ${cx + 0.2} ${cy + 0.6} Z
                 M${cx - 1.2} ${cy + 1.1} H${cx + 1.2} M${cx} ${cy + 0.5} V${cy + 1.9}"`;
      const centers: Array<[number, number]> = [
        [8.0, 10.2],
        [24.0, 10.2],
        [8.0, 21.8],
        [24.0, 21.8],
      ];

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="16" y1="6" x2="16" y2="26" stroke-width="${Math.max(1.2, sw * 0.65)}" />
          <line x1="2" y1="16" x2="30" y2="16" stroke-width="${Math.max(1.2, sw * 0.65)}" />
          ${centers.map(([fx, fy]) => `<circle cx="${fx}" cy="${fy}" r="1.4" stroke-width="${Math.max(0.85, sw * 0.45)}" />`).join('')}
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="14.2" y="${FLAG_Y + 0.5}" width="3.6" height="${FLAG_H - 1.0}" fill="#FFFFFF" />
          <rect x="${FLAG_X + 0.5}" y="14.2" width="${FLAG_W - 1.0}" height="3.6" fill="#FFFFFF" />
          ${centers.map(([fx, fy]) => `${fleur(fx, fy)} fill="#FFFFFF" stroke="#FFFFFF" stroke-width="0.4" />`).join('')}
        </g>`;
      }
      return `${badge}<defs><clipPath id="wimoji-flag-ca-qc-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-ca-qc-clip)">
        <rect ${FLAG_RECT_ATTRS} fill="${d ? c.primary : '#003399'}" />
        <rect x="14.0" y="${FLAG_Y}" width="4.0" height="${FLAG_H}" fill="#FFFFFF" />
        <rect x="${FLAG_X}" y="14.0" width="${FLAG_W}" height="4.0" fill="#FFFFFF" />
        ${centers.map(([fx, fy]) => `${fleur(fx, fy)} fill="#FFFFFF" stroke="#FFFFFF" stroke-width="0.45" stroke-linecap="round" />`).join('')}
      </g>
      ${flagFrameBorder(d ? c.stroke : '#1E3A8A', 0.45)}`;
    },
  },

  // 12. Saskatchewan (CA-SK)
  {
    id: 'flag-ca-sk',
    char: buildSubdivisionTagChar('cask'),
    name: 'Flag: Saskatchewan',
    unicodeHex: buildSubdivisionUnicodeHex('cask'),
    category: 'extras-unicode',
    tags: ['flag', 'saskatchewan', 'ca-sk', 'canada', 'province', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#006A4E', fillSecondary: '#F7D117', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const shield = 'M5.2 8.2 H10.6 V11.8 C10.6 13.8 7.9 15.2 7.9 15.2 C7.9 15.2 5.2 13.8 5.2 11.8 Z';
      const lily = 'M22.5 16.0 L21.0 13.5 L22.5 14.3 L24.0 13.5 L22.5 16.0 Z M22.5 16.0 L25.2 15.2 L24.3 16.6 L25.2 18.0 L22.5 16.0 Z M22.5 16.0 L19.8 15.2 L20.7 16.6 L19.8 18.0 L22.5 16.0 Z M22.5 16.0 V20.8';
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="2" y1="16" x2="30" y2="16" stroke-width="${Math.max(0.95, sw * 0.5)}" />
          <path d="${shield}" stroke-width="${Math.max(0.85, sw * 0.45)}" />
          <path d="${lily}" stroke-width="${Math.max(0.85, sw * 0.45)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <line x1="2.6" y1="16" x2="29.4" y2="16" stroke="#FFFFFF" stroke-width="1.0" />
          <path d="${shield}" fill="#FFFFFF" />
          <path d="${lily}" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="0.9" />
        </g>`;
      }
      return `${badge}<defs><clipPath id="wimoji-flag-ca-sk-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-ca-sk-clip)">
        <rect x="${FLAG_X}" y="${FLAG_Y}" width="${FLAG_W}" height="10.0" fill="${d ? c.primary : '#006A4E'}" />
        <rect x="${FLAG_X}" y="16.0" width="${FLAG_W}" height="10.0" fill="${d ? c.secondary : '#F7D117'}" />
        <path d="${shield}" fill="${d ? c.primary : '#006A4E'}" stroke="#F7D117" stroke-width="0.45" />
        <rect x="5.3" y="8.3" width="5.2" height="2.0" fill="${d ? c.secondary : '#F7D117'}" />
        <line x1="6.3" y1="9.3" x2="9.5" y2="9.3" stroke="#D80621" stroke-width="0.9" />
        <path d="${lily}" fill="#EF4444" stroke="#15803D" stroke-width="0.7" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.45)}`;
    },
  },

  // 13. Yukon (CA-YT)
  {
    id: 'flag-ca-yt',
    char: buildSubdivisionTagChar('cayt'),
    name: 'Flag: Yukon',
    unicodeHex: buildSubdivisionUnicodeHex('cayt'),
    category: 'extras-unicode',
    tags: ['flag', 'yukon', 'ca-yt', 'canada', 'territory', 'subdivision', 'non-rgi', 'extras-unicode'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#009944', fillSecondary: '#005EB8', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const shield = 'M13.2 12.2 H18.8 V16.4 C18.8 18.8 16.0 20.4 16.0 20.4 C16.0 20.4 13.2 18.8 13.2 16.4 Z';
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect ${FLAG_RECT_ATTRS} />
          <line x1="10" y1="6" x2="10" y2="26" stroke-width="${Math.max(1, sw * 0.5)}" />
          <line x1="22" y1="6" x2="22" y2="26" stroke-width="${Math.max(1, sw * 0.5)}" />
          <path d="${shield}" stroke-width="${Math.max(0.9, sw * 0.45)}" />
          <circle cx="16" cy="10.4" r="1.2" stroke-width="${Math.max(0.8, sw * 0.4)}" />
        </g>`;
      }
      if (s) {
        return `${badge}<g>
          <rect ${FLAG_RECT_ATTRS} fill="${c.primary}" />
          <rect x="10.0" y="${FLAG_Y + 0.6}" width="12.0" height="${FLAG_H - 1.2}" fill="#FFFFFF" />
          <path d="${shield}" fill="${c.primary}" />
          <circle cx="16" cy="10.4" r="1.2" fill="${c.primary}" />
        </g>`;
      }
      return `${badge}<defs><clipPath id="wimoji-flag-ca-yt-clip"><rect ${FLAG_RECT_ATTRS} /></clipPath></defs>
      <g clip-path="url(#wimoji-flag-ca-yt-clip)">
        <rect x="${FLAG_X}" y="${FLAG_Y}" width="8.0" height="${FLAG_H}" fill="${d ? c.primary : '#009944'}" />
        <rect x="10.0" y="${FLAG_Y}" width="12.0" height="${FLAG_H}" fill="#FFFFFF" />
        <rect x="22.0" y="${FLAG_Y}" width="8.0" height="${FLAG_H}" fill="${d ? c.secondary : '#005EB8'}" />
        <!-- Crest & Wreath -->
        <path d="M12.4 19.8 C11.4 17.5 11.4 14.5 12.6 12.6 M19.6 19.8 C20.6 17.5 20.6 14.5 19.4 12.6" stroke="#DB2777" stroke-width="1.1" fill="none" stroke-linecap="round" />
        <circle cx="16" cy="10.3" r="1.2" fill="#78350F" />
        <path d="${shield}" fill="${d ? c.secondary : '#005EB8'}" stroke="#FACC15" stroke-width="0.55" />
        <rect x="13.3" y="12.3" width="5.4" height="2.0" fill="#FFFFFF" />
        <path d="M16 12.3 V14.3 M13.3 13.3 H18.7" stroke="#D80621" stroke-width="0.85" />
        <polygon points="14.2,19.4 16.0,15.6 17.8,19.4" fill="#D80621" />
      </g>
      ${flagFrameBorder(d ? c.stroke : '#94A3B8', 0.5)}`;
    },
  },
];
