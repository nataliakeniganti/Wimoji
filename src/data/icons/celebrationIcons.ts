import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const celebrationIcons: WimojiIconDef[] = [
  {
    id: 'ribbon',
    char: '🎀',
    name: 'Ribbon',
    unicodeHex: 'U+1F380',
    category: 'objects-places',
    tags: ['ribbon', 'bow', 'pink', 'cute', 'gift', 'decoration', 'hair', '🎀'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EC4899', fillSecondary: '#F472B6', stroke: '#BE185D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="15" r="2.8" />
          <path d="M13.5 14C8 10 4 12 5 16s7 2 8.5-0.5" />
          <path d="M18.5 14C24 10 28 12 27 16s-7 2-8.5-0.5" />
          <path d="M14 17l-4 10 5-2 2 3-1-10" />
          <path d="M18 17l4 10-5-2-2 3 1-10" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Left & Right hanging ribbon tails -->
        <polygon points="14,17 9,27 14,24.5 16.5,28 15,17" fill="${c.primary}" stroke="#BE185D" stroke-width="0.8" />
        <polygon points="18,17 23,27 18,24.5 15.5,28 17,17" fill="${c.primary}" stroke="#BE185D" stroke-width="0.8" />
        <!-- Left Wing Bow -->
        <path d="M14 15C7 10 3 12 4.5 16.5S12 18 14 15.5Z" fill="${c.secondary}" stroke="#BE185D" stroke-width="1" />
        <path d="M7 14c2 1 4 1.5 6 1" stroke="#FDF2F8" stroke-width="1" fill="none" opacity="0.6" />
        <!-- Right Wing Bow -->
        <path d="M18 15C25 10 29 12 27.5 16.5S20 18 18 15.5Z" fill="${c.secondary}" stroke="#BE185D" stroke-width="1" />
        <path d="M25 14c-2 1-4 1.5-6 1" stroke="#FDF2F8" stroke-width="1" fill="none" opacity="0.6" />
        <!-- Center Knot -->
        <circle cx="16" cy="15" r="3.2" fill="${c.primary}" stroke="#9D174D" stroke-width="1" />
        <circle cx="15.2" cy="14.2" r="1" fill="#FDF2F8" opacity="0.5" />
      </g>`;
    },
  },
  {
    id: 'wrapped-gift',
    char: '🎁',
    name: 'Wrapped Gift',
    unicodeHex: 'U+1F381',
    category: 'objects-places',
    tags: ['wrapped gift', 'present', 'box', 'birthday', 'christmas', 'ribbon', 'bow', 'surprise', '🎁'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#FBBF24', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="5" y="14" width="22" height="13" rx="1.5" />
          <rect x="4" y="10" width="24" height="4.5" rx="1.5" />
          <line x1="16" y1="10" x2="16" y2="27" />
          <path d="M16 10c-3-2-6-5-3-7s6 3 3 7z" />
          <path d="M16 10c3-2 6-5 3-7s-6 3-3 7z" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Bow on top (yellow) -->
        <path d="M16 10c-3-2.5-6.5-5.5-3.5-7.5s6 3.5 3.5 7.5z" fill="${c.secondary}" stroke="#D97706" stroke-width="0.8" />
        <path d="M16 10c3-2.5 6.5-5.5 3.5-7.5s-6 3.5-3.5 7.5z" fill="${c.secondary}" stroke="#D97706" stroke-width="0.8" />
        <circle cx="16" cy="10" r="1.5" fill="#F59E0B" />
        <!-- Gift Box Lower Body (red) -->
        <rect x="5" y="14" width="22" height="13" rx="1.5" fill="${c.primary}" stroke="#991B1B" stroke-width="1.2" />
        <!-- Lid (red) -->
        <rect x="4" y="10" width="24" height="4.5" rx="1.5" fill="${c.primary}" stroke="#991B1B" stroke-width="1.2" />
        <!-- Golden Ribbon vertical band -->
        <rect x="14" y="10" width="4" height="17" fill="${c.secondary}" />
        <line x1="14" y1="10" x2="14" y2="27" stroke="#D97706" stroke-width="0.6" />
        <line x1="18" y1="10" x2="18" y2="27" stroke="#D97706" stroke-width="0.6" />
      </g>`;
    },
  },
  {
    id: 'birthday-cake',
    char: '🎂',
    name: 'Birthday Cake',
    unicodeHex: 'U+1F382',
    category: 'objects-places',
    tags: ['birthday cake', 'cake', 'celebration', 'candles', 'dessert', 'frosting', 'sweet', 'party', '🎂'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FDE68A', fillSecondary: '#F472B6', fillAccent: '#F59E0B', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="5" y="16" width="22" height="11" rx="2" />
          <path d="M5 19c2 2 4 0 6 1s4 0 6 1 4 0 5-1" />
          <!-- Candles -->
          <line x1="10" y1="16" x2="10" y2="10" />
          <line x1="16" y1="16" x2="16" y2="10" />
          <line x1="22" y1="16" x2="22" y2="10" />
          <!-- Flames -->
          <circle cx="10" cy="8" r="1.5" />
          <circle cx="16" cy="8" r="1.5" />
          <circle cx="22" cy="8" r="1.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Cake Base Sponge -->
        <rect x="5" y="16" width="22" height="11.5" rx="2" fill="${c.primary}" stroke="#B45309" stroke-width="1" />
        <!-- Pink Strawberry Frosting Top Layer -->
        <path d="M5 16h22v3.5c-2 1.5-4 0-6 1.5s-4 0-6 1.5-4 0-6 1.5-2.5-0.5-4-1V16z" fill="${c.secondary}" />
        <ellipse cx="16" cy="16" rx="11" ry="1.5" fill="#FBCFE8" />
        <!-- 3 Lit Candles (blue/white stripes) -->
        <rect x="9.2" y="10" width="1.6" height="6" rx="0.5" fill="#38BDF8" />
        <rect x="15.2" y="10" width="1.6" height="6" rx="0.5" fill="#38BDF8" />
        <rect x="21.2" y="10" width="1.6" height="6" rx="0.5" fill="#38BDF8" />
        <!-- Candle Flames -->
        <path d="M10 5.5c-1 1-1.5 2-1 3s1.8 1.5 2 0-0.2-2-1-3z" fill="${c.accent}" />
        <path d="M16 5.5c-1 1-1.5 2-1 3s1.8 1.5 2 0-0.2-2-1-3z" fill="${c.accent}" />
        <path d="M22 5.5c-1 1-1.5 2-1 3s1.8 1.5 2 0-0.2-2-1-3z" fill="${c.accent}" />
        <circle cx="10" cy="8" r="0.6" fill="#FEF08A" />
        <circle cx="16" cy="8" r="0.6" fill="#FEF08A" />
        <circle cx="22" cy="8" r="0.6" fill="#FEF08A" />
      </g>`;
    },
  },
  {
    id: 'jack-o-lantern',
    char: '🎃',
    name: 'Jack-O-Lantern',
    unicodeHex: 'U+1F383',
    category: 'objects-places',
    tags: ['jack-o-lantern', 'pumpkin', 'halloween', 'autumn', 'spooky', 'trick or treat', 'creepy', 'fall', '🎃'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F97316', fillSecondary: '#16A34A', fillAccent: '#FEF08A', stroke: '#C2410C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <ellipse cx="16" cy="18" rx="12" ry="10" />
          <path d="M16 8V4c1 0 2-1 3-1" />
          <!-- Triangular Eyes -->
          <polygon points="10,14 13,17 9,17" />
          <polygon points="22,14 23,17 19,17" />
          <!-- Nose -->
          <polygon points="16,17 17,19 15,19" />
          <!-- Jagged smile -->
          <path d="M10 22l3-1 3 2 3-2 3 1-3 3-3-1-3 1z" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Green Pumpkin Stem -->
        <path d="M15 8V4c1.5-0.5 3-0.5 4 0l-1 4h-3z" fill="${c.secondary}" stroke="#15803D" stroke-width="0.8" />
        <!-- Pumpkin Ribbed Lobes Base -->
        <ellipse cx="16" cy="18" rx="12.5" ry="10" fill="${c.primary}" stroke="#C2410C" stroke-width="1.2" />
        <!-- Inner rib lines -->
        <path d="M12 8.5c-4 3-4 15 0 19" stroke="#EA580C" stroke-width="1.2" fill="none" />
        <path d="M20 8.5c4 3 4 15 0 19" stroke="#EA580C" stroke-width="1.2" fill="none" />
        <!-- Glowing Carved Facial Features (Golden Yellow) -->
        <!-- Eyes -->
        <polygon points="10.5,14 13.5,17.5 9.5,17.5" fill="${c.accent}" stroke="#9A3412" stroke-width="0.6" />
        <polygon points="21.5,14 22.5,17.5 18.5,17.5" fill="${c.accent}" stroke="#9A3412" stroke-width="0.6" />
        <!-- Nose -->
        <polygon points="16,17 17.5,19.5 14.5,19.5" fill="${c.accent}" stroke="#9A3412" stroke-width="0.5" />
        <!-- Tooth Carved Jagged Smile -->
        <polygon points="9.5,22 13,20.5 16,22.5 19,20.5 22.5,22 20,25.5 16,24.5 12,25.5" fill="${c.accent}" stroke="#9A3412" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'christmas-tree',
    char: '🎄',
    name: 'Christmas Tree',
    unicodeHex: 'U+1F384',
    category: 'objects-places',
    tags: ['christmas tree', 'tree', 'holiday', 'winter', 'december', 'ornament', 'star', 'xmas', '🎄'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#16A34A', fillSecondary: '#FBBF24', fillAccent: '#EF4444', stroke: '#15803D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Star -->
          <polygon points="16,3 17,6 20,6 17.5,8 18.5,11 16,9 13.5,11 14.5,8 12,6 15,6" />
          <!-- Tree Tiers -->
          <polygon points="16,8 21,14 11,14" />
          <polygon points="16,13 24,20 8,20" />
          <polygon points="16,18 26,26 6,26" />
          <!-- Trunk -->
          <rect x="14" y="26" width="4" height="4" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Brown Trunk -->
        <rect x="14" y="25" width="4" height="5" fill="#78350F" />
        <!-- Bottom Tier -->
        <polygon points="16,17 26.5,26 5.5,26" fill="${c.primary}" stroke="#14532D" stroke-width="0.8" />
        <!-- Middle Tier -->
        <polygon points="16,12 24,20 8,20" fill="${c.primary}" stroke="#14532D" stroke-width="0.8" />
        <!-- Top Tier -->
        <polygon points="16,7 21,14 11,14" fill="${c.primary}" stroke="#14532D" stroke-width="0.8" />
        <!-- Colorful Baubles / Ornaments -->
        <circle cx="10" cy="24" r="1.5" fill="${c.accent}" />
        <circle cx="22" cy="24" r="1.5" fill="${c.secondary}" />
        <circle cx="16" cy="23" r="1.5" fill="#38BDF8" />
        <circle cx="13" cy="18" r="1.3" fill="${c.secondary}" />
        <circle cx="19" cy="18" r="1.3" fill="${c.accent}" />
        <circle cx="16" cy="13" r="1.2" fill="#E11D48" />
        <!-- Gold Star on Top -->
        <polygon points="16,2.5 17.2,5.5 20.5,5.5 17.8,7.5 18.8,10.5 16,8.8 13.2,10.5 14.2,7.5 11.5,5.5 14.8,5.5" fill="${c.secondary}" stroke="#D97706" stroke-width="0.6" />
      </g>`;
    },
  },
  {
    id: 'santa-claus',
    char: '🎅',
    name: 'Santa Claus',
    unicodeHex: 'U+1F385',
    category: 'faces-hands',
    tags: ['santa', 'claus', 'father christmas', 'christmas', 'beard', 'hat', 'holiday', 'winter', '🎅'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#FFFFFF', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const shouldersPath = 'M7.2 32 C7.2 25.8 11 23.6 16 23.6 C21 23.6 24.8 25.8 24.8 32 Z';
      const beardPath = 'M9.5 15.2 C8.4 20.0 9.6 26.0 13.0 27.8 C14.5 28.6 17.5 28.6 19.0 27.8 C22.4 26.0 23.6 20.0 22.5 15.2 C21.8 17.4 20.2 18.4 18.4 18.6 C17.4 19.6 14.6 19.6 13.6 18.6 C11.8 18.4 10.2 17.4 9.5 15.2 Z';
      const moustachePath = 'M16 17.0 C14.4 16.4 12.0 16.8 11.2 18.2 C12.6 19.0 14.6 18.8 16 17.9 C17.4 18.8 19.4 19.0 20.8 18.2 C20.0 16.8 17.6 16.4 16 17.0 Z';
      const hatPath = 'M9 9.4 C10 3.8 13.6 2.2 17.2 2.4 C21 2.6 25 4.8 25.2 8.8 L24 9.8 H9 Z';
      const brimPath = 'M8.2 10.2 A1.6 1.6 0 0 1 9.8 8.6 H22.2 A1.6 1.6 0 0 1 23.8 10.2 A1.6 1.6 0 0 1 22.2 11.8 H9.8 A1.6 1.6 0 0 1 8.2 10.2 Z';

      if (o) {
        const thin = Math.max(1.1, sw * 0.65);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Shoulders -->
          <path d="${shouldersPath}" />
          <!-- Ears & Face -->
          <path d="M9.8 14.4 C8.4 14.4 8.4 17.0 9.6 17.2" stroke-width="${thin}" />
          <path d="M22.2 14.4 C23.6 14.4 23.6 17.0 22.4 17.2" stroke-width="${thin}" />
          <path d="M10.1 11.8 C9.8 13.2 9.8 14.4 9.9 15.6" stroke-width="${thin}" />
          <path d="M21.9 11.8 C22.2 13.2 22.2 14.4 22.1 15.6" stroke-width="${thin}" />
          <!-- Fluffy Beard & Moustache -->
          <path d="${beardPath}" />
          <path d="${moustachePath}" stroke-width="${thin}" />
          <!-- Brows & Eyes -->
          <path d="M11.6 12.8 Q13.4 12.0 14.8 12.8 M17.2 12.8 Q18.6 12.0 20.4 12.8" stroke-width="${thin}" />
          <circle cx="13.5" cy="14.6" r="0.85" fill="${c.stroke}" stroke="none" />
          <circle cx="18.5" cy="14.6" r="0.85" fill="${c.stroke}" stroke="none" />
          <!-- Hat, Brim & Pompom -->
          <path d="${hatPath}" />
          <rect x="8.2" y="8.6" width="15.6" height="3.2" rx="1.6" />
          <circle cx="25.6" cy="9.8" r="2.1" />
        </g>`;
      }

      if (s) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${shouldersPath}" fill="${c.primary}" />
          <ellipse cx="9.4" cy="15.8" rx="1.2" ry="1.7" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <ellipse cx="22.6" cy="15.8" rx="1.2" ry="1.7" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <ellipse cx="16" cy="15.0" rx="6.2" ry="5.4" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <path d="${beardPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="1.0" />
          <path d="${moustachePath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <circle cx="13.5" cy="14.6" r="0.9" fill="#FFFFFF" />
          <circle cx="18.5" cy="14.6" r="0.9" fill="#FFFFFF" />
          <path d="${hatPath}" fill="${c.primary}" />
          <path d="${brimPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <circle cx="25.6" cy="9.8" r="2.1" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
        </g>`;
      }

      const suitRed = c.primary;
      const trimWhite = d ? c.secondary : '#FFFFFF';
      const trimStroke = d ? c.stroke : '#CBD5E1';
      const hatStroke = d ? c.stroke : '#B91C1C';
      const skinFill = d ? c.secondary : '#FFCA28';
      const skinStroke = d ? c.stroke : '#FFA000';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Red Santa Suit Shoulders -->
        <path d="${shouldersPath}" fill="${suitRed}" stroke="${hatStroke}" stroke-width="0.8" />
        <!-- Ears -->
        <ellipse cx="9.4" cy="15.8" rx="1.2" ry="1.7" fill="${skinFill}" stroke="${skinStroke}" stroke-width="0.75" />
        <ellipse cx="22.6" cy="15.8" rx="1.2" ry="1.7" fill="${skinFill}" stroke="${skinStroke}" stroke-width="0.75" />
        <!-- Face -->
        <ellipse cx="16" cy="15.0" rx="6.2" ry="5.4" fill="${skinFill}" stroke="${skinStroke}" stroke-width="0.8" />
        <!-- Fluffy White Beard -->
        <path d="${beardPath}" fill="${trimWhite}" stroke="${trimStroke}" stroke-width="0.75" />
        <!-- Rosy Cheeks & Button Nose -->
        ${d ? '' : '<ellipse cx="11.6" cy="16.2" rx="1.2" ry="0.8" fill="#F472B6" opacity="0.55" /><ellipse cx="20.4" cy="16.2" rx="1.2" ry="0.8" fill="#F472B6" opacity="0.55" /><ellipse cx="16" cy="16.0" rx="1.25" ry="0.95" fill="#F87171" />'}
        <!-- Bushy White Eyebrows -->
        <path d="M11.6 12.8 Q13.4 11.9 14.9 12.7 M17.1 12.7 Q18.6 11.9 20.4 12.8" fill="none" stroke="${trimWhite}" stroke-width="1.45" />
        <!-- Cheerful Eyes -->
        <circle cx="13.5" cy="14.6" r="0.9" fill="#37474F" />
        <circle cx="18.5" cy="14.6" r="0.9" fill="#37474F" />
        <!-- Warm Smile Peeking Below Moustache -->
        <path d="M14.5 19.6 C15.3 20.5 16.7 20.5 17.5 19.6" fill="none" stroke="${d ? c.stroke : '#E11D48'}" stroke-width="1.2" />
        <!-- White Moustache -->
        <path d="${moustachePath}" fill="${trimWhite}" stroke="${trimStroke}" stroke-width="0.65" />
        <!-- Red Santa Hat -->
        <path d="${hatPath}" fill="${suitRed}" stroke="${hatStroke}" stroke-width="0.8" />
        <!-- Fluffy White Hat Brim -->
        <rect x="8.2" y="8.6" width="15.6" height="3.2" rx="1.6" fill="${trimWhite}" stroke="${trimStroke}" stroke-width="0.7" />
        <!-- Hat Pompom Ball -->
        <circle cx="25.6" cy="9.8" r="2.1" fill="${trimWhite}" stroke="${trimStroke}" stroke-width="0.7" />
      </g>`;
    },
  },
  {
    id: 'mx-claus',
    char: '🧑‍🎄',
    name: 'Mx Claus',
    unicodeHex: 'U+1F9D1 U+200D U+1F384',
    category: 'faces-hands',
    tags: ['mx claus', 'christmas', 'santa', 'santa hat', 'older person', 'silver hair', 'grey hair', 'gender neutral', 'holiday', 'winter', 'claus', '🧑🎄', '🧑‍🎄'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#FFFFFF', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const d = opts.style === 'duotone';
      const s = opts.style === 'silhouette';

      const hatPath = 'M9 9.2 C10 3.6 13.6 2.2 17.2 2.4 C21 2.6 25 4.8 25.2 8.8 L24 9.6 H9 Z';
      const brimPath = 'M8.2 10.2 A1.6 1.6 0 0 1 9.8 8.6 H22.2 A1.6 1.6 0 0 1 23.8 10.2 A1.6 1.6 0 0 1 22.2 11.8 H9.8 A1.6 1.6 0 0 1 8.2 10.2 Z';
      const shouldersPath = 'M7.2 32 C7.2 25.4 11 23.4 16 23.4 C21 23.4 24.8 25.4 24.8 32 Z';
      const collarPath = 'M11.8 23.5 C13 25.8 14.5 26.8 16 26.8 C17.5 26.8 19 25.8 20.2 23.5 C18.8 24.1 17.4 24.3 16 24.3 C14.6 24.3 13.2 24.1 11.8 23.5 Z';
      const hairPath = 'M9.5 15.6 C9.1 12.6 10.2 10.6 12.2 10.2 H19.8 C21.8 10.6 22.9 12.6 22.5 15.6 C21.8 13.8 20.6 12.6 18.8 11.8 C17 13.2 13.8 13.8 10.6 13.8 C10 14.3 9.7 15 9.5 15.6 Z';

      if (o) {
        const thin = Math.max(1.1, sw * 0.65);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Shoulders & Fur Collar -->
          <path d="${shouldersPath}" />
          <path d="${collarPath}" stroke-width="${thin}" />
          <!-- Neck & Ears -->
          <path d="M13.8 21.8 V23.8 M18.2 21.8 V23.8" stroke-width="${thin}" />
          <path d="M9.8 15.2 C8.3 15.2 8.3 18.4 9.8 18.4" stroke-width="${thin}" />
          <path d="M22.2 15.2 C23.7 15.2 23.7 18.4 22.2 18.4" stroke-width="${thin}" />
          <!-- Head & Older Swept Hair Fringe -->
          <ellipse cx="16" cy="16.2" rx="6.3" ry="6.3" />
          <path d="M10.2 14 C13.5 14 16.8 13.4 18.8 11.8 C20.4 12.6 21.5 13.5 22.1 14.6" stroke-width="${thin}" />
          <!-- Older-Person Brows, Crow's Feet & Eyes -->
          <path d="M11.6 15.0 C12.5 14.3 14.1 14.3 14.8 15.0 M17.2 15.0 C17.9 14.3 19.5 14.3 20.4 15.0" stroke-width="${thin}" />
          <path d="M10.9 16.4 L11.7 16.7 M10.9 17.6 L11.7 17.4 M21.1 16.4 L20.3 16.7 M21.1 17.6 L20.3 17.4" stroke-width="${Math.max(0.8, thin * 0.65)}" />
          <circle cx="13.5" cy="16.7" r="0.85" fill="${c.stroke}" stroke="none" />
          <circle cx="18.5" cy="16.7" r="0.85" fill="${c.stroke}" stroke="none" />
          <path d="M14.1 19.8 C15.1 20.8 16.9 20.8 17.9 19.8" stroke-width="${thin}" />
          <!-- Santa Hat, Brim & Pompom -->
          <path d="${hatPath}" />
          <rect x="8.2" y="8.6" width="15.6" height="3.2" rx="1.6" />
          <circle cx="25.6" cy="9.8" r="2.1" />
        </g>`;
      }

      if (s) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${shouldersPath}" fill="${c.primary}" />
          <path d="M11.8 23.6 C13.2 25.4 14.6 26.2 16 26.2 C17.4 26.2 18.8 25.4 20.2 23.6" fill="none" stroke="#FFFFFF" stroke-width="1.1" />
          <ellipse cx="9.6" cy="16.8" rx="1.2" ry="1.8" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <ellipse cx="22.4" cy="16.8" rx="1.2" ry="1.8" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <ellipse cx="16" cy="16.2" rx="6.3" ry="6.3" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <path d="${hatPath}" fill="${c.primary}" />
          <path d="${brimPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <circle cx="25.6" cy="9.8" r="2.1" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <path d="M11.6 15.0 C12.5 14.3 14.1 14.3 14.8 15.0 M17.2 15.0 C17.9 14.3 19.5 14.3 20.4 15.0" fill="none" stroke="#FFFFFF" stroke-width="1.1" />
          <circle cx="13.5" cy="16.7" r="0.95" fill="#FFFFFF" />
          <circle cx="18.5" cy="16.7" r="0.95" fill="#FFFFFF" />
          <path d="M14.1 19.8 C15.1 20.8 16.9 20.8 17.9 19.8" fill="none" stroke="#FFFFFF" stroke-width="1.2" />
        </g>`;
      }

      const suitRed = c.primary;
      const trimWhite = d ? c.secondary : '#FFFFFF';
      const trimStroke = d ? c.stroke : '#CBD5E1';
      const hatStroke = d ? c.stroke : '#B91C1C';
      const skinFill = d ? c.secondary : '#FFCA28';
      const skinStroke = d ? c.stroke : '#FFA000';
      const hairColor = d ? c.secondary : '#CFD8DC';
      const browGrey = d ? c.stroke : '#90A4AE';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Holiday Suit Shoulders & White Collar Trim -->
        <path d="${shouldersPath}" fill="${suitRed}" stroke="${hatStroke}" stroke-width="0.8" />
        <path d="${collarPath}" fill="${trimWhite}" stroke="${trimStroke}" stroke-width="0.6" />
        <!-- Neck -->
        <path d="M13.8 20.4 H18.2 V24.2 H13.8 Z" fill="${skinFill}" stroke="${skinStroke}" stroke-width="0.7" />
        <!-- Ears -->
        <ellipse cx="9.6" cy="16.8" rx="1.2" ry="1.8" fill="${skinFill}" stroke="${skinStroke}" stroke-width="0.75" />
        <ellipse cx="22.4" cy="16.8" rx="1.2" ry="1.8" fill="${skinFill}" stroke="${skinStroke}" stroke-width="0.75" />
        <!-- Older Person Head -->
        <ellipse cx="16" cy="16.2" rx="6.3" ry="6.3" fill="${skinFill}" stroke="${skinStroke}" stroke-width="0.8" />
        <!-- Silver-Grey Swept Hair Under Hat -->
        <path d="${hairPath}" fill="${hairColor}" stroke="${browGrey}" stroke-width="0.5" />
        <!-- Subtle Forehead & Crow's-Feet Age Lines -->
        <path d="M12.6 13.6 C14.5 13.1 17.5 13.1 19.4 13.6" fill="none" stroke="${skinStroke}" stroke-width="0.65" opacity="0.75" />
        <path d="M10.8 16.3 L11.7 16.6 M10.8 17.6 L11.7 17.3 M21.2 16.3 L20.3 16.6 M21.2 17.6 L20.3 17.3" fill="none" stroke="${skinStroke}" stroke-width="0.65" opacity="0.75" />
        <!-- Soft Rosy Cheeks -->
        ${d ? '' : '<ellipse cx="11.6" cy="18.6" rx="1.2" ry="0.8" fill="#F472B6" opacity="0.5" /><ellipse cx="20.4" cy="18.6" rx="1.2" ry="0.8" fill="#F472B6" opacity="0.5" />'}
        <!-- Silver-Grey Eyebrows, Eyes & Friendly Smile -->
        <path d="M11.6 15.1 C12.5 14.3 14.1 14.3 14.9 15.1 M17.1 15.1 C17.9 14.3 19.5 14.3 20.4 15.1" fill="none" stroke="${browGrey}" stroke-width="1.25" />
        <circle cx="13.5" cy="16.7" r="0.95" fill="#37474F" />
        <circle cx="18.5" cy="16.7" r="0.95" fill="#37474F" />
        <path d="M14.1 19.8 C15.1 20.8 16.9 20.8 17.9 19.8" fill="none" stroke="#37474F" stroke-width="1.2" />
        <!-- Red Santa Hat -->
        <path d="${hatPath}" fill="${suitRed}" stroke="${hatStroke}" stroke-width="0.8" />
        <!-- Fluffy White Fur Brim -->
        <rect x="8.2" y="8.6" width="15.6" height="3.2" rx="1.6" fill="${trimWhite}" stroke="${trimStroke}" stroke-width="0.7" />
        <!-- Fluffy White Pompom Ball -->
        <circle cx="25.6" cy="9.8" r="2.1" fill="${trimWhite}" stroke="${trimStroke}" stroke-width="0.7" />
      </g>`;
    },
  },
  {
    id: 'fireworks',
    char: '🎆',
    name: 'Fireworks',
    unicodeHex: 'U+1F386',
    category: 'objects-places',
    tags: ['fireworks', 'explosion', 'celebration', 'new year', 'party', 'night', 'sparks', 'festival', '🎆'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#FACC15',
        fillSecondary: '#EC4899',
        fillAccent: '#38BDF8',
        stroke: '#1E293B',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      if (isOutline) {
        const fine = Math.max(0.75, sw * 0.65);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="4" y="4" width="24" height="24" rx="4" />
          <!-- Main Burst (Upper Right) -->
          <circle cx="17.8" cy="12.6" r="1.4" />
          <path d="M17.8 9.8 V6.6 M20.2 10.6 Q22.4 8.6 24.4 9.0 M20.8 13.0 Q23.4 13.4 25.0 15.4 M19.6 15.2 Q21.2 17.6 21.0 19.8 M15.4 10.6 Q13.2 8.6 11.4 9.2 M14.8 13.2 Q12.4 13.8 11.2 15.6" stroke-width="${fine}" />
          <!-- Secondary Burst (Lower Left) -->
          <circle cx="10.2" cy="20.4" r="1.1" />
          <path d="M10.2 18.0 V15.8 M12.2 19.4 Q14.2 18.8 15.4 20.0 M11.6 22.4 Q12.8 24.2 12.6 25.8 M8.2 19.4 Q6.4 18.8 5.4 20.0 M8.6 22.4 Q7.4 24.2 7.4 25.6" stroke-width="${fine}" />
          <!-- Launch Streak -->
          <path d="M15.4 26.8 Q16.6 21.8 17.4 16.0" stroke-width="${fine}" stroke-dasharray="1.2 1.8" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />
          <g stroke="#FFFFFF" stroke-width="1.2" fill="none">
            <path d="M17.8 12.6 V6.5 M17.8 12.6 Q22.0 8.5 24.8 9.2 M17.8 12.6 Q22.8 13.0 25.2 15.8 M17.8 12.6 Q21.0 17.2 21.0 20.2 M17.8 12.6 Q13.6 8.6 11.0 9.4 M17.8 12.6 Q12.6 13.8 11.2 16.0" />
            <path d="M10.2 20.4 V15.8 M10.2 20.4 Q13.8 18.8 15.6 20.4 M10.2 20.4 Q12.6 23.8 12.4 26.0 M10.2 20.4 Q6.6 18.8 5.2 20.2 M10.2 20.4 Q7.6 23.8 7.4 25.8" />
          </g>
          <circle cx="17.8" cy="12.6" r="1.6" fill="#FFFFFF" />
          <circle cx="10.2" cy="20.4" r="1.2" fill="#FFFFFF" />
          <circle cx="7.5" cy="8.2" r="0.8" fill="#FFFFFF" />
        </g>`;
      }

      const burstGold = isDuotone ? c.primary : '#FACC15';
      const burstPink = isDuotone ? c.secondary : '#EC4899';
      const burstCyan = isDuotone ? c.accent : '#38BDF8';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-fireworks-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <linearGradient id="wimoji-fireworks-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${isDuotone ? c.stroke : '#090D24'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.stroke : '#1E1B4B'}" />
          </linearGradient>
        </defs>

        <g clip-path="url(#wimoji-fireworks-clip)">
          <!-- Midnight Sky -->
          <rect x="4" y="4" width="24" height="24" fill="url(#wimoji-fireworks-sky)" fill-opacity="${isDuotone ? '0.85' : '1'}" />

          <!-- Distant Night Stars -->
          <circle cx="7.5" cy="8.2" r="0.65" fill="#E2E8F0" opacity="0.7" />
          <circle cx="24.5" cy="22.8" r="0.6" fill="#E2E8F0" opacity="0.6" />
          <circle cx="24.8" cy="6.8" r="0.55" fill="#FDE68A" opacity="0.7" />

          <!-- Subtle Ascending Shell Trail -->
          <path d="M14.8 28.0 Q16.6 21.0 17.6 13.6" stroke="${burstGold}" stroke-width="0.9" stroke-dasharray="1.3 1.8" fill="none" opacity="0.55" />

          <!-- Main Multi-Color Firework Burst -->
          <circle cx="17.8" cy="12.6" r="5.4" fill="${burstPink}" opacity="0.14" />
          <g fill="none" stroke-width="1.25">
            <path d="M17.8 12.6 Q17.9 8.8 17.8 6.4" stroke="${burstGold}" />
            <path d="M17.8 12.6 Q21.5 9.2 24.4 9.0" stroke="${burstPink}" />
            <path d="M17.8 12.6 Q22.4 12.6 25.0 15.2" stroke="${burstGold}" />
            <path d="M17.8 12.6 Q21.2 16.4 21.4 19.6" stroke="${burstPink}" />
            <path d="M17.8 12.6 Q16.4 16.4 15.4 19.0" stroke="${burstGold}" />
            <path d="M17.8 12.6 Q14.0 9.0 11.2 9.2" stroke="${burstPink}" />
            <path d="M17.8 12.6 Q13.4 12.6 11.0 15.2" stroke="${burstGold}" />
          </g>
          <!-- Inner Shorter Rays -->
          <g fill="none" stroke="#FEF08A" stroke-width="0.95" opacity="0.9">
            <path d="M17.8 12.6 L19.8 9.2 M17.8 12.6 L21.4 11.6 M17.8 12.6 L20.6 15.4 M17.8 12.6 L15.0 15.2 M17.8 12.6 L14.4 11.2 M17.8 12.6 L15.8 9.2" />
          </g>
          <circle cx="17.8" cy="12.6" r="1.4" fill="#FFFFFF" />
          <!-- Glowing Tips -->
          <circle cx="17.8" cy="6.2" r="0.85" fill="#FEF08A" />
          <circle cx="24.6" cy="9.0" r="0.85" fill="#F9A8D4" />
          <circle cx="25.2" cy="15.3" r="0.85" fill="#FEF08A" />
          <circle cx="21.4" cy="19.8" r="0.8" fill="#F9A8D4" />
          <circle cx="11.0" cy="9.2" r="0.85" fill="#F9A8D4" />
          <circle cx="10.8" cy="15.3" r="0.8" fill="#FEF08A" />

          <!-- Secondary Electric-Cyan Firework Burst -->
          <circle cx="10.2" cy="20.4" r="4.0" fill="${burstCyan}" opacity="0.16" />
          <g fill="none" stroke="${burstCyan}" stroke-width="1.15">
            <path d="M10.2 20.4 Q10.2 17.6 10.2 15.8" />
            <path d="M10.2 20.4 Q13.2 18.8 15.2 19.8" />
            <path d="M10.2 20.4 Q12.6 22.8 12.6 25.4" />
            <path d="M10.2 20.4 Q7.2 18.8 5.4 19.8" />
            <path d="M10.2 20.4 Q7.6 22.8 7.4 25.4" />
          </g>
          <circle cx="10.2" cy="20.4" r="1.15" fill="#FFFFFF" />
          <circle cx="10.2" cy="15.6" r="0.7" fill="#BAE6FD" />
          <circle cx="15.4" cy="19.8" r="0.7" fill="#BAE6FD" />
          <circle cx="12.6" cy="25.6" r="0.7" fill="#BAE6FD" />
          <circle cx="5.2" cy="19.8" r="0.7" fill="#BAE6FD" />
          <circle cx="7.4" cy="25.6" r="0.7" fill="#BAE6FD" />
        </g>
      </g>`;
    },
  },
  {
    id: 'sparkler',
    char: '🎇',
    name: 'Sparkler',
    unicodeHex: 'U+1F387',
    category: 'objects-places',
    tags: ['sparkler', 'celebration', 'firework', 'sparks', 'party', 'night', 'new year', 'glitter', '🎇'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#FACC15',
        fillSecondary: '#94A3B8',
        fillAccent: '#EC4899',
        stroke: '#1E293B',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      if (isOutline) {
        const fine = Math.max(0.75, sw * 0.65);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <clipPath id="wimoji-sparkler-outline-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <g clip-path="url(#wimoji-sparkler-outline-clip)">
            <line x1="5.2" y1="26.8" x2="17.0" y2="15.0" />
            <circle cx="17.4" cy="14.6" r="2.0" />
            <path d="M17.4 6.6 V11.0 M17.4 18.2 V22.4 M9.6 14.6 H13.8 M21.0 14.6 H25.4 M12.2 9.4 L15.0 12.2 M19.8 17.0 L23.0 20.2 M23.0 9.0 L19.8 12.2" stroke-width="${fine}" />
            <circle cx="17.4" cy="5.4" r="0.6" fill="${c.stroke}" stroke="none" />
            <circle cx="26.4" cy="14.6" r="0.6" fill="${c.stroke}" stroke="none" />
            <circle cx="24.2" cy="7.8" r="0.6" fill="${c.stroke}" stroke="none" />
          </g>
          <rect x="4" y="4" width="24" height="24" rx="4" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <clipPath id="wimoji-sparkler-sil-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />
          <g clip-path="url(#wimoji-sparkler-sil-clip)">
            <line x1="4.8" y1="27.2" x2="17.0" y2="15.0" stroke="#FFFFFF" stroke-width="2.0" />
            <g stroke="#FFFFFF" stroke-width="1.35">
              <line x1="17.4" y1="6.4" x2="17.4" y2="22.8" />
              <line x1="9.2" y1="14.6" x2="25.6" y2="14.6" />
              <line x1="12.0" y1="9.2" x2="22.8" y2="20.0" />
              <line x1="23.2" y1="8.8" x2="19.0" y2="13.0" />
            </g>
            <circle cx="17.4" cy="14.6" r="2.6" fill="#FFFFFF" />
            <circle cx="17.4" cy="5.2" r="0.7" fill="#FFFFFF" />
            <circle cx="26.6" cy="14.6" r="0.7" fill="#FFFFFF" />
            <circle cx="24.4" cy="7.6" r="0.7" fill="#FFFFFF" />
          </g>
        </g>`;
      }

      const emberOrange = isDuotone ? c.accent : '#F97316';
      const sparkGold = isDuotone ? c.primary : '#FACC15';
      const accentSpark = isDuotone ? c.accent : '#F472B6';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-sparkler-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <linearGradient id="wimoji-sparkler-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${isDuotone ? c.stroke : '#090D24'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.stroke : '#1E1B4B'}" />
          </linearGradient>
          <radialGradient id="wimoji-sparkler-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95" />
            <stop offset="40%" stop-color="${sparkGold}" stop-opacity="0.55" />
            <stop offset="100%" stop-color="${emberOrange}" stop-opacity="0" />
          </radialGradient>
        </defs>

        <g clip-path="url(#wimoji-sparkler-clip)">
          <!-- Midnight Sky Background -->
          <rect x="4" y="4" width="24" height="24" fill="url(#wimoji-sparkler-sky)" fill-opacity="${isDuotone ? '0.88' : '1'}" />

          <!-- Subtle Distant Night Stars -->
          <circle cx="7.6" cy="8.2" r="0.6" fill="#E2E8F0" opacity="0.65" />
          <circle cx="24.6" cy="24.0" r="0.55" fill="#E2E8F0" opacity="0.55" />
          <circle cx="25.0" cy="6.4" r="0.5" fill="#FDE68A" opacity="0.65" />

          <!-- Metallic Sparkler Wire Stick & Burn Coating -->
          <line x1="4.6" y1="27.4" x2="17.2" y2="14.8" stroke="${isDuotone ? c.secondary : '#94A3B8'}" stroke-width="1.9" />
          <line x1="11.6" y1="20.4" x2="17.2" y2="14.8" stroke="${isDuotone ? c.secondary : '#CBD5E1'}" stroke-width="2.7" />

          <!-- Warm Luminous Corona -->
          <circle cx="17.4" cy="14.6" r="7.8" fill="url(#wimoji-sparkler-glow)" />

          <!-- Outer Long Glowing Ember Rays -->
          <g stroke="${emberOrange}" stroke-width="1.35" fill="none">
            <line x1="17.4" y1="6.4" x2="17.4" y2="11.2" />
            <line x1="17.4" y1="18.0" x2="17.4" y2="22.8" />
            <line x1="9.2" y1="14.6" x2="14.0" y2="14.6" />
            <line x1="20.8" y1="14.6" x2="25.6" y2="14.6" />
            <line x1="11.8" y1="9.0" x2="15.0" y2="12.2" />
            <line x1="19.8" y1="17.0" x2="23.2" y2="20.4" />
            <line x1="23.4" y1="8.6" x2="19.8" y2="12.2" />
            <line x1="14.6" y1="7.2" x2="16.2" y2="11.4" />
            <line x1="20.2" y1="7.2" x2="18.6" y2="11.4" />
            <line x1="24.8" y1="11.8" x2="20.6" y2="13.4" />
            <line x1="24.8" y1="17.4" x2="20.6" y2="15.8" />
            <line x1="10.0" y1="11.8" x2="14.2" y2="13.4" />
          </g>

          <!-- Bright Golden Inner Rays -->
          <g stroke="${sparkGold}" stroke-width="1.05" fill="none">
            <line x1="17.4" y1="8.0" x2="17.4" y2="12.6" />
            <line x1="17.4" y1="16.6" x2="17.4" y2="21.2" />
            <line x1="10.8" y1="14.6" x2="15.4" y2="14.6" />
            <line x1="19.4" y1="14.6" x2="24.0" y2="14.6" />
            <line x1="12.8" y1="10.0" x2="15.8" y2="13.0" />
            <line x1="19.0" y1="16.2" x2="22.0" y2="19.2" />
            <line x1="22.2" y1="9.8" x2="19.0" y2="13.0" />
          </g>

          <!-- 4-Point Incandescent White-Gold Star Core -->
          <path d="M17.4 11.2 L18.4 13.6 L20.8 14.6 L18.4 15.6 L17.4 18.0 L16.4 15.6 L14.0 14.6 L16.4 13.6 Z" fill="#FEF08A" />
          <circle cx="17.4" cy="14.6" r="1.7" fill="#FFFFFF" />

          <!-- Flying Detached Sparks & Hot Embers -->
          <circle cx="17.4" cy="5.2" r="0.75" fill="#FEF08A" />
          <circle cx="26.5" cy="14.6" r="0.75" fill="#FEF08A" />
          <circle cx="24.4" cy="7.6" r="0.8" fill="${accentSpark}" />
          <circle cx="24.2" cy="21.4" r="0.75" fill="${accentSpark}" />
          <circle cx="10.6" cy="7.8" r="0.7" fill="${sparkGold}" />
          <circle cx="8.0" cy="14.6" r="0.7" fill="${accentSpark}" />
          <circle cx="25.6" cy="11.2" r="0.65" fill="#FDE047" />
          <circle cx="14.0" cy="6.0" r="0.65" fill="#FDE047" />
        </g>
      </g>`;
    },
  },
  {
    id: 'balloon',
    char: '🎈',
    name: 'Balloon',
    unicodeHex: 'U+1F388',
    category: 'objects-places',
    tags: ['balloon', 'party', 'birthday', 'celebration', 'red', 'flying', 'helium', '🎈'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#CBD5E1', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M16 3c-6 0-10 5-10 11 0 6 6 9 8.5 9.8l-1.5 2.2h6l-1.5-2.2c2.5-0.8 8.5-3.8 8.5-9.8 0-6-4-11-10-11z" />
          <path d="M16 26c-1 2-2 3 0 4s1 2 0 3" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Curved Balloon String -->
        <path d="M16 26c-1.5 1.5-1.5 3 0 4.5s1 2.5 0 4" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" fill="none" />
        <!-- Balloon Body -->
        <path d="M16 3c-6.5 0-10.5 5-10.5 11 0 6.5 6 9.5 8.5 10.3l-1.5 2.2h7l-1.5-2.2C20.5 23.5 26.5 20.5 26.5 14c0-6-4-11-10.5-11z" fill="${c.primary}" stroke="#B91C1C" stroke-width="1.2" />
        <!-- Specular Gloss Highlight -->
        <ellipse cx="12" cy="9" rx="2.5" ry="4.5" transform="rotate(-30 12 9)" fill="#FFFFFF" opacity="0.45" />
      </g>`;
    },
  },
  {
    id: 'party-popper',
    char: '🎉',
    name: 'Party Popper',
    unicodeHex: 'U+1F389',
    category: 'objects-places',
    tags: ['party popper', 'celebration', 'tada', 'congratulations', 'birthday', 'party', 'confetti', 'streamers', '🎉'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FBBF24', fillSecondary: '#EF4444', fillAccent: '#38BDF8', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <polygon points="4,28 14,14 20,20" />
          <!-- Confetti lines -->
          <path d="M18 10l6-6" />
          <path d="M22 14l6 2" />
          <path d="M14 6l2 4" />
          <circle cx="22" cy="7" r="1.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Confetti streamers & stars shooting out -->
        <line x1="17" y1="12" x2="27" y2="4" stroke="${c.secondary}" stroke-width="2" stroke-linecap="round" />
        <line x1="20" y1="16" x2="29" y2="18" stroke="${c.accent}" stroke-width="2" stroke-linecap="round" />
        <line x1="13" y1="9" x2="16" y2="3" stroke="#22C55E" stroke-width="2" stroke-linecap="round" />
        <!-- Floating colorful confetti dots -->
        <circle cx="22" cy="7" r="1.8" fill="${c.primary}" />
        <circle cx="26" cy="11" r="1.5" fill="#A855F7" />
        <circle cx="15" cy="5" r="1.5" fill="${c.secondary}" />
        <circle cx="21" cy="22" r="1.2" fill="${c.accent}" />
        <!-- Party Popper Cone (tilted striped horn) -->
        <polygon points="4,28 15,13 22,20" fill="${c.primary}" stroke="#D97706" stroke-width="1.2" />
        <!-- Horn colorful stripes -->
        <polygon points="7,24 11,19 13.5,21.5 9,26.5" fill="${c.secondary}" />
        <polygon points="11,19 15,13 18,16 13.5,21.5" fill="${c.accent}" />
        <!-- Open mouth rim -->
        <line x1="15" y1="13" x2="22" y2="20" stroke="#D97706" stroke-width="1.6" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'confetti-ball',
    char: '🎊',
    name: 'Confetti Ball',
    unicodeHex: 'U+1F38A',
    category: 'objects-places',
    tags: ['confetti ball', 'kusudama', 'party', 'celebration', 'congratulations', 'japanese', 'festival', 'ribbon', '🎊'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#EF4444', fillAccent: '#22C55E', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Split halves of Kusudama ball -->
          <path d="M14 6C9 6 6 10 6 15c0 2 2 4 4 4l4-13z" />
          <path d="M18 6c5 0 8 4 8 9 0 2-2 4-4 4l-4-13z" />
          <!-- Raining confetti streamers -->
          <path d="M12 21c-2 2-3 5-1 8" />
          <path d="M16 21c0 3 2 5 0 8" />
          <path d="M20 21c2 2 3 5 1 8" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Confetti Ribbons Streamers Falling -->
        <path d="M11 20c-2 3-3 6-1 9" stroke="${c.secondary}" stroke-width="2" stroke-linecap="round" fill="none" />
        <path d="M16 20c0 3 2 6 0 9" stroke="${c.accent}" stroke-width="2" stroke-linecap="round" fill="none" />
        <path d="M21 20c2 3 3 6 1 9" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" fill="none" />
        <!-- Confetti flakes -->
        <circle cx="9" cy="24" r="1.2" fill="#FBBF24" />
        <circle cx="23" cy="25" r="1.2" fill="#EC4899" />
        <!-- Golden Kusudama Ball Left Half -->
        <path d="M14 6C8.5 6 5.5 10 5.5 15c0 2.5 2 4.5 4.5 4.5l4-13.5z" fill="${c.primary}" stroke="#B45309" stroke-width="1.2" />
        <!-- Golden Kusudama Ball Right Half -->
        <path d="M18 6c5.5 0 8.5 4 8.5 9 0 2.5-2 4.5-4.5 4.5L18 6z" fill="${c.primary}" stroke="#B45309" stroke-width="1.2" />
        <!-- Hanging tassel string top -->
        <line x1="16" y1="2" x2="16" y2="6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'tanabata-tree',
    char: '🎋',
    name: 'Tanabata Tree',
    unicodeHex: 'U+1F38B',
    category: 'objects-places',
    tags: ['tanabata tree', 'tanabata', 'bamboo', 'wishes', 'japanese', 'star festival', 'festival', 'tanzaku', '🎋'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#22C55E', fillSecondary: '#EF4444', fillAccent: '#38BDF8', stroke: '#15803D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Bamboo stalk -->
          <line x1="10" y1="29" x2="22" y2="4" />
          <!-- Leaves -->
          <path d="M22 4c2 3 5 4 8 4-3 1-6 0-8-4z" />
          <path d="M18 10c3 1 6 3 7 6-3 0-6-2-7-6z" />
          <!-- Wish paper strips (Tanzaku) -->
          <rect x="12" y="11" width="3.5" height="7" rx="0.5" />
          <rect x="19" y="15" width="3.5" height="7" rx="0.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Green Bamboo Stalk with nodes -->
        <line x1="10" y1="29" x2="22" y2="4" stroke="${c.primary}" stroke-width="2.8" stroke-linecap="round" />
        <circle cx="14" cy="20.5" r="1.8" fill="#15803D" />
        <circle cx="18" cy="12.5" r="1.8" fill="#15803D" />
        <!-- Pointed Bamboo Foliage Leaves -->
        <path d="M22 4c3 2 6 2 9 1-3 3-6 3-9-1z" fill="${c.primary}" stroke="#15803D" stroke-width="0.8" />
        <path d="M18 10c4 0 7 2 9 5-3 1-7-1-9-5z" fill="${c.primary}" stroke="#15803D" stroke-width="0.8" />
        <path d="M14 18c3-1 6 0 7 3-3 1-5 0-7-3z" fill="${c.primary}" stroke="#15803D" stroke-width="0.8" />
        <!-- Red Tanzaku Wish Strip Left -->
        <rect x="9" y="12" width="3.8" height="8" rx="0.6" fill="${c.secondary}" stroke="#991B1B" stroke-width="0.6" />
        <line x1="11" y1="10" x2="11" y2="12" stroke="#FFFFFF" stroke-width="0.8" />
        <!-- Blue Tanzaku Wish Strip Right -->
        <rect x="19" y="16" width="3.8" height="8" rx="0.6" fill="${c.accent}" stroke="#0284C7" stroke-width="0.6" />
        <line x1="21" y1="14" x2="21" y2="16" stroke="#FFFFFF" stroke-width="0.8" />
        <!-- Yellow Tanzaku Wish Strip -->
        <rect x="6" y="21" width="3.5" height="7" rx="0.6" fill="#FDE047" stroke="#CA8A04" stroke-width="0.6" />
      </g>`;
    },
  },
  {
    id: 'crossed-flags',
    char: '🎌',
    name: 'Crossed Flags',
    unicodeHex: 'U+1F38C',
    category: 'objects-places',
    tags: ['crossed flags', 'flags', 'japanese', 'japan', 'celebration', 'holiday', 'national', '🎌'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FFFFFF', fillSecondary: '#EF4444', stroke: '#94A3B8' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Crossed poles -->
          <line x1="5" y1="28" x2="23" y2="5" />
          <line x1="27" y1="28" x2="9" y2="5" />
          <!-- Left Flag -->
          <polygon points="9,5 3,8 3,17 14,14" />
          <circle cx="7" cy="11" r="2" />
          <!-- Right Flag -->
          <polygon points="23,5 29,8 29,17 18,14" />
          <circle cx="25" cy="11" r="2" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Wooden Poles with Gold Finial Balls -->
        <line x1="5" y1="28" x2="23" y2="5" stroke="#78350F" stroke-width="1.8" stroke-linecap="round" />
        <line x1="27" y1="28" x2="9" y2="5" stroke="#78350F" stroke-width="1.8" stroke-linecap="round" />
        <circle cx="9" cy="5" r="1.5" fill="#FBBF24" stroke="#D97706" stroke-width="0.5" />
        <circle cx="23" cy="5" r="1.5" fill="#FBBF24" stroke="#D97706" stroke-width="0.5" />
        <!-- Left Japanese Flag (white with red sun circle) -->
        <polygon points="9,5.5 3,9 3,17.5 13.5,14" fill="${c.primary}" stroke="#CBD5E1" stroke-width="0.8" />
        <circle cx="7" cy="11.5" r="2.2" fill="${c.secondary}" />
        <!-- Right Japanese Flag -->
        <polygon points="23,5.5 29,9 29,17.5 18.5,14" fill="${c.primary}" stroke="#CBD5E1" stroke-width="0.8" />
        <circle cx="25" cy="11.5" r="2.2" fill="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'pine-decoration',
    char: '🎍',
    name: 'Pine Decoration',
    unicodeHex: 'U+1F38D',
    category: 'objects-places',
    tags: ['pine decoration', 'kadomatsu', 'new year', 'bamboo', 'pine', 'japanese', 'tradition', '🎍'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#22C55E', fillSecondary: '#D97706', fillAccent: '#16A34A', stroke: '#15803D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- 3 Angled cut bamboo shoots -->
          <path d="M14 6l4-3v16h-4z" />
          <path d="M10 10l4-3v12h-4z" />
          <path d="M18 10l4-3v12h-4z" />
          <!-- Woven straw pot base -->
          <rect x="8" y="19" width="16" height="9" rx="2" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Center Tall Diagonally Cut Bamboo Shoot -->
        <polygon points="14,6 18,3 18,20 14,20" fill="${c.primary}" stroke="#15803D" stroke-width="0.8" />
        <ellipse cx="16" cy="4.5" rx="2" ry="1.2" fill="#86EFAC" />
        <!-- Left Bamboo Shoot -->
        <polygon points="9.5,10 13.5,7 13.5,20 9.5,20" fill="${c.primary}" stroke="#15803D" stroke-width="0.8" />
        <ellipse cx="11.5" cy="8.5" rx="2" ry="1.2" fill="#86EFAC" />
        <!-- Right Bamboo Shoot -->
        <polygon points="18.5,10 22.5,7 22.5,20 18.5,20" fill="${c.primary}" stroke="#15803D" stroke-width="0.8" />
        <ellipse cx="20.5" cy="8.5" rx="2" ry="1.2" fill="#86EFAC" />
        <!-- Pine Needles Sprigs Fan on Left & Right -->
        <path d="M6 18c1-3 3-5 5-6M6 20c2-2 4-3 6-4" stroke="${c.accent}" stroke-width="1.8" stroke-linecap="round" />
        <path d="M26 18c-1-3-3-5-5-6M26 20c-2-2-4-3-6-4" stroke="${c.accent}" stroke-width="1.8" stroke-linecap="round" />
        <!-- Woven Straw Rope Tub Base (Komozumi) -->
        <rect x="8" y="19" width="16" height="9" rx="2" fill="${c.secondary}" stroke="#92400E" stroke-width="1" />
        <!-- Red Mizuhiki knot cord -->
        <line x1="8" y1="23.5" x2="24" y2="23.5" stroke="#EF4444" stroke-width="1.6" />
        <circle cx="16" cy="23.5" r="1.5" fill="#EF4444" />
      </g>`;
    },
  },
  {
    id: 'japanese-dolls',
    char: '🎎',
    name: 'Japanese Dolls',
    unicodeHex: 'U+1F38E',
    category: 'objects-places',
    tags: ['japanese dolls', 'hinamatsuri', 'dolls', 'girls day', 'emperor', 'empress', 'japan', 'tradition', '🎎'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#2563EB',
        fillSecondary: '#EF4444',
        fillAccent: '#FCD34D',
        stroke: '#E65100',
      });
      const badge = getBadgeMarkup(opts);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Shared geometry paths
      const emperorRobe = 'M6.6 15.2 C5.1 17.6 3.7 20.5 3.6 23.5 L15.0 23.5 C14.9 20.5 13.5 17.6 12.0 15.2 Z';
      const emperorHead = 'M6.2 11.8 A3.1 3.3 0 1 0 12.4 11.8 A3.1 3.3 0 1 0 6.2 11.8 Z';
      const emperorHair = 'M6.2 11.5 C6.0 8.9 7.5 7.9 9.3 7.9 C11.1 7.9 12.6 8.9 12.4 11.5 C11.7 10.1 10.6 9.5 9.3 9.3 C8.0 9.5 6.9 10.1 6.2 11.5 Z';
      const emperorCrownBase = 'M8.0 8.2 L8.0 6.7 C8.0 6.1 10.6 6.1 10.6 6.7 L10.6 8.2 Z';
      const emperorEi = 'M9.3 6.5 L9.8 1.7 L11.2 2.0 L10.3 6.5 Z';
      const emperorShaku = 'M7.4 15.7 L8.5 15.7 L8.3 20.2 L7.6 20.2 Z';

      const empressHairBack = 'M18.2 12.6 C18.0 8.9 20.1 7.2 22.7 7.2 C25.3 7.2 27.4 8.9 27.2 12.6 C26.7 14.3 25.5 14.9 24.5 14.6 L20.9 14.6 C19.9 14.9 18.7 14.3 18.2 12.6 Z';
      const empressRobe = 'M20.0 15.2 C18.5 17.6 17.1 20.5 17.0 23.5 L28.4 23.5 C28.3 20.5 26.9 17.6 25.4 15.2 Z';
      const empressHead = 'M19.6 12.0 A3.1 3.3 0 1 0 25.8 12.0 A3.1 3.3 0 1 0 19.6 12.0 Z';
      const empressHairFront = 'M19.7 11.4 C20.2 9.1 21.4 8.7 22.7 8.7 C24.0 8.7 25.2 9.1 25.7 11.4 C24.8 10.1 23.6 9.6 22.7 9.4 C21.8 9.6 20.6 10.1 19.7 11.4 Z';
      const empressCrown = 'M20.8 7.5 L21.2 5.4 L22.1 6.7 L22.7 4.9 L23.3 6.7 L24.2 5.4 L24.6 7.5 Z';
      const empressFan = 'M19.0 18.6 Q22.7 15.9 26.4 18.6 L22.7 20.9 Z';

      if (isOutline) {
        const sw = Math.max(0.95, opts.strokeWidth * 0.55);
        const fine = Math.max(0.7, sw * 0.72);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Dais & Tatami Mats -->
          <rect x="2.0" y="24.5" width="28.0" height="3.0" rx="0.7" />
          <rect x="1.6" y="27.5" width="28.8" height="2.2" rx="0.7" />
          <rect x="3.8" y="23.4" width="11.0" height="1.6" rx="0.5" />
          <rect x="17.2" y="23.4" width="11.0" height="1.6" rx="0.5" />
          <!-- Emperor (Left) -->
          <path d="${emperorRobe}" />
          <path d="M7.5 15.2 L9.3 17.8 L11.1 15.2" stroke-width="${fine}" />
          <path d="${emperorShaku}" stroke-width="${fine}" />
          <circle cx="8.5" cy="19.3" r="0.95" stroke-width="${fine}" />
          <circle cx="10.1" cy="19.3" r="0.95" stroke-width="${fine}" />
          <path d="${emperorHead}" />
          <path d="${emperorHair}" stroke-width="${fine}" />
          <path d="${emperorCrownBase}" stroke-width="${fine}" />
          <line x1="7.3" y1="7.4" x2="11.3" y2="7.4" stroke-width="${fine}" />
          <path d="${emperorEi}" stroke-width="${fine}" />
          <circle cx="8.1" cy="12.0" r="0.5" fill="${c.stroke}" stroke="none" />
          <circle cx="10.5" cy="12.0" r="0.5" fill="${c.stroke}" stroke="none" />
          <path d="M8.5 13.3 C9.0 13.8 9.6 13.8 10.1 13.3" stroke-width="${fine}" />
          <!-- Empress (Right) -->
          <path d="${empressRobe}" />
          <path d="M20.9 15.2 L22.7 17.4 L24.5 15.2" stroke-width="${fine}" />
          <path d="${empressFan}" stroke-width="${fine}" />
          <path d="M22.7 20.6 L21.2 17.7 M22.7 20.6 L22.7 17.3 M22.7 20.6 L24.2 17.7" stroke-width="${fine * 0.75}" />
          <circle cx="21.8" cy="20.5" r="0.9" stroke-width="${fine}" />
          <circle cx="23.6" cy="20.5" r="0.9" stroke-width="${fine}" />
          <path d="${empressHairBack}" />
          <path d="${empressHead}" />
          <path d="${empressHairFront}" stroke-width="${fine}" />
          <path d="${empressCrown}" stroke-width="${fine}" />
          <circle cx="21.5" cy="12.2" r="0.5" fill="${c.stroke}" stroke="none" />
          <circle cx="23.9" cy="12.2" r="0.5" fill="${c.stroke}" stroke="none" />
          <path d="M21.9 13.5 C22.4 14.0 23.0 14.0 23.5 13.5" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <!-- Red Platform & Lacquer Base -->
          <rect x="1.8" y="24.6" width="28.4" height="4.8" rx="0.8" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <line x1="2.2" y1="27.2" x2="29.8" y2="27.2" stroke="#FFFFFF" stroke-width="0.9" />
          <!-- Emperor -->
          <path d="${emperorEi}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <path d="${emperorCrownBase}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <path d="${emperorRobe}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="1.1" />
          <path d="${emperorHead}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="1.0" />
          <path d="${emperorShaku}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <circle cx="8.1" cy="12.0" r="0.55" fill="#FFFFFF" />
          <circle cx="10.5" cy="12.0" r="0.55" fill="#FFFFFF" />
          <path d="M8.5 13.3 C9.0 13.8 9.6 13.8 10.1 13.3" fill="none" stroke="#FFFFFF" stroke-width="0.75" />
          <!-- Empress -->
          <path d="${empressCrown}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <path d="${empressHairBack}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="1.0" />
          <path d="${empressRobe}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="1.1" />
          <path d="${empressHead}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="1.0" />
          <path d="${empressFan}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <circle cx="21.5" cy="12.2" r="0.55" fill="#FFFFFF" />
          <circle cx="23.9" cy="12.2" r="0.55" fill="#FFFFFF" />
          <path d="M21.9 13.5 C22.4 14.0 23.0 14.0 23.5 13.5" fill="none" stroke="#FFFFFF" stroke-width="0.75" />
        </g>`;
      }

      // Color and Duotone palettes
      const ink = '#37474F';
      const outline = isDuotone ? c.stroke : '#E65100';
      const baseBorder = isDuotone ? c.stroke : '#78350F';
      const ribStroke = isDuotone ? c.stroke : '#D97706';

      const carpetFill = isDuotone ? c.secondary : '#EF4444';
      const lacquerFill = isDuotone ? c.primary : '#451A03';
      const tatamiFill = isDuotone ? '#FFFFFF' : '#ECFDF5';
      const goldTrim = isDuotone ? c.accent : '#FBBF24';

      const empRobeFill = c.primary;
      const empRobeTrim = isDuotone ? c.secondary : '#FB8C00';
      const empSashFill = isDuotone ? c.accent : '#7C3AED';
      const empressRobeFill = c.secondary;
      const empressRobeTrim = isDuotone ? c.accent : '#FB923C';

      const skinFill = '#FFFFFF';
      const hairFill = isDuotone ? c.primary : '#1E293B';
      const collarFill = isDuotone ? c.accent : '#FEF3C7';
      const shakuFill = isDuotone ? c.accent : '#FDE68A';
      const fanFill = isDuotone ? '#FFFFFF' : '#FFFBEB';
      const fanPine = isDuotone ? c.primary : '#16A34A';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Red Dais Carpet & Lacquer Base (Hinadan) -->
        <rect x="2.0" y="24.5" width="28.0" height="3.0" rx="0.7" fill="${carpetFill}" stroke="${outline}" stroke-width="0.95" />
        <rect x="1.6" y="27.4" width="28.8" height="2.3" rx="0.7" fill="${lacquerFill}" stroke="${baseBorder}" stroke-width="0.9" />
        <!-- Lacquer Gold Floral Medallions -->
        <circle cx="6.5" cy="28.55" r="0.6" fill="${goldTrim}" />
        <circle cx="16.0" cy="28.55" r="0.7" fill="${goldTrim}" />
        <circle cx="25.5" cy="28.55" r="0.6" fill="${goldTrim}" />

        <!-- Tatami Pedestal Mats under Dolls -->
        <rect x="3.8" y="23.4" width="11.0" height="1.6" rx="0.45" fill="${tatamiFill}" stroke="${outline}" stroke-width="0.85" />
        <rect x="17.2" y="23.4" width="11.0" height="1.6" rx="0.45" fill="${tatamiFill}" stroke="${outline}" stroke-width="0.85" />

        <!-- LEFT DOLL: Emperor (Odairi-sama) -->
        <path d="${emperorRobe}" fill="${empRobeFill}" stroke="${outline}" stroke-width="1.05" />
        <!-- Layered Sleeve Border & Gold/Purple Court Sash -->
        <path d="M5.7 18.0 L4.5 22.8 M12.9 18.0 L14.1 22.8" fill="none" stroke="${empRobeTrim}" stroke-width="0.95" />
        <path d="M8.4 19.6 L10.2 19.6 L10.5 23.1 L8.1 23.1 Z" fill="${empSashFill}" stroke="${outline}" stroke-width="0.7" />
        <path d="M7.4 15.1 L9.3 18.0 L11.2 15.1 Z" fill="${collarFill}" stroke="${outline}" stroke-width="0.8" />
        <!-- Emperor Wooden Shaku Scepter & Hands -->
        <path d="${emperorShaku}" fill="${shakuFill}" stroke="${outline}" stroke-width="0.85" />
        <circle cx="8.4" cy="19.3" r="1.05" fill="${skinFill}" stroke="${outline}" stroke-width="0.9" />
        <circle cx="10.2" cy="19.3" r="1.05" fill="${skinFill}" stroke="${outline}" stroke-width="0.9" />
        <!-- Emperor Head, Hair & Kanmuri Crown -->
        <path d="${emperorHead}" fill="${skinFill}" stroke="${outline}" stroke-width="1.05" />
        <path d="${emperorHair}" fill="${hairFill}" stroke="${outline}" stroke-width="0.95" />
        <path d="${emperorEi}" fill="${hairFill}" stroke="${outline}" stroke-width="0.85" />
        <path d="${emperorCrownBase}" fill="${hairFill}" stroke="${outline}" stroke-width="0.85" />
        <line x1="7.2" y1="7.4" x2="11.4" y2="7.4" stroke="${goldTrim}" stroke-width="0.85" />
        <!-- Emperor Face (person-standing style) -->
        <circle cx="8.1" cy="12.0" r="0.6" fill="${ink}" />
        <circle cx="10.5" cy="12.0" r="0.6" fill="${ink}" />
        <path d="M8.5 13.3 C9.0 13.85 9.6 13.85 10.1 13.3" fill="none" stroke="${ink}" stroke-width="0.75" />

        <!-- RIGHT DOLL: Empress (Ohina-sama) -->
        <path d="${empressRobe}" fill="${empressRobeFill}" stroke="${outline}" stroke-width="1.05" />
        <!-- Layered Junihitoe Sleeve Trim & Flowing Orange Cords -->
        <path d="M19.1 17.8 L17.9 22.8 M26.3 17.8 L27.5 22.8" fill="none" stroke="${empressRobeTrim}" stroke-width="0.95" />
        <path d="M21.9 21.0 L21.7 23.2 M23.5 21.0 L23.7 23.2" fill="none" stroke="${goldTrim}" stroke-width="0.85" />
        <path d="M20.8 15.1 L22.7 17.6 L24.6 15.1 Z" fill="${collarFill}" stroke="${outline}" stroke-width="0.8" />
        <!-- Empress Open Folding Fan (Hiogi) & Hands -->
        <path d="${empressFan}" fill="${fanFill}" stroke="${outline}" stroke-width="0.85" />
        <path d="M22.7 20.4 L20.9 18.0 M22.7 20.4 L22.7 17.2 M22.7 20.4 L24.5 18.0" fill="none" stroke="${ribStroke}" stroke-width="0.5" />
        <circle cx="22.7" cy="18.2" r="0.65" fill="${fanPine}" />
        <circle cx="21.7" cy="20.5" r="0.95" fill="${skinFill}" stroke="${outline}" stroke-width="0.9" />
        <circle cx="23.7" cy="20.5" r="0.95" fill="${skinFill}" stroke="${outline}" stroke-width="0.9" />
        <!-- Empress Osuberakashi Hair Halo, Face & Golden Crown -->
        <path d="${empressHairBack}" fill="${hairFill}" stroke="${outline}" stroke-width="1.0" />
        <path d="${empressHead}" fill="${skinFill}" stroke="${outline}" stroke-width="1.05" />
        <path d="${empressHairFront}" fill="${hairFill}" stroke="${outline}" stroke-width="0.9" />
        <path d="${empressCrown}" fill="${goldTrim}" stroke="${outline}" stroke-width="0.85" />
        <!-- Empress Face (person-standing style) -->
        <circle cx="21.5" cy="12.2" r="0.6" fill="${ink}" />
        <circle cx="23.9" cy="12.2" r="0.6" fill="${ink}" />
        <path d="M21.9 13.5 C22.4 14.05 23.0 14.05 23.5 13.5" fill="none" stroke="${ink}" stroke-width="0.75" />
      </g>`;
    },
  },
  {
    id: 'carp-streamer',
    char: '🎏',
    name: 'Carp Streamer',
    unicodeHex: 'U+1F38F',
    category: 'objects-places',
    tags: ['carp streamer', 'koinobori', 'fish', 'flag', 'childrens day', 'windsock', 'japanese', 'tradition', '🎏'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#38BDF8', fillSecondary: '#EF4444', stroke: '#0284C7' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <line x1="6" y1="3" x2="6" y2="29" />
          <path d="M6 6c5-2 15-2 20 0l-3 4 3 4c-5 2-15 2-20 0" />
          <path d="M6 16c4-1 12-1 16 0l-2 3 2 3c-4 1-12 1-16 0" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Wooden Pole with Gold Pinwheel Ball -->
        <line x1="6" y1="3" x2="6" y2="29" stroke="#78350F" stroke-width="2" stroke-linecap="round" />
        <circle cx="6" cy="3" r="1.8" fill="#FBBF24" stroke="#D97706" stroke-width="0.5" />
        <!-- Top Big Blue Carp (Magoi) -->
        <path d="M6 6.5c5-2 15-2 21 0l-3.5 4 3.5 4c-6 2-16 2-21 0V6.5z" fill="${c.primary}" stroke="#0369A1" stroke-width="1" />
        <circle cx="10" cy="10.5" r="1.5" fill="#FFFFFF" />
        <circle cx="9.5" cy="10.5" r="0.8" fill="#0F172A" />
        <path d="M14 8c1 1.5 1 3.5 0 5" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" fill="none" opacity="0.75" />
        <path d="M18 8.5c1 1.2 1 2.8 0 4" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" fill="none" opacity="0.75" />
        <!-- Bottom Red Carp (Higoi) -->
        <path d="M6 16.5c4-1.5 12-1.5 17 0l-2.5 3 2.5 3c-5 1.5-13 1.5-17 0v-6z" fill="${c.secondary}" stroke="#B91C1C" stroke-width="1" />
        <circle cx="9.5" cy="19.5" r="1.2" fill="#FFFFFF" />
        <circle cx="9.2" cy="19.5" r="0.6" fill="#0F172A" />
        <path d="M13 18c0.8 1 0.8 2 0 3" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round" fill="none" opacity="0.75" />
      </g>`;
    },
  },
  {
    id: 'wind-chime',
    char: '🎐',
    name: 'Wind Chime',
    unicodeHex: 'U+1F390',
    category: 'objects-places',
    tags: ['wind chime', 'furin', 'glass', 'summer', 'breeze', 'japanese', 'bell', 'tradition', '🎐'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#38BDF8', fillSecondary: '#EF4444', stroke: '#0284C7' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <line x1="16" y1="3" x2="16" y2="7" />
          <path d="M8 15c0-5 3.5-8 8-8s8 3 8 8c-3-1-13-1-16 0z" />
          <line x1="16" y1="15" x2="16" y2="21" />
          <rect x="14" y="21" width="4" height="8" rx="0.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Top Hanging Cord -->
        <line x1="16" y1="3" x2="16" y2="7" stroke="#DC2626" stroke-width="1.4" stroke-linecap="round" />
        <!-- Clear Glass Bell (Furin) with Pink/Blue Floral pattern -->
        <path d="M8 15c0-5.5 3.5-8.5 8-8.5s8 3 8 8.5c-3-1.2-13-1.2-16 0z" fill="${c.primary}" fill-opacity="0.45" stroke="#0284C7" stroke-width="1.2" />
        <circle cx="13" cy="11.5" r="1.5" fill="#F472B6" />
        <circle cx="19" cy="12" r="1.2" fill="#F472B6" />
        <path d="M10 10c1-1.5 2.5-2 4-2.2" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round" fill="none" opacity="0.6" />
        <!-- Clapper Cord & Hanging Tanzaku Paper Strip -->
        <line x1="16" y1="14.5" x2="16" y2="21" stroke="#DC2626" stroke-width="1" />
        <rect x="14" y="21" width="4" height="8.5" rx="0.6" fill="${c.secondary}" stroke="#B91C1C" stroke-width="0.6" />
      </g>`;
    },
  },
  {
    id: 'moon-viewing',
    char: '🎑',
    name: 'Moon Viewing Ceremony',
    unicodeHex: 'U+1F391',
    category: 'objects-places',
    tags: ['moon viewing', 'tsukimi', 'harvest moon', 'dango', 'susuki', 'autumn', 'japanese', 'tradition', '🎑'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#0F172A',
        fillSecondary: '#FDE047',
        fillAccent: '#D97706',
        stroke: '#0F172A',
      });
      const badge = getBadgeMarkup(opts);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const styleId = opts.style;

      const horizonPath = 'M3.5 23.4 Q14.5 21.8 28.5 23.8 V28.5 H3.5 Z';
      const sanboTopPath = 'M6.2 21.0 H16.2 L15.7 22.8 H6.7 Z';
      const sanboBasePath = 'M8.0 22.8 H14.4 L15.1 27.6 H7.3 Z';
      const sanboNotchPath = 'M10.1 27.0 V24.7 A1.1 1.1 0 0 1 12.3 24.7 V27.0 Z';
      const plume1Path = 'M23.2 14.2 C23.6 11.7 21.9 9.4 18.0 8.2 C18.8 10.7 20.7 12.9 23.2 14.2 Z';
      const plume2Path = 'M24.5 17.4 C24.7 15.2 22.8 13.7 19.4 13.6 C20.6 15.6 22.5 16.9 24.5 17.4 Z';
      const leafLeftPath = 'M24.2 28.2 Q22.0 24.0 18.8 21.4 Q22.2 23.4 24.8 28.2 Z';
      const leafMidPath = 'M24.8 28.2 Q23.2 24.8 20.6 23.4 Q23.4 24.5 25.2 28.2 Z';
      const leafRightPath = 'M25.8 28.2 Q26.4 24.2 27.6 21.8 Q26.7 24.4 26.3 28.2 Z';

      if (isOutline) {
        const sw = opts.strokeWidth;
        const fine = Math.max(0.7, sw * 0.55);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <defs>
            <clipPath id="wimoji-moonview-clip-outline">
              <rect x="4" y="4" width="24" height="24" rx="4" />
            </clipPath>
            <mask id="wimoji-moonview-moon-mask-outline" maskUnits="userSpaceOnUse" x="4" y="4" width="24" height="24">
              <rect x="4" y="4" width="24" height="24" fill="#FFFFFF" />
              <path d="${plume1Path}" fill="#000000" stroke="#000000" stroke-width="${sw}" />
              <path d="${plume2Path}" fill="#000000" stroke="#000000" stroke-width="${sw}" />
            </mask>
            <mask id="wimoji-moonview-dango-bot-mask" maskUnits="userSpaceOnUse" x="4" y="4" width="24" height="24">
              <rect x="4" y="4" width="24" height="24" fill="#FFFFFF" />
              <circle cx="9.8" cy="17.5" r="1.4" fill="#000000" stroke="#000000" stroke-width="${sw * 0.5}" />
              <circle cx="12.6" cy="17.5" r="1.4" fill="#000000" stroke="#000000" stroke-width="${sw * 0.5}" />
            </mask>
            <mask id="wimoji-moonview-dango-mid-mask" maskUnits="userSpaceOnUse" x="4" y="4" width="24" height="24">
              <rect x="4" y="4" width="24" height="24" fill="#FFFFFF" />
              <circle cx="11.2" cy="15.35" r="1.4" fill="#000000" stroke="#000000" stroke-width="${sw * 0.5}" />
            </mask>
            <mask id="wimoji-moonview-horizon-mask" maskUnits="userSpaceOnUse" x="4" y="4" width="24" height="24">
              <rect x="4" y="4" width="24" height="24" fill="#FFFFFF" />
              <path d="${sanboBasePath}" fill="#000000" />
              <path d="${leafLeftPath}" fill="#000000" />
              <path d="${leafMidPath}" fill="#000000" />
              <path d="${leafRightPath}" fill="#000000" />
            </mask>
          </defs>
          <g clip-path="url(#wimoji-moonview-clip-outline)">
            <!-- Twinkling Night Stars -->
            <path d="M7.5 6.8 V8.4 M6.7 7.6 H8.3" stroke-width="${fine}" />
            <circle cx="11.8" cy="6.4" r="0.5" fill="${c.stroke}" stroke="none" />
            <circle cx="6.3" cy="11.4" r="0.45" fill="${c.stroke}" stroke="none" />
            <circle cx="14.0" cy="8.6" r="0.45" fill="${c.stroke}" stroke="none" />

            <!-- Harvest Full Moon (masked behind susuki plumes) -->
            <g mask="url(#wimoji-moonview-moon-mask-outline)">
              <circle cx="20.4" cy="10.2" r="4.5" />
            </g>

            <!-- Night Ground Horizon -->
            <g mask="url(#wimoji-moonview-horizon-mask)">
              <path d="M4.0 23.4 Q14.5 21.8 28.0 23.8" stroke-width="${fine}" />
            </g>

            <!-- Susuki Pampas Grass Stalks, Leaves & Plumes -->
            <path d="M24.6 28.0 Q24.9 20.5 23.2 14.2" stroke-width="${fine}" />
            <path d="M25.6 28.0 Q25.8 22.0 24.5 17.4" stroke-width="${fine}" />
            <path d="${leafLeftPath}" stroke-width="${fine}" />
            <path d="${leafMidPath}" stroke-width="${fine}" />
            <path d="${leafRightPath}" stroke-width="${fine}" />
            <path d="${plume1Path}" stroke-width="${fine}" />
            <path d="M23.2 14.2 Q21.1 10.8 18.0 8.2" stroke-width="${fine}" />
            <path d="${plume2Path}" stroke-width="${fine}" />
            <path d="M24.5 17.4 Q22.3 15.0 19.4 13.6" stroke-width="${fine}" />

            <!-- Wooden Sanbo Stand -->
            <path d="${sanboTopPath}" />
            <path d="${sanboBasePath}" />
            <path d="${sanboNotchPath}" stroke-width="${fine}" />

            <!-- Tsukimi Dango 3+2+1 Pyramid -->
            <g mask="url(#wimoji-moonview-dango-bot-mask)" stroke-width="${Math.max(0.75, sw * 0.72)}">
              <circle cx="8.4" cy="19.65" r="1.4" />
              <circle cx="11.2" cy="19.65" r="1.4" />
              <circle cx="14.0" cy="19.65" r="1.4" />
            </g>
            <g mask="url(#wimoji-moonview-dango-mid-mask)" stroke-width="${Math.max(0.75, sw * 0.72)}">
              <circle cx="9.8" cy="17.5" r="1.4" />
              <circle cx="12.6" cy="17.5" r="1.4" />
            </g>
            <circle cx="11.2" cy="15.35" r="1.4" stroke-width="${Math.max(0.75, sw * 0.72)}" />
          </g>
          <rect x="4" y="4" width="24" height="24" rx="4" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <defs>
            <clipPath id="wimoji-moonview-clip-silhouette">
              <rect x="4" y="4" width="24" height="24" rx="4" />
            </clipPath>
          </defs>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />
          <g clip-path="url(#wimoji-moonview-clip-silhouette)">
            <!-- Stars -->
            <path d="M7.5 6.5 L7.8 7.3 L8.6 7.6 L7.8 7.9 L7.5 8.7 L7.2 7.9 L6.4 7.6 L7.2 7.3 Z" fill="#FFFFFF" />
            <circle cx="11.8" cy="6.4" r="0.55" fill="#FFFFFF" />
            <circle cx="6.3" cy="11.4" r="0.45" fill="#FFFFFF" />
            <circle cx="14.0" cy="8.6" r="0.5" fill="#FFFFFF" />

            <!-- Harvest Full Moon -->
            <circle cx="20.4" cy="10.2" r="4.5" fill="#FFFFFF" />

            <!-- Ground Horizon Accent -->
            <path d="M4.0 23.4 Q14.5 21.8 28.0 23.8" fill="none" stroke="#FFFFFF" stroke-width="0.65" opacity="0.6" />

            <!-- Susuki Pampas Grass Cutout -->
            <path d="M24.6 28.0 Q24.9 20.5 23.2 14.2" fill="none" stroke="#FFFFFF" stroke-width="0.9" />
            <path d="M25.6 28.0 Q25.8 22.0 24.5 17.4" fill="none" stroke="#FFFFFF" stroke-width="0.85" />
            <path d="${leafLeftPath}" fill="#FFFFFF" />
            <path d="${leafMidPath}" fill="#FFFFFF" />
            <path d="${leafRightPath}" fill="#FFFFFF" />
            <path d="${plume1Path}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.65" />
            <path d="M23.2 14.2 Q21.1 10.8 18.0 8.2" fill="none" stroke="${c.primary}" stroke-width="0.55" />
            <path d="${plume2Path}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.6" />
            <path d="M24.5 17.4 Q22.3 15.0 19.4 13.6" fill="none" stroke="${c.primary}" stroke-width="0.5" />

            <!-- Sanbo Stand -->
            <path d="${sanboTopPath}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.55" />
            <path d="${sanboBasePath}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.55" />
            <path d="${sanboNotchPath}" fill="${c.primary}" />

            <!-- Tsukimi Dango 3+2+1 Pyramid -->
            <g fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.55">
              <circle cx="8.4" cy="19.65" r="1.4" />
              <circle cx="11.2" cy="19.65" r="1.4" />
              <circle cx="14.0" cy="19.65" r="1.4" />
              <circle cx="9.8" cy="17.5" r="1.4" />
              <circle cx="12.6" cy="17.5" r="1.4" />
              <circle cx="11.2" cy="15.35" r="1.4" />
            </g>
          </g>
        </g>`;
      }

      const skyTop = isDuotone ? c.primary : '#090E1F';
      const skyMid = isDuotone ? c.primary : '#1E1B4B';
      const skyBot = isDuotone ? c.accent : '#1E3A8A';
      const hillColor = isDuotone ? c.stroke : '#0F172A';
      const hillRim = isDuotone ? c.accent : '#1E293B';
      const moonFill = c.secondary;
      const moonCrater = isDuotone ? c.accent : '#F59E0B';
      const dangoFill = isDuotone ? '#FFFFFF' : '#FFFFFF';
      const dangoShadow = isDuotone ? c.secondary : '#CBD5E1';
      const dangoStroke = isDuotone ? c.stroke : '#64748B';
      const sanboTopFill = isDuotone ? c.accent : '#F59E0B';
      const sanboBaseFill = isDuotone ? c.primary : '#D97706';
      const sanboStroke = isDuotone ? c.stroke : '#78350F';
      const sanboNotchFill = isDuotone ? c.stroke : '#451A03';
      const stalkColor = isDuotone ? c.stroke : '#65A30D';
      const leafColor = isDuotone ? c.accent : '#22C55E';
      const leafDark = isDuotone ? c.stroke : '#15803D';
      const plumeFill = isDuotone ? c.secondary : '#FEF3C7';
      const plumeEdge = isDuotone ? c.accent : '#D97706';

      const renderDangoBall = (cx: number, cy: number) => `
        <g>
          <circle cx="${cx}" cy="${cy}" r="1.4" fill="${dangoFill}" />
          <path d="M${cx - 0.9} ${cy + 0.95} A1.25 1.25 0 0 0 ${cx + 1.15} ${cy - 0.55} A1.4 1.4 0 0 1 ${cx - 0.9} ${cy + 0.95} Z" fill="${dangoShadow}" opacity="${isDuotone ? '0.45' : '0.85'}" />
          <circle cx="${cx}" cy="${cy}" r="1.4" fill="none" stroke="${dangoStroke}" stroke-width="0.4" />
        </g>`;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-moonview-clip-${styleId}">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <linearGradient id="wimoji-moonview-sky-${styleId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${skyTop}" />
            <stop offset="55%" stop-color="${skyMid}" />
            <stop offset="100%" stop-color="${skyBot}" />
          </linearGradient>
        </defs>

        <g clip-path="url(#wimoji-moonview-clip-${styleId})">
          <!-- Midnight Harvest Sky -->
          <rect x="4" y="4" width="24" height="24" fill="url(#wimoji-moonview-sky-${styleId})" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />

          <!-- Subtle Night Stars -->
          <path d="M7.5 6.5 L7.8 7.3 L8.6 7.6 L7.8 7.9 L7.5 8.7 L7.2 7.9 L6.4 7.6 L7.2 7.3 Z" fill="${moonFill}" opacity="0.9" />
          <circle cx="11.8" cy="6.4" r="0.55" fill="${moonFill}" opacity="0.8" />
          <circle cx="6.3" cy="11.4" r="0.45" fill="#FFFFFF" opacity="0.7" />
          <circle cx="14.0" cy="8.6" r="0.45" fill="${moonFill}" opacity="0.75" />

          <!-- Harvest Full Moon Halo & Disc -->
          <circle cx="20.4" cy="10.2" r="6.5" fill="${moonFill}" opacity="${isDuotone ? '0.16' : '0.2'}" />
          <circle cx="20.4" cy="10.2" r="4.5" fill="${moonFill}" />
          <circle cx="18.7" cy="9.1" r="0.85" fill="${moonCrater}" opacity="${isDuotone ? '0.2' : '0.24'}" />
          <circle cx="21.8" cy="11.5" r="1.05" fill="${moonCrater}" opacity="${isDuotone ? '0.18' : '0.22'}" />
          <circle cx="20.7" cy="8.0" r="0.55" fill="${moonCrater}" opacity="${isDuotone ? '0.18' : '0.22'}" />

          <!-- Foreground Dark Hillside -->
          <path d="${horizonPath}" fill="${hillColor}" fill-opacity="${isDuotone ? '0.75' : '1'}" />
          <path d="M3.5 23.4 Q14.5 21.8 28.5 23.8" fill="none" stroke="${hillRim}" stroke-width="0.6" opacity="0.65" />

          <!-- Susuki (Japanese Pampas Grass) -->
          <path d="M24.6 28.2 Q24.9 20.5 23.2 14.2" fill="none" stroke="${stalkColor}" stroke-width="0.95" />
          <path d="M25.6 28.2 Q25.8 22.0 24.5 17.4" fill="none" stroke="${stalkColor}" stroke-width="0.85" />
          <path d="${leafLeftPath}" fill="${leafColor}" />
          <path d="${leafMidPath}" fill="${leafDark}" />
          <path d="${leafRightPath}" fill="${leafColor}" />

          <!-- Feathery Pampas Plumes -->
          <g>
            <path d="${plume1Path}" fill="${plumeFill}" stroke="${plumeEdge}" stroke-width="0.45" />
            <path d="M23.2 14.2 Q21.1 10.8 18.0 8.2" fill="none" stroke="${plumeEdge}" stroke-width="0.55" />
            <path d="M22.2 12.9 L21.1 10.6 M21.2 11.7 L19.8 9.6 M20.0 10.4 L18.9 8.9 M21.8 13.0 L20.0 11.9 M20.6 11.8 L19.1 10.8" fill="none" stroke="${plumeEdge}" stroke-width="0.4" opacity="0.85" />
          </g>
          <g>
            <path d="${plume2Path}" fill="${plumeFill}" stroke="${plumeEdge}" stroke-width="0.42" />
            <path d="M24.5 17.4 Q22.3 15.0 19.4 13.6" fill="none" stroke="${plumeEdge}" stroke-width="0.5" />
            <path d="M23.5 16.4 L22.0 14.6 M22.3 15.4 L20.8 14.0 M23.0 16.7 L21.3 15.8 M21.7 15.7 L20.3 14.9" fill="none" stroke="${plumeEdge}" stroke-width="0.38" opacity="0.85" />
          </g>

          <!-- Wooden Sanbo Offering Stand -->
          <path d="${sanboBasePath}" fill="${sanboBaseFill}" stroke="${sanboStroke}" stroke-width="0.55" />
          <path d="${sanboNotchPath}" fill="${sanboNotchFill}" />
          <path d="${sanboTopPath}" fill="${sanboTopFill}" stroke="${sanboStroke}" stroke-width="0.55" />
          <line x1="6.7" y1="21.45" x2="15.7" y2="21.45" stroke="#FEF3C7" stroke-width="0.45" opacity="0.65" />

          <!-- Tsukimi Dango 3+2+1 Pyramid -->
          ${renderDangoBall(8.4, 19.65)}
          ${renderDangoBall(11.2, 19.65)}
          ${renderDangoBall(14.0, 19.65)}
          ${renderDangoBall(9.8, 17.5)}
          ${renderDangoBall(12.6, 17.5)}
          ${renderDangoBall(11.2, 15.35)}
        </g>
      </g>`;
    },
  },
  {
    id: 'backpack',
    char: '🎒',
    name: 'Backpack',
    unicodeHex: 'U+1F392',
    category: 'objects-places',
    tags: ['backpack', 'randoseru', 'school', 'bag', 'satchel', 'education', 'student', 'kids', '🎒'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#B91C1C', fillAccent: '#FBBF24', stroke: '#991B1B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M8 8h16c1.5 0 2.5 1.5 2.5 3v13c0 2-1.5 3-3.5 3H9c-2 0-3.5-1-3.5-3V11c0-1.5 1-3 2.5-3z" />
          <path d="M8 8v11c0 1 1 2 2 2h12c1 0 2-1 2-2V8" />
          <rect x="14" y="19" width="4" height="3" rx="0.5" />
          <path d="M12 8V5c0-1 1.5-2 4-2s4 1 4 2v3" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Top Carrying Handle -->
        <path d="M12 8V5c0-1.2 1.8-2 4-2s4 0.8 4 2v3" stroke="${c.secondary}" stroke-width="2" stroke-linecap="round" fill="none" />
        <!-- Red Randoseru Bag Body -->
        <rect x="5.5" y="8" width="21" height="19" rx="3.5" fill="${c.primary}" stroke="#991B1B" stroke-width="1.2" />
        <!-- Front Flap -->
        <path d="M8 8v11.5c0 1.2 1 2 2.5 2h11c1.5 0 2.5-0.8 2.5-2V8H8z" fill="${c.secondary}" stroke="#7F1D1D" stroke-width="1" />
        <!-- Gold Metal Clasp Lock -->
        <rect x="14" y="19" width="4" height="3.5" rx="0.8" fill="${c.accent}" stroke="#B45309" stroke-width="0.6" />
        <!-- Side reflector rivets -->
        <circle cx="7" cy="22" r="1" fill="${c.accent}" />
        <circle cx="25" cy="22" r="1" fill="${c.accent}" />
      </g>`;
    },
  },
  {
    id: 'graduation-cap',
    char: '🎓',
    name: 'Graduation Cap',
    unicodeHex: 'U+1F393',
    category: 'objects-places',
    tags: ['graduation cap', 'mortarboard', 'degree', 'education', 'university', 'college', 'school', 'ceremony', 'graduate', '🎓'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#1E293B', fillSecondary: '#F59E0B', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <polygon points="16,5 29,11 16,17 3,11" />
          <path d="M8 14v7c0 3 3.5 5 8 5s8-2 8-5v-7" />
          <!-- Tassel -->
          <path d="M16 11l8 3v6" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Skull Cap Base below board -->
        <path d="M8 13.5v6.5c0 3.5 3.5 5.5 8 5.5s8-2 8-5.5v-6.5l-8 4-8-4z" fill="#0F172A" stroke="#020617" stroke-width="1" />
        <!-- Diamond Mortarboard Top -->
        <polygon points="16,5 29.5,11 16,17 2.5,11" fill="${c.primary}" stroke="#0F172A" stroke-width="1.2" />
        <!-- Center Button & Golden Hanging Tassel -->
        <circle cx="16" cy="11" r="1.5" fill="${c.secondary}" />
        <path d="M16 11l8 3.5v6" stroke="${c.secondary}" stroke-width="1.8" stroke-linecap="round" fill="none" />
        <rect x="23" y="20.5" width="2" height="4" rx="0.5" fill="${c.secondary}" />
      </g>`;
    },
  },
];
