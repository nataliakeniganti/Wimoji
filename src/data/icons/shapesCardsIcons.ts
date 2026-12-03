import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const shapesCardsIcons: WimojiIconDef[] = [
  {
    id: 'red-large-square',
    char: '🟥',
    name: 'Red Large Square',
    unicodeHex: 'U+1F7E5',
    category: 'shapes-suits',
    tags: ['square', 'red', 'large', 'geometric', 'shape', 'box'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#EA580C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<rect x="4" y="4" width="24" height="24" rx="3" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />`;
    },
  },
  {
    id: 'blue-large-square',
    char: '🟦',
    name: 'Blue Large Square',
    unicodeHex: 'U+1F7E6',
    category: 'shapes-suits',
    tags: ['square', 'blue', 'large', 'geometric', 'shape', 'box'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#2563EB' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<rect x="4" y="4" width="24" height="24" rx="3" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />`;
    },
  },
  {
    id: 'orange-large-square',
    char: '🟧',
    name: 'Orange Large Square',
    unicodeHex: 'U+1F7E7',
    category: 'shapes-suits',
    tags: ['square', 'orange', 'large', 'geometric', 'shape', 'box'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F97316', stroke: '#C2410C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<rect x="4" y="4" width="24" height="24" rx="3" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />`;
    },
  },
  {
    id: 'yellow-large-square',
    char: '🟨',
    name: 'Yellow Large Square',
    unicodeHex: 'U+1F7E8',
    category: 'shapes-suits',
    tags: ['square', 'yellow', 'large', 'geometric', 'shape', 'box'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FBBF24', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<rect x="4" y="4" width="24" height="24" rx="3" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />`;
    },
  },
  {
    id: 'green-large-square',
    char: '🟩',
    name: 'Green Large Square',
    unicodeHex: 'U+1F7E9',
    category: 'shapes-suits',
    tags: ['square', 'green', 'large', 'geometric', 'shape', 'box'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#22C55E', stroke: '#16A34A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<rect x="4" y="4" width="24" height="24" rx="3" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />`;
    },
  },
  {
    id: 'purple-large-square',
    char: '🟪',
    name: 'Purple Large Square',
    unicodeHex: 'U+1F7EA',
    category: 'shapes-suits',
    tags: ['square', 'purple', 'large', 'geometric', 'shape', 'box'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#A855F7', stroke: '#9333EA' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<rect x="4" y="4" width="24" height="24" rx="3" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />`;
    },
  },
  {
    id: 'brown-large-square',
    char: '🟫',
    name: 'Brown Large Square',
    unicodeHex: 'U+1F7EB',
    category: 'shapes-suits',
    tags: ['square', 'brown', 'large', 'geometric', 'shape', 'box'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#92400E', stroke: '#78350F' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<rect x="4" y="4" width="24" height="24" rx="3" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />`;
    },
  },
  {
    id: 'black-large-square',
    char: '⬛',
    name: 'Black Large Square',
    unicodeHex: 'U+2B1B',
    category: 'shapes-suits',
    tags: ['square', 'black', 'large', 'geometric', 'shape', 'box', 'dark'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#1E293B', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<rect x="4" y="4" width="24" height="24" rx="3" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />`;
    },
  },
  {
    id: 'white-large-square',
    char: '⬜',
    name: 'White Large Square',
    unicodeHex: 'U+2B1C',
    category: 'shapes-suits',
    tags: ['square', 'white', 'large', 'geometric', 'shape', 'box', 'light'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F8FAFC', stroke: '#94A3B8' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<rect x="4" y="4" width="24" height="24" rx="3" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" stroke="#94A3B8" stroke-width="1.2" />`;
    },
  },
  {
    id: 'red-circle',
    char: '🔴',
    name: 'Red Circle',
    unicodeHex: 'U+1F534',
    category: 'shapes-suits',
    tags: ['circle', 'red', 'round', 'solid', 'dot'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#EA580C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<circle cx="16" cy="16" r="10" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<circle cx="16" cy="16" r="10.5" fill="${c.primary}" />`;
    },
  },
  {
    id: 'orange-circle',
    char: '🟠',
    name: 'Orange Circle',
    unicodeHex: 'U+1F7E0',
    category: 'shapes-suits',
    tags: ['circle', 'orange', 'round', 'solid', 'dot'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F97316', stroke: '#EA580C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<circle cx="16" cy="16" r="10" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<circle cx="16" cy="16" r="10.5" fill="${c.primary}" />`;
    },
  },
  {
    id: 'yellow-circle',
    char: '🟡',
    name: 'Yellow Circle',
    unicodeHex: 'U+1F7E1',
    category: 'shapes-suits',
    tags: ['circle', 'yellow', 'round', 'solid', 'dot'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FBBF24', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<circle cx="16" cy="16" r="10" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<circle cx="16" cy="16" r="10.5" fill="${c.primary}" />`;
    },
  },
  {
    id: 'green-circle',
    char: '🟢',
    name: 'Green Circle',
    unicodeHex: 'U+1F7E2',
    category: 'shapes-suits',
    tags: ['circle', 'green', 'round', 'solid', 'dot'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#22C55E', stroke: '#16A34A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<circle cx="16" cy="16" r="10" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<circle cx="16" cy="16" r="10.5" fill="${c.primary}" />`;
    },
  },
  {
    id: 'blue-circle',
    char: '🔵',
    name: 'Blue Circle',
    unicodeHex: 'U+1F535',
    category: 'shapes-suits',
    tags: ['circle', 'blue', 'round', 'solid', 'dot'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#2563EB' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<circle cx="16" cy="16" r="10" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<circle cx="16" cy="16" r="10.5" fill="${c.primary}" />`;
    },
  },
  {
    id: 'purple-circle',
    char: '🟣',
    name: 'Purple Circle',
    unicodeHex: 'U+1F7E3',
    category: 'shapes-suits',
    tags: ['circle', 'purple', 'round', 'solid', 'dot'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#A855F7', stroke: '#9333EA' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<circle cx="16" cy="16" r="10" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<circle cx="16" cy="16" r="10.5" fill="${c.primary}" />`;
    },
  },
  {
    id: 'brown-circle',
    char: '🟤',
    name: 'Brown Circle',
    unicodeHex: 'U+1F7E4',
    category: 'shapes-suits',
    tags: ['circle', 'brown', 'round', 'solid', 'dot'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#92400E', stroke: '#78350F' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<circle cx="16" cy="16" r="10" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<circle cx="16" cy="16" r="10.5" fill="${c.primary}" />`;
    },
  },
  {
    id: 'mahjong-red-dragon',
    char: '🀄',
    name: 'Mahjong Red Dragon',
    unicodeHex: 'U+1F004',
    category: 'objects-places',
    tags: ['mahjong', 'red dragon', 'game', 'tile', 'chinese', 'chun'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#F8FAFC', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="6" y="4" width="20" height="24" rx="3" />
          <path d="M16 8v16M11 12h10v6H11z" />
        </g>`;
      }
      return `${badge}<g>
        <rect x="6" y="4" width="20" height="24" rx="3" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2" />
        <rect x="10" y="11" width="12" height="7" rx="1" fill="none" stroke="${c.primary}" stroke-width="2" />
        <path d="M16 7v18" stroke="${c.primary}" stroke-width="2.5" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'joker',
    char: '🃏',
    name: 'Joker',
    unicodeHex: 'U+1F0CF',
    category: 'objects-places',
    tags: ['joker', 'cards', 'wildcard', 'deck', 'game', 'fool', 'hat', 'jester'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#8B5CF6', fillSecondary: '#EF4444', fillAccent: '#FBBF24', stroke: '#6D28D9' });
      const badge = getBadgeMarkup(opts);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const collar = 'M10.4 22.4 L12.5 21.0 L14.2 22.3 L16.0 20.8 L17.8 22.3 L19.5 21.0 L21.6 22.4 L19.4 25.0 Q16.0 25.8 12.6 25.0 Z';
      const hatLeft = 'M12.6 15.6 C10.6 14.3 9.4 12.1 9.5 9.8 C11.1 10.3 12.7 11.9 14.2 14.4 Z';
      const hatRight = 'M19.4 15.6 C21.4 14.3 22.6 12.1 22.5 9.8 C20.9 10.3 19.3 11.9 17.8 14.4 Z';
      const hatCenter = 'M13.2 15.0 C13.2 11.6 14.3 8.8 16.0 7.6 C17.7 8.8 18.8 11.6 18.8 15.0 Q16.0 13.9 13.2 15.0 Z';

      if (isOutline) {
        const sw = opts.strokeWidth;
        const fine = Math.max(0.75, sw * 0.65);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="6" y="4" width="20" height="24" rx="3" />
          <path d="M10.8 22.2 L12.8 21.0 L12.4 24.8 Q16.0 25.6 19.6 24.8 L19.2 21.0 L21.2 22.2" stroke-width="${fine}" />
          <path d="M12.5 16.2 A3.6 3.6 0 1 0 19.5 16.2" />
          <path d="${hatLeft}" stroke-width="${fine}" />
          <path d="${hatRight}" stroke-width="${fine}" />
          <path d="${hatCenter}" stroke-width="${fine}" />
          <circle cx="9.4" cy="9.6" r="1.2" stroke-width="${fine}" />
          <circle cx="22.6" cy="9.6" r="1.2" stroke-width="${fine}" />
          <circle cx="16.0" cy="7.4" r="1.25" stroke-width="${fine}" />
          <circle cx="14.6" cy="17.7" r="0.55" fill="${c.stroke}" stroke="none" />
          <circle cx="17.4" cy="17.7" r="0.55" fill="${c.stroke}" stroke="none" />
          <path d="M14.4 19.3 C15.2 20.2 16.8 20.2 17.6 19.3" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <rect x="6" y="4" width="20" height="24" rx="3" fill="${c.primary}" />
          <path d="${collar}" fill="#FFFFFF" />
          <circle cx="16" cy="17.8" r="3.6" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.9" />
          <path d="${hatLeft}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.9" />
          <path d="${hatRight}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.9" />
          <path d="${hatCenter}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.9" />
          <circle cx="9.4" cy="9.6" r="1.2" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.7" />
          <circle cx="22.6" cy="9.6" r="1.2" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.7" />
          <circle cx="16.0" cy="7.4" r="1.25" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.7" />
          <circle cx="14.6" cy="17.7" r="0.55" fill="${c.primary}" />
          <circle cx="17.4" cy="17.7" r="0.55" fill="${c.primary}" />
          <path d="M14.4 19.3 C15.2 20.2 16.8 20.2 17.6 19.3" fill="none" stroke="${c.primary}" stroke-width="0.85" />
        </g>`;
      }

      const cardFill = '#F8FAFC';
      const cardStroke = isDuotone ? c.stroke : '#94A3B8';
      const outline = isDuotone ? c.stroke : '#E65100';
      const skinFill = isDuotone ? c.secondary : '#FFCA28';
      const ink = '#37474F';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Playing Card Body -->
        <rect x="6" y="4" width="20" height="24" rx="3" fill="${cardFill}" stroke="${cardStroke}" stroke-width="1.2" />
        <!-- Jester Ruffled Collar -->
        <path d="${collar}" fill="${c.primary}" stroke="${outline}" stroke-width="0.95" />
        <!-- Jester Head & Face -->
        <circle cx="16" cy="17.8" r="3.6" fill="${skinFill}" stroke="${outline}" stroke-width="1.0" />
        <circle cx="14.6" cy="17.7" r="0.6" fill="${ink}" />
        <circle cx="17.4" cy="17.7" r="0.6" fill="${ink}" />
        <path d="M14.4 19.3 C15.2 20.2 16.8 20.2 17.6 19.3" fill="none" stroke="${ink}" stroke-width="0.8" />
        <!-- 3-Pronged Jester Hat -->
        <path d="${hatLeft}" fill="${c.secondary}" stroke="${outline}" stroke-width="0.95" />
        <path d="${hatRight}" fill="${c.secondary}" stroke="${outline}" stroke-width="0.95" />
        <path d="${hatCenter}" fill="${c.primary}" stroke="${outline}" stroke-width="0.95" />
        <!-- Hat Tip Bells -->
        <circle cx="9.4" cy="9.6" r="1.2" fill="${c.accent}" stroke="${outline}" stroke-width="0.85" />
        <circle cx="22.6" cy="9.6" r="1.2" fill="${c.accent}" stroke="${outline}" stroke-width="0.85" />
        <circle cx="16.0" cy="7.4" r="1.25" fill="${c.accent}" stroke="${outline}" stroke-width="0.85" />
      </g>`;
    },
  },
];