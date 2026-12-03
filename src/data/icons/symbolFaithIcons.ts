import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const symbolFaithIcons: WimojiIconDef[] = [
  {
    id: 'peace',
    char: '☮',
    name: 'Peace Symbol',
    unicodeHex: 'U+262E',
    category: 'symbols',
    tags: ['peace', 'harmony', 'hippie', 'love', 'anti-war', 'tranquility'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#7C3AED', stroke: '#5B21B6' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? sw : 2}" fill="none">
          <circle cx="16" cy="16" r="8" />
          <path d="M16 8v16" />
          <path d="M16 16l-5.6 5.6M16 16l5.6 5.6" />
        </g>
      </g>`;
    },
  },
  {
    id: 'yin-yang',
    char: '☯',
    name: 'Yin Yang',
    unicodeHex: 'U+262F',
    category: 'symbols',
    tags: ['yin yang', 'taoism', 'balance', 'zen', 'harmony', 'philosophy', 'dualism'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#7C3AED', fillSecondary: '#FFFFFF', stroke: '#5B21B6' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const light = d ? c.secondary : '#FFFFFF';
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="3" y="3" width="26" height="26" rx="6" />
          <circle cx="16" cy="16" r="8" />
          <path d="M16 8a4 4 0 0 1 0 8 4 4 0 0 0 0 8" />
          <circle cx="16" cy="12" r="1.1" fill="${c.stroke}" />
          <circle cx="16" cy="20" r="1.1" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <circle cx="16" cy="16" r="8.2" fill="${c.primary}" stroke="${light}" stroke-width="1.2" />
        <path d="M16 7.8a8.2 8.2 0 0 0 0 16.4 4.1 4.1 0 0 1 0-8.2 4.1 4.1 0 0 0 0-8.2z" fill="${light}" />
        <circle cx="16" cy="11.9" r="1.4" fill="${light}" />
        <circle cx="16" cy="20.1" r="1.4" fill="${c.primary}" />
      </g>`;
    },
  },
  {
    id: 'wheel-of-dharma',
    char: '☸',
    name: 'Wheel of Dharma',
    unicodeHex: 'U+2638',
    category: 'symbols',
    tags: ['dharma', 'wheel', 'buddhism', 'spiritual', 'enlightenment', 'noble path'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#7C3AED', stroke: '#5B21B6' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? Math.max(1.4, sw * 0.8) : 1.7}" fill="none">
          <circle cx="16" cy="16" r="7" />
          <circle cx="16" cy="16" r="2.2" />
          <path d="M16 7.2v6.6M16 18.2v6.6M7.2 16h6.6M18.2 16h6.6" />
          <path d="M9.8 9.8l4.6 4.6M17.6 17.6l4.6 4.6M9.8 22.2l4.6-4.6M17.6 14.4l4.6-4.6" />
        </g>
      </g>`;
    },
  },
  {
    id: 'orthodox-cross',
    char: '☦',
    name: 'Orthodox Cross',
    unicodeHex: 'U+2626',
    category: 'symbols',
    tags: ['orthodox', 'cross', 'christian', 'church', 'faith', 'religion'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#7C3AED', stroke: '#5B21B6' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? sw + 0.2 : 2.2}" fill="none">
          <path d="M16 7.5v17" />
          <path d="M13 10.5h6" />
          <path d="M10.5 14h11" />
          <path d="M13 19.5l6 2.2" />
        </g>
      </g>`;
    },
  },
  {
    id: 'star-and-crescent',
    char: '☪',
    name: 'Star and Crescent',
    unicodeHex: 'U+262A',
    category: 'symbols',
    tags: ['crescent', 'star', 'islam', 'muslim', 'moon', 'faith', 'religion'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#7C3AED', stroke: '#5B21B6' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      const crescent = 'M19.5 9.5A7.2 7.2 0 1 0 19.5 22.5A5.8 5.8 0 1 1 19.5 9.5z';
      const star = 'M21 13.5l.8 1.8 1.9.3-1.4 1.3.3 1.9-1.6-1-1.6 1 .3-1.9-1.4-1.3 1.9-.3z';
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g fill="${o ? 'none' : ink}" stroke="${o ? ink : 'none'}" stroke-width="${o ? Math.max(1.4, sw * 0.8) : 0}">
          <path d="${crescent}" />
          <path d="${star}" />
        </g>
      </g>`;
    },
  },
  {
    id: 'fleur-de-lis',
    char: '⚜',
    name: 'Fleur-de-lis',
    unicodeHex: 'U+269C',
    category: 'symbols',
    tags: ['fleur-de-lis', 'scout', 'lily', 'royal', 'french', 'heraldry', 'emblem', '⚜'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#F59E0B',
        fillSecondary: '#FDE047',
        stroke: '#B45309',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Symmetric heraldic Fleur-de-lis components
      const centerPetal = 'M16.0 3.4 C13.2 8.2 12.7 13.6 14.3 18.6 H17.7 C19.3 13.6 18.8 8.2 16.0 3.4 Z';
      const leftPetal = 'M14.3 18.6 C13.2 14.8 10.6 12.4 7.6 12.8 C5.0 13.2 4.6 16.4 6.6 17.6 C7.8 18.4 9.0 17.6 8.6 16.2 C8.2 15.0 9.6 14.6 10.8 16.0 C11.8 17.2 12.2 18.0 12.6 18.6 Z';
      const rightPetal = 'M17.7 18.6 C18.8 14.8 21.4 12.4 24.4 12.8 C27.0 13.2 27.4 16.4 25.4 17.6 C24.2 18.4 23.0 17.6 23.4 16.2 C23.8 15.0 22.4 14.6 21.2 16.0 C20.2 17.2 19.8 18.0 19.4 18.6 Z';
      const lowerBase = 'M14.2 20.8 C13.8 23.4 12.2 25.0 10.4 25.4 C12.4 26.8 14.8 26.6 16.0 28.6 C17.2 26.6 19.6 26.8 21.6 25.4 C19.8 25.0 18.2 23.4 17.8 20.8 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${centerPetal}" />
          <path d="${leftPetal}" />
          <path d="${rightPetal}" />
          <rect x="10.0" y="18.4" width="12.0" height="2.4" rx="1.0" />
          <path d="${lowerBase}" />
          <line x1="16.0" y1="7.4" x2="16.0" y2="16.2" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${centerPetal}" fill="${c.primary}" />
          <path d="${leftPetal}" fill="${c.primary}" />
          <path d="${rightPetal}" fill="${c.primary}" />
          <path d="${lowerBase}" fill="${c.primary}" />
          <rect x="10.0" y="18.4" width="12.0" height="2.4" rx="1.0" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <line x1="16.0" y1="7.6" x2="16.0" y2="16.2" stroke="#FFFFFF" stroke-width="0.9" />
        </g>`;
      }

      const mainGold = c.primary;
      const highlightGold = isDuotone ? c.secondary : c.secondary;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Symmetrical Heraldic Petals & Lower Base -->
        <path d="${leftPetal}" fill="${mainGold}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.9" />
        <path d="${rightPetal}" fill="${mainGold}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.9" />
        <path d="${lowerBase}" fill="${mainGold}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.9" />
        <path d="${centerPetal}" fill="${mainGold}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Center Spear Ridge Highlight -->
        <path d="M16.0 5.6 L14.8 14.0 L16.0 17.6 Z" fill="${highlightGold}" opacity="0.65" />

        <!-- Cinching Heraldic Tie Bar -->
        <rect x="10.0" y="18.4" width="12.0" height="2.4" rx="1.1" fill="${highlightGold}" stroke="${c.stroke}" stroke-width="0.9" />
      </g>`;
    },
  },
  {
    id: 'rod-of-asclepius',
    char: '⚕',
    name: 'Medical Symbol',
    unicodeHex: 'U+2695',
    category: 'symbols',
    tags: ['medical', 'doctor', 'hospital', 'medicine', 'snake', 'staff', 'health'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#10B981', fillSecondary: '#3B82F6', stroke: '#059669' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth + 0.4}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M16 4v24" stroke-width="${opts.strokeWidth + 1}" />
        <circle cx="16" cy="4" r="1.5" fill="${stroke}" />
        <path d="M16 8c4 1 5 3 2 5s-6 2-3 5 7 2 3 5-4 1-2 3" stroke="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'balance-scale',
    char: '⚖',
    name: 'Balance Scale',
    unicodeHex: 'U+2696',
    category: 'symbols',
    tags: ['scale', 'balance', 'justice', 'court', 'law', 'legal', 'equality'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M16 6v21M11 27h10" />
        <path d="M7 10h18" />
        <circle cx="16" cy="6" r="1.5" fill="${stroke}" />
        <path d="M7 10L4 18h6L7 10z" />
        <path d="M25 10l-3 8h6l-3-8z" />
      </g>`;
    },
  },
  {
    id: 'atom',
    char: '⚛',
    name: 'Atom Symbol',
    unicodeHex: 'U+269B',
    category: 'symbols',
    tags: ['atom', 'science', 'physics', 'nuclear', 'quantum', 'chemistry', 'react'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#7C3AED', stroke: '#5B21B6' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? Math.max(1.3, sw * 0.75) : 1.6}" fill="none">
          <circle cx="16" cy="16" r="1.8" fill="${ink}" stroke="none" />
          <ellipse cx="16" cy="16" rx="9" ry="3.3" />
          <ellipse cx="16" cy="16" rx="9" ry="3.3" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="9" ry="3.3" transform="rotate(120 16 16)" />
        </g>
      </g>`;
    },
  },
  {
    id: 'female-sign',
    char: '♀',
    name: 'Female Sign',
    unicodeHex: 'U+2640',
    category: 'symbols',
    tags: ['female', 'woman', 'gender', 'venus', 'sign', 'biology'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EC4899', stroke: '#DB2777' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? sw + 0.2 : 2.3}" fill="none">
          <circle cx="16" cy="13" r="5" />
          <path d="M16 18v6.5M13 21.8h6" />
        </g>
      </g>`;
    },
  },
  {
    id: 'male-sign',
    char: '♂',
    name: 'Male Sign',
    unicodeHex: 'U+2642',
    category: 'symbols',
    tags: ['male', 'man', 'gender', 'mars', 'sign', 'biology'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? sw + 0.2 : 2.3}" fill="none">
          <circle cx="13.5" cy="18.5" r="4.8" />
          <path d="M17 15l5.5-5.5" />
          <path d="M17.5 9.5h5v5" />
        </g>
      </g>`;
    },
  },
  {
    id: 'shinto-shrine',
    char: '⛩',
    name: 'Shinto Shrine',
    unicodeHex: 'U+26E9',
    category: 'symbols',
    tags: ['shinto', 'shrine', 'torii', 'japan', 'gate', 'sacred', 'temple'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#1E293B', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}" fill="none">
          <path d="M4 8c8-2 16-2 24 0" />
          <path d="M6 12h20" />
          <path d="M10 8v18M22 8v18" />
          <path d="M16 8v4" />
        </g>`;
      }
      return `${badge}<g stroke="${c.primary}" stroke-width="${opts.strokeWidth + 0.8}" stroke-linecap="round" fill="none">
        <path d="M4 8c8-2 16-2 24 0" stroke-width="${opts.strokeWidth + 1.2}" />
        <path d="M7 12h18" stroke-width="${opts.strokeWidth + 0.5}" />
        <path d="M10 8v18M22 8v18" stroke-width="${opts.strokeWidth + 1.2}" />
        <path d="M16 8v4" />
      </g>`;
    },
  },
  {
    id: 'circled-cross-pommee',
    char: '🕀',
    name: 'Circled Cross Pommee',
    unicodeHex: 'U+1F540',
    category: 'symbols',
    tags: ['circled cross pommee', 'cross', 'circle', 'faith', 'christian', 'symbol', 'religion', '🕀'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#8B5CF6', fillSecondary: '#C4B5FD', stroke: '#6D28D9' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <circle cx="16" cy="16" r="12" />
        <line x1="16" y1="9" x2="16" y2="23" />
        <line x1="9" y1="16" x2="23" y2="16" />
        <circle cx="16" cy="8.5" r="1.8" fill="${opts.style === 'color' ? c.primary : c.stroke}" />
        <circle cx="16" cy="23.5" r="1.8" fill="${opts.style === 'color' ? c.primary : c.stroke}" />
        <circle cx="8.5" cy="16" r="1.8" fill="${opts.style === 'color' ? c.primary : c.stroke}" />
        <circle cx="23.5" cy="16" r="1.8" fill="${opts.style === 'color' ? c.primary : c.stroke}" />
      </g>`;
    },
  },
  {
    id: 'cross-pommee-with-half-circle-below',
    char: '🕁',
    name: 'Cross Pommee with Half-Circle Below',
    unicodeHex: 'U+1F541',
    category: 'symbols',
    tags: ['cross pommee with half-circle below', 'cross', 'pommee', 'cradle', 'faith', 'religion', 'symbol', '🕁'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#8B5CF6', stroke: '#6D28D9' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M7 23a9 9 0 0 0 18 0" stroke-width="${opts.strokeWidth + 0.5}" />
        <line x1="16" y1="23" x2="16" y2="7.5" />
        <line x1="9" y1="13" x2="23" y2="13" />
        <circle cx="16" cy="7" r="1.8" fill="${opts.style === 'color' ? c.primary : c.stroke}" />
        <circle cx="8.5" cy="13" r="1.8" fill="${opts.style === 'color' ? c.primary : c.stroke}" />
        <circle cx="23.5" cy="13" r="1.8" fill="${opts.style === 'color' ? c.primary : c.stroke}" />
      </g>`;
    },
  },
  {
    id: 'cross-pommee',
    char: '🕂',
    name: 'Cross Pommee',
    unicodeHex: 'U+1F542',
    category: 'symbols',
    tags: ['cross pommee', 'cross', 'pommee', 'heraldry', 'faith', 'christian', 'religion', 'symbol', '🕂'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#8B5CF6', stroke: '#6D28D9' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth + 0.5}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <line x1="16" y1="6.5" x2="16" y2="25.5" />
        <line x1="6.5" y1="16" x2="25.5" y2="16" />
        <circle cx="16" cy="6" r="2.3" fill="${opts.style === 'color' ? c.primary : c.stroke}" />
        <circle cx="16" cy="26" r="2.3" fill="${opts.style === 'color' ? c.primary : c.stroke}" />
        <circle cx="6" cy="16" r="2.3" fill="${opts.style === 'color' ? c.primary : c.stroke}" />
        <circle cx="26" cy="16" r="2.3" fill="${opts.style === 'color' ? c.primary : c.stroke}" />
      </g>`;
    },
  },
  {
    id: 'white-latin-cross',
    char: '🕆',
    name: 'White Latin Cross',
    unicodeHex: 'U+1F546',
    category: 'symbols',
    tags: ['white latin cross', 'cross', 'christian', 'faith', 'church', 'jesus', 'hollow', 'religion', '🕆'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FFFFFF', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<path d="M12 4h8v7h7v7h-7v10h-8V18H5v-7h7z" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linejoin="round" fill="none" />`;
      }
      return `${badge}<path d="M12 4h8v7h7v7h-7v10h-8V18H5v-7h7z" fill="#FFFFFF" stroke="${c.stroke}" stroke-width="1.5" stroke-linejoin="round" />`;
    },
  },
  {
    id: 'heavy-latin-cross',
    char: '🕇',
    name: 'Heavy Latin Cross',
    unicodeHex: 'U+1F547',
    category: 'symbols',
    tags: ['heavy latin cross', 'cross', 'bold', 'christian', 'faith', 'church', 'solid', 'religion', '🕇'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#1E293B', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<path d="M11 3h10v8h8v8h-8v11H11V19H3v-8h8z" fill="${c.stroke}" stroke="${c.stroke}" stroke-linejoin="round" />`;
      }
      return `${badge}<path d="M11 3h10v8h8v8h-8v11H11V19H3v-8h8z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1" stroke-linejoin="round" />`;
    },
  },
  {
    id: 'celtic-cross',
    char: '🕈',
    name: 'Celtic Cross',
    unicodeHex: 'U+1F548',
    category: 'symbols',
    tags: ['celtic cross', 'cross', 'celtic', 'ireland', 'scotland', 'nimbus', 'faith', 'christian', 'religion', '🕈'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#10B981', stroke: '#059669' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Nimbus Ring -->
          <circle cx="16" cy="12" r="6" />
          <!-- Cross Arms -->
          <path d="M13.5 3h5v26h-5z" />
          <path d="M4 9.5h24v5H4z" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <circle cx="16" cy="12" r="6.2" fill="none" stroke="${c.primary}" stroke-width="2" />
        <rect x="13.5" y="3" width="5" height="26" rx="0.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1" />
        <rect x="4" y="9.5" width="24" height="5" rx="0.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1" />
      </g>`;
    },
  },
  {
    id: 'bowl-of-hygieia',
    char: '🕏',
    name: 'Bowl of Hygieia',
    unicodeHex: 'U+1F54F',
    category: 'symbols',
    tags: ['bowl of hygieia', 'pharmacy', 'medicine', 'hygieia', 'chalice', 'serpent', 'snake', 'health', 'healing', 'rx', '🕏'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#10B981', fillSecondary: '#059669', stroke: '#047857' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Chalice / Goblet Bowl -->
          <path d="M8 8h16c0 6-3.5 9-8 9s-8-3-8-9z" />
          <line x1="16" y1="17" x2="16" y2="26" />
          <line x1="10" y1="26" x2="22" y2="26" />
          <!-- Serpent coiled on stem arching over bowl -->
          <path d="M13 25c3-1 4-3 2-5s-3-2-1-5c1.2-1.8 3.5-3 5-3 1.8 0 2.5 1 2 2-.5 1-2 1-2 0" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Gold / Emerald Chalice -->
        <path d="M8 8h16c0 6-3.5 9-8 9s-8-3-8-9z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <line x1="16" y1="17" x2="16" y2="26" stroke="${c.stroke}" stroke-width="2.5" />
        <line x1="10" y1="26" x2="22" y2="26" stroke="${c.stroke}" stroke-width="2.5" />
        <!-- Serpent coiled on stem drinking from bowl -->
        <path d="M13 25c3-1 4-3 2-5s-3-2-1-5c1.2-1.8 3.5-3 5-3 1.8 0 2.5 1 2 2-.5 1-2 1-2 0" stroke="#F59E0B" stroke-width="2" fill="none" />
      </g>`;
    },
  },
];