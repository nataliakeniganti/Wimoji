import { WimojiIconDef } from '../../types/wimoji';
import { resolveColors, getBadgeMarkup } from './svgHelpers';

export const classicalSacredMarksIcons: WimojiIconDef[] = [
  {
    id: 'ballot-box',
    char: '☐',
    name: 'Ballot Box',
    unicodeHex: 'U+2610',
    category: 'symbols',
    tags: ['checkbox', 'ballot', 'box', 'square', 'empty', 'check', 'vote', '☐'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FFFFFF', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="5" y="5" width="22" height="22" rx="3.5" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="5" width="22" height="22" rx="3.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.8" />
      </g>`;
    },
  },
  {
    id: 'ballot-box-with-x',
    char: '☒',
    name: 'Ballot Box with X',
    unicodeHex: 'U+2612',
    category: 'symbols',
    tags: ['checkbox', 'ballot', 'box', 'x', 'cross', 'checked', 'vote', 'cancel', '☒'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#FFFFFF', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="5" y="5" width="22" height="22" rx="3.5" />
          <line x1="9" y1="9" x2="23" y2="23" />
          <line x1="23" y1="9" x2="9" y2="23" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="5" y="5" width="22" height="22" rx="3.5" fill="${c.secondary}" stroke="${c.stroke}" stroke-width="1.8" />
        <line x1="10" y1="10" x2="22" y2="22" stroke="${c.primary}" stroke-width="2.5" />
        <line x1="22" y1="10" x2="10" y2="22" stroke="${c.primary}" stroke-width="2.5" />
      </g>`;
    },
  },
  {
    id: 'saltire',
    char: '☓',
    name: 'Saltire',
    unicodeHex: 'U+2613',
    category: 'symbols',
    tags: ['saltire', 'st andrew', 'cross', 'diagonal', 'x', 'mark', '☓'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.style === 'outline' ? opts.strokeWidth : 3}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <line x1="6" y1="6" x2="26" y2="26" />
        <line x1="26" y1="6" x2="6" y2="26" />
      </g>`;
    },
  },
  {
    id: 'white-shogi-piece',
    char: '☖',
    name: 'White Shogi Piece',
    unicodeHex: 'U+2616',
    category: 'shapes-suits',
    tags: ['shogi', 'piece', 'japanese chess', 'game', 'board', 'white', '☖'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FFFFFF', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <polygon points="16,3 25,10 23,28 9,28 7,10" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <polygon points="16,3 25,10 23,28 9,28 7,10" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.5" />
      </g>`;
    },
  },
  {
    id: 'black-shogi-piece',
    char: '☗',
    name: 'Black Shogi Piece',
    unicodeHex: 'U+2617',
    category: 'shapes-suits',
    tags: ['shogi', 'piece', 'japanese chess', 'game', 'board', 'black', '☗'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0F172A', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="${c.stroke}">
          <polygon points="16,3 25,10 23,28 9,28 7,10" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <polygon points="16,3 25,10 23,28 9,28 7,10" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.5" />
      </g>`;
    },
  },
  {
    id: 'hedera-leaf',
    char: '☙',
    name: 'Reversed Rotated Floral Heart Bullet',
    unicodeHex: 'U+2619',
    category: 'symbols',
    tags: ['hedera', 'ivy', 'leaf', 'floral', 'bullet', 'heart', 'ornament', 'flourish', '☙'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#10B981', fillSecondary: '#059669', stroke: '#064E3B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-hedera-clip-${opts.style}`;

      // Left-pointing heart-shaped ivy leaf (Aldus hedera) with curling calligraphic stem to the right
      const leafPath = 'M3.4 16.0 C7.2 14.6 9.6 7.0 14.6 6.8 C18.2 6.6 19.6 9.8 18.6 12.8 C17.8 14.8 16.2 15.6 14.8 16.0 C16.2 16.4 17.8 17.2 18.6 19.2 C19.6 22.2 18.2 25.4 14.6 25.2 C9.6 25.0 7.2 17.4 3.4 16.0 Z';
      const veinsPath = 'M14.8 16.0 H6.2 M11.6 16.0 Q12.8 12.2 14.8 10.6 M11.6 16.0 Q12.8 19.8 14.8 21.4';
      const stemSpiral = 'M14.8 16.0 C18.2 16.0 20.6 11.4 24.4 11.4 C27.2 11.4 28.8 13.8 28.2 16.6 C27.6 19.0 24.6 19.8 23.0 18.2 C22.0 17.1 22.6 15.2 24.4 15.2';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${leafPath}" />
          <path d="${veinsPath}" stroke-width="${fine}" />
          <path d="${stemSpiral}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${leafPath}" fill="${c.primary}" />
          <path d="${veinsPath}" stroke="#FFFFFF" stroke-width="1.05" fill="none" />
          <path d="${stemSpiral}" stroke="${c.primary}" stroke-width="2.1" fill="none" />
        </g>`;
      }

      const leafFill = c.primary;
      const lowerShade = isDuotone ? c.primary : c.secondary;
      const veinCol = isDuotone ? c.stroke : '#065F46';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${leafPath}" />
          </clipPath>
        </defs>
        <!-- Curling Calligraphic Hedera Stem -->
        <path d="${stemSpiral}" stroke="${c.stroke}" stroke-width="2.0" fill="none" />
        <!-- Left-Pointing Floral Heart Leaf -->
        <path d="${leafPath}" fill="${leafFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <rect x="3" y="16.0" width="17" height="10" fill="${lowerShade}" opacity="${isDuotone ? '0.2' : '0.45'}" />
          <path d="M5.4 14.8 C8.8 12.6 11.2 8.2 15.2 8.0" stroke="#6EE7B7" stroke-width="1.1" fill="none" opacity="${isDuotone ? '0.35' : '0.65'}" />
        </g>
        <path d="${leafPath}" fill="none" stroke="${c.stroke}" stroke-width="1.0" />
        <!-- Delicate Leaf Midrib & Lobe Veins -->
        <path d="${veinsPath}" stroke="${veinCol}" stroke-width="0.95" fill="none" opacity="0.85" />
      </g>`;
    },
  },
  {
    id: 'caution-sign',
    char: '☡',
    name: 'Caution Sign',
    unicodeHex: 'U+2621',
    category: 'warnings',
    tags: ['caution', 'warning', 'danger', 'hazard', 'safety', 'alert', 'notice', '☡'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#0F172A', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <polygon points="16,3 29,27 3,27" />
          <line x1="16" y1="11" x2="16" y2="19" stroke-width="${opts.strokeWidth + 0.5}" />
          <circle cx="16" cy="23" r="1.5" fill="${c.stroke}" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <polygon points="16,3 29,27 3,27" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.4" />
        <line x1="16" y1="11" x2="16" y2="19" stroke="${c.secondary}" stroke-width="2.5" />
        <circle cx="16" cy="23" r="1.5" fill="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'caduceus',
    char: '☤',
    name: 'Caduceus',
    unicodeHex: 'U+2624',
    category: 'symbols',
    tags: ['caduceus', 'hermes', 'medicine', 'snakes', 'staff', 'healing', 'wings', 'health', '☤'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? Math.max(1.4, sw * 0.8) : 1.6}" fill="none">
          <path d="M16 9.5v15" stroke-width="${o ? sw : 1.9}" />
          <circle cx="16" cy="8.5" r="1.3" fill="${o ? 'none' : ink}" />
          <path d="M10 10.5c2.2 0 4.5 1.5 6 1.5s3.8-1.5 6-1.5" />
          <path d="M11.5 14c3.5-1.5 7.5 2 7.5 4s-3.5 2.5-7 1.2M20.5 14c-3.5-1.5-7.5 2-7.5 4s3.5 2.5 7 1.2" />
          <path d="M12.5 20.5c2.8-.8 6 1.4 6 2.8s-2.8 1.8-5.5.6M19.5 20.5c-2.8-.8-6 1.4-6 2.8s2.8 1.8 5.5.6" />
        </g>
      </g>`;
    },
  },
  {
    id: 'ankh',
    char: '☥',
    name: 'Ankh',
    unicodeHex: 'U+2625',
    category: 'symbols',
    tags: ['ankh', 'egypt', 'life', 'cross', 'coptic', 'immortality', 'sacred', '☥'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? sw : 2}" fill="none">
          <ellipse cx="16" cy="11.5" rx="3.2" ry="4" />
          <path d="M16 15.5v9M10.5 18.2h11" />
        </g>
      </g>`;
    },
  },
  {
    id: 'chi-rho',
    char: '☧',
    name: 'Chi Rho',
    unicodeHex: 'U+2627',
    category: 'symbols',
    tags: ['chi rho', 'christian', 'constantine', 'christogram', 'labarum', 'cross', '☧'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? sw : 2}" fill="none">
          <path d="M16 7.5v17" />
          <path d="M16 7.5h3.2a3.2 3.2 0 0 1 0 6.4H16" />
          <path d="M10.5 12.5l11 9M21.5 12.5l-11 9" />
        </g>
      </g>`;
    },
  },
  {
    id: 'cross-of-lorraine',
    char: '☨',
    name: 'Cross of Lorraine',
    unicodeHex: 'U+2628',
    category: 'symbols',
    tags: ['cross of lorraine', 'patriarchal cross', 'france', 'heraldry', 'cross', '☨'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? sw + 0.2 : 2.3}" fill="none">
          <path d="M16 7.5v17M12 11.2h8M10.5 16.5h11" />
        </g>
      </g>`;
    },
  },
  {
    id: 'cross-of-jerusalem',
    char: '☩',
    name: 'Cross of Jerusalem',
    unicodeHex: 'U+2629',
    category: 'symbols',
    tags: ['cross of jerusalem', 'crusaders cross', 'five fold cross', 'cross', 'potent', '☩'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? sw : 2}" fill="none">
          <path d="M16 8.5v15M8.5 16h15" />
          <path d="M13 8.5h6M13 23.5h6M8.5 13v6M23.5 13v6" />
        </g>
      </g>`;
    },
  },
  {
    id: 'farsi-symbol',
    char: '☫',
    name: 'Farsi Symbol',
    unicodeHex: 'U+262B',
    category: 'symbols',
    tags: ['farsi symbol', 'iran emblem', 'allah', 'crescent', 'sword', 'emblem', '☫'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? Math.max(1.4, sw * 0.85) : 1.8}" fill="none">
          <path d="M16 8v15.5" stroke-width="${o ? sw : 2.1}" />
          <path d="M12.5 9.5c-3 3.8-3.5 9 0 12.5M19.5 9.5c3 3.8 3.5 9 0 12.5" />
          <path d="M14 13c-1.5 2.2-1.5 5.2 0 7.5M18 13c1.5 2.2 1.5 5.2 0 7.5" />
        </g>
      </g>`;
    },
  },
  {
    id: 'khanda',
    char: '☬',
    name: 'Khanda',
    unicodeHex: 'U+262C',
    category: 'symbols',
    tags: ['khanda', 'sikh', 'sikhism', 'sword', 'chakkar', 'kirpan', 'faith', '☬'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? Math.max(1.4, sw * 0.85) : 1.8}" fill="none">
          <path d="M16 7.5v17M13.5 22.5h5" stroke-width="${o ? sw : 2}" />
          <circle cx="16" cy="15.5" r="3.6" />
          <path d="M10 10c-2.2 3.8-2.2 9 2.2 12.5M22 10c2.2 3.8 2.2 9-2.2 12.5" />
        </g>
      </g>`;
    },
  },
  {
    id: 'hammer-and-sickle',
    char: '☭',
    name: 'Hammer and Sickle',
    unicodeHex: 'U+262D',
    category: 'symbols',
    tags: ['hammer and sickle', 'communism', 'soviet', 'ussr', 'worker', 'farmer', 'tool', '☭'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? sw : 2}" fill="none">
          <path d="M9.5 22.5L20 12" />
          <rect x="18.5" y="9" width="4.5" height="3" rx="0.6" transform="rotate(-45 20.75 10.5)" fill="${o ? 'none' : ink}" stroke-width="${o ? Math.max(1.4, sw * 0.85) : 1}" />
          <path d="M10.5 19.5c4.5-6 9.5-5 11.2-1.2s-1.8 6.5-6.8 3.8l-2.8 2.2" />
        </g>
      </g>`;
    },
  },
];
