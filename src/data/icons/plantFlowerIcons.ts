import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const plantFlowerIcons: WimojiIconDef[] = [
  {
    id: 'chestnut',
    char: '🌰',
    name: 'Chestnut',
    unicodeHex: 'U+1F330',
    category: 'objects-places',
    tags: ['chestnut', 'nut', 'acorn', 'autumn', 'food', 'plant'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#78350F', fillSecondary: '#D97706', stroke: '#451A03' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M16 4c-6 3-11 9-11 15 0 6 5 9 11 9s11-3 11-9c0-6-5-12-11-15z" />
          <path d="M5 21c3-2 7-3 11-3s8 1 11 3" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Nut upper body -->
        <path d="M16 4c-6 3-11 9-11 15 0 6 5 9 11 9s11-3 11-9c0-6-5-12-11-15z" fill="${c.primary}" stroke="#451A03" stroke-width="1.2" />
        <!-- Nut light base -->
        <path d="M5 19c3-2 7-3 11-3s8 1 11 3c0 5-5 9-11 9s-11-4-11-9z" fill="${c.secondary}" />
        <!-- Nut tip highlight -->
        <circle cx="16" cy="4" r="0.8" fill="#FDE68A" />
        <ellipse cx="12" cy="11" rx="2" ry="4" transform="rotate(-25 12 11)" fill="#FFFFFF" opacity="0.2" />
      </g>`;
    },
  },
  {
    id: 'seedling',
    char: '🌱',
    name: 'Seedling',
    unicodeHex: 'U+1F331',
    category: 'weather',
    tags: ['seedling', 'plant', 'sprout', 'growth', 'nature', 'spring', 'leaf'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#22C55E', fillSecondary: '#78350F', stroke: '#15803D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M16 26V13" />
          <path d="M16 13c-4-4-9-4-11 1 0 5 6 6 11-1z" />
          <path d="M16 17c4-3 9-3 11 1 0 5-6 6-11-1z" />
          <path d="M7 26h18" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Soil mound -->
        <ellipse cx="16" cy="26" rx="9" ry="2.5" fill="${c.secondary}" />
        <!-- Stem -->
        <path d="M16 26v-13" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round" />
        <!-- Left Leaf -->
        <path d="M16 13c-4-4-9-4-11 1 0 5 6 6 11-1z" fill="${c.primary}" stroke="#15803D" stroke-width="1" />
        <!-- Right Leaf -->
        <path d="M16 17c4-3 9-3 11 1 0 5-6 6-11-1z" fill="#4ADE80" stroke="#15803D" stroke-width="1" />
      </g>`;
    },
  },
  {
    id: 'evergreen-tree',
    char: '🌲',
    name: 'Evergreen Tree',
    unicodeHex: 'U+1F332',
    category: 'weather',
    tags: ['evergreen', 'tree', 'pine', 'fir', 'christmas', 'nature', 'forest'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#16A34A', fillSecondary: '#78350F', stroke: '#14532D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M16 3l-6 6h3l-5 6h3l-6 8h22l-6-8h3l-5-6h3z" />
          <path d="M14 23v6h4v-6" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Trunk -->
        <rect x="14" y="23" width="4" height="6" rx="1" fill="${c.secondary}" />
        <!-- Tier 3 (Bottom) -->
        <polygon points="16,13 5,23 27,23" fill="#15803D" stroke="#14532D" stroke-width="1" />
        <!-- Tier 2 (Middle) -->
        <polygon points="16,8 8,16 24,16" fill="${c.primary}" stroke="#14532D" stroke-width="1" />
        <!-- Tier 1 (Top) -->
        <polygon points="16,3 10,10 22,10" fill="#22C55E" stroke="#14532D" stroke-width="1" />
      </g>`;
    },
  },
  {
    id: 'deciduous-tree',
    char: '🌳',
    name: 'Deciduous Tree',
    unicodeHex: 'U+1F333',
    category: 'weather',
    tags: ['deciduous', 'tree', 'oak', 'nature', 'park', 'forest', 'green'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#22C55E', fillSecondary: '#78350F', stroke: '#15803D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M14 19v8h4v-8" />
          <path d="M11 20c-3 0-5-3-5-6 0-3 2-5 5-5 0-3 3-5 5-5s5 2 5 5c3 0 5 2 5 5 0 3-2 6-5 6z" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Trunk with branches -->
        <path d="M13 17l3 3v7h4v-7l3-3" stroke="${c.secondary}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <!-- Foliage puffs -->
        <circle cx="16" cy="9" r="6" fill="${c.primary}" />
        <circle cx="11" cy="14" r="5.5" fill="#16A34A" />
        <circle cx="21" cy="14" r="5.5" fill="#16A34A" />
        <circle cx="16" cy="15" r="5" fill="#22C55E" />
        <ellipse cx="14" cy="8" rx="2" ry="1.2" fill="#86EFAC" opacity="0.6" />
      </g>`;
    },
  },
  {
    id: 'palm-tree',
    char: '🌴',
    name: 'Palm Tree',
    unicodeHex: 'U+1F334',
    category: 'weather',
    tags: ['palm', 'tree', 'tropical', 'beach', 'island', 'summer', 'vacation'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#16A34A', fillSecondary: '#A16207', stroke: '#15803D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M13 28c3-7 3-12 2-17" />
          <path d="M15 11c-4-4-9-3-11 2 4 1 8 0 11-2z" />
          <path d="M15 11c-1-5 2-8 7-7-1 4-3 7-7 7z" />
          <path d="M15 11c4-3 8-1 12 3-4 1-8 0-12-3z" />
          <path d="M15 11c2 4 1 8-2 11-1-4-1-8 2-11z" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Curved trunk with rings -->
        <path d="M13 28c3-7 3-12 2-17" stroke="${c.secondary}" stroke-width="2.8" stroke-linecap="round" fill="none" />
        <!-- Tropical fronds -->
        <path d="M15 11c-4-4-9-3-11 2 4 1 8 0 11-2z" fill="${c.primary}" />
        <path d="M15 11c-1-5 2-8 7-7-1 4-3 7-7 7z" fill="#22C55E" />
        <path d="M15 11c4-3 8-1 12 3-4 1-8 0-12-3z" fill="#15803D" />
        <path d="M15 11c2 4 1 8-2 11-1-4-1-8 2-11z" fill="${c.primary}" />
        <!-- Coconuts -->
        <circle cx="14" cy="12" r="1.3" fill="#78350F" />
        <circle cx="16.5" cy="12.5" r="1.3" fill="#78350F" />
      </g>`;
    },
  },
  {
    id: 'cactus',
    char: '🌵',
    name: 'Cactus',
    unicodeHex: 'U+1F335',
    category: 'weather',
    tags: ['cactus', 'desert', 'plant', 'succulent', 'prickly', 'nature', 'southwest'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#16A34A', fillSecondary: '#D97706', stroke: '#14532D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M16 28V6a3 3 0 0 0-6 0v22" />
          <path d="M13 14H8a2 2 0 0 1-2-2V9a2 2 0 0 1 4 0v2" />
          <path d="M16 17h5a2 2 0 0 0 2-2v-4a2 2 0 0 0-4 0v3" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Sand patch -->
        <ellipse cx="16" cy="27" rx="8" ry="2" fill="${c.secondary}" opacity="0.6" />
        <!-- Left arm -->
        <path d="M14 15H9a2 2 0 0 1-2-2v-3a1.5 1.5 0 0 1 3 0v2h4" stroke="${c.primary}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <!-- Right arm -->
        <path d="M16 18h5a2 2 0 0 0 2-2v-4a1.5 1.5 0 0 0-3 0v3h-4" stroke="${c.primary}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        <!-- Main trunk -->
        <rect x="13.5" y="4" width="5" height="23" rx="2.5" fill="${c.primary}" stroke="#14532D" stroke-width="1" />
        <!-- Needle dots -->
        <circle cx="16" cy="8" r="0.6" fill="#86EFAC" />
        <circle cx="16" cy="14" r="0.6" fill="#86EFAC" />
        <circle cx="16" cy="20" r="0.6" fill="#86EFAC" />
      </g>`;
    },
  },
  {
    id: 'hot-pepper',
    char: '🌶',
    name: 'Hot Pepper',
    unicodeHex: 'U+1F336',
    category: 'objects-places',
    tags: ['pepper', 'chili', 'hot', 'spicy', 'red', 'vegetable', 'mexican'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#16A34A', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M19 5c2-2 4-2 6-1" />
          <path d="M19 5c-3 3-9 9-9 16 0 4 3 6 4 6 1 0 1-3 3-6s7-9 6-13z" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Pepper body -->
        <path d="M19 6c-3 3-9 8.5-9 15.5 0 3.5 2.5 5.5 3.5 5.5 1 0 1-2.5 2.5-5.5s7-8.5 6.5-12.5z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1" />
        <!-- Shiny highlight -->
        <path d="M13 13c-1.5 3-1.5 6 0 9" stroke="#FCA5A5" stroke-width="1" stroke-linecap="round" fill="none" />
        <!-- Green calyx & stem -->
        <path d="M19 6c2-2 4-2 6-1" stroke="${c.secondary}" stroke-width="1.8" stroke-linecap="round" fill="none" />
        <polygon points="17,6 20,4 23,6 20,8" fill="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'tulip',
    char: '🌷',
    name: 'Tulip',
    unicodeHex: 'U+1F337',
    category: 'weather',
    tags: ['tulip', 'flower', 'pink', 'spring', 'nature', 'bloom', 'garden'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F43F5E', fillSecondary: '#16A34A', fillAccent: '#FB7185', stroke: '#BE123C' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const leftLeaf = 'M15.4 28.4 C10.0 27.6 6.4 23.2 6.8 17.4 C9.6 19.6 13.0 23.2 15.6 27.6 Z';
      const rightLeaf = 'M16.6 28.4 C22.0 27.6 25.6 23.2 25.2 17.4 C22.4 19.6 19.0 23.2 16.4 27.6 Z';
      const leftPetal = 'M16.0 18.2 C11.0 18.2 9.0 14.5 9.2 9.4 C9.3 6.8 10.6 4.8 12.2 4.6 C14.0 6.4 15.5 9.8 16.0 14.4 Z';
      const rightPetal = 'M16.0 18.2 C21.0 18.2 23.0 14.5 22.8 9.4 C22.7 6.8 21.4 4.8 19.8 4.6 C18.0 6.4 16.5 9.8 16.0 14.4 Z';
      const centerPetal = 'M16.0 4.0 C13.2 6.8 12.6 10.8 13.4 14.8 C14.0 17.0 15.0 18.2 16.0 18.2 C17.0 18.2 18.0 17.0 18.6 14.8 C19.4 10.8 18.8 6.8 16.0 4.0 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <line x1="16.0" y1="18.2" x2="16.0" y2="28.8" />
          <path d="${leftLeaf}" />
          <path d="${rightLeaf}" />
          <path d="${leftPetal}" />
          <path d="${rightPetal}" />
          <path d="${centerPetal}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <line x1="16.0" y1="18.0" x2="16.0" y2="28.6" stroke="${c.primary}" stroke-width="2.2" />
          <path d="${leftLeaf}" fill="${c.primary}" />
          <path d="${rightLeaf}" fill="${c.primary}" />
          <path d="${leftPetal}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.65" />
          <path d="${rightPetal}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.65" />
          <path d="${centerPetal}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.85" />
        </g>`;
      }

      const outerCol = c.primary;
      const innerCol = isDuotone ? c.primary : c.accent;
      const stemCol = isDuotone ? c.secondary : c.secondary;
      const leafDark = isDuotone ? c.secondary : '#15803D';
      const leafLight = isDuotone ? c.secondary : '#22C55E';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Stem & Broad Cupping Leaves -->
        <line x1="16.0" y1="17.8" x2="16.0" y2="28.8" stroke="${stemCol}" stroke-width="2.2" />
        <path d="${leftLeaf}" fill="${leafDark}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${leafDark}" stroke-width="${fine}" />
        <path d="${rightLeaf}" fill="${leafLight}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${leafDark}" stroke-width="${fine}" />
        <!-- Overlapping Tulip Petals -->
        <path d="${leftPetal}" fill="${outerCol}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.85" />
        <path d="${rightPetal}" fill="${outerCol}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.85" />
        <path d="${centerPetal}" fill="${innerCol}" stroke="${c.stroke}" stroke-width="0.85" />
        <path d="M16.0 6.0 C14.6 8.2 14.3 11.4 14.8 14.4" stroke="#FDA4AF" stroke-width="0.9" fill="none" opacity="${isDuotone ? '0.45' : '0.7'}" />
      </g>`;
    },
  },
  {
    id: 'cherry-blossom',
    char: '🌸',
    name: 'Cherry Blossom',
    unicodeHex: 'U+1F338',
    category: 'weather',
    tags: ['cherry blossom', 'sakura', 'flower', 'pink', 'spring', 'japan', 'nature'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FBCFE8', fillSecondary: '#DB2777', stroke: '#BE185D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="16" r="3" />
          <path d="M16 13C14 7 18 7 16 3M19 15c6-2 6 2 10 0M18 18c4 4 2 7 6 9M14 18c-4 4-2 7-6 9M13 15c-6-2-6 2-10 0" />
        </g>`;
      }
      return `${badge}<g>
        <!-- 5 Petals -->
        ${[0, 72, 144, 216, 288].map(deg => `
          <g transform="rotate(${deg} 16 16)">
            <path d="M16 13c-2.5-3-2.5-6.5 0-9 2.5 2.5 2.5 6 0 9z" fill="${c.primary}" stroke="#F472B6" stroke-width="0.8" />
            <path d="M15.2 4.2L16 5.5l.8-1.3" stroke="#F472B6" stroke-width="0.8" stroke-linecap="round" fill="none" />
          </g>
        `).join('')}
        <!-- Center pistil -->
        <circle cx="16" cy="16" r="3.2" fill="${c.secondary}" />
        <circle cx="16" cy="16" r="1.5" fill="#FBBF24" />
      </g>`;
    },
  },
  {
    id: 'rose',
    char: '🌹',
    name: 'Rose',
    unicodeHex: 'U+1F339',
    category: 'weather',
    tags: ['rose', 'flower', 'red', 'love', 'romance', 'valentine', 'bloom'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#DC2626', fillSecondary: '#16A34A', fillAccent: '#EF4444', stroke: '#991B1B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const stemPath = 'M16.0 16.4 C15.5 21.0 16.2 25.0 15.8 29.0';
      const leafLeft = 'M15.6 23.4 C12.0 23.0 9.0 21.4 7.6 18.4 C10.8 18.2 13.6 19.8 15.6 22.4 Z';
      const leafRight = 'M16.1 20.4 C19.5 19.8 22.2 18.0 23.6 15.2 C20.4 15.2 17.8 16.8 16.1 19.4 Z';
      const calyxPath = 'M16.0 17.2 C13.6 17.4 11.4 16.4 10.6 14.6 C12.4 15.4 14.2 15.8 16.0 16.0 C17.8 15.8 19.6 15.4 21.4 14.6 C20.6 16.4 18.4 17.4 16.0 17.2 Z';
      const bloomBase = 'M16.0 16.4 C11.4 16.4 9.6 13.2 9.9 9.6 C10.2 6.6 12.4 4.6 16.0 4.4 C19.6 4.6 21.8 6.6 22.1 9.6 C22.4 13.2 20.6 16.4 16.0 16.4 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Stem, Thorns & Rose Leaves -->
          <path d="${stemPath}" />
          <path d="M15.7 21.2 L14.0 20.4 M16.0 25.0 L17.7 24.2" stroke-width="${fine}" />
          <path d="${leafLeft}" />
          <path d="${leafRight}" />
          <!-- Calyx & Layered Rose Blossom -->
          <path d="${calyxPath}" stroke-width="${fine}" />
          <path d="${bloomBase}" />
          <path d="M10.4 9.0 C12.6 11.4 14.4 13.6 16.0 16.2" stroke-width="${fine}" />
          <path d="M21.6 9.0 C19.4 11.4 17.6 13.6 16.0 16.2" stroke-width="${fine}" />
          <path d="M12.4 7.8 C13.4 5.6 18.6 5.6 19.6 7.8 C20.2 9.6 18.4 11.2 16.0 11.2 C13.6 11.2 11.8 9.6 12.4 7.8 Z" stroke-width="${fine}" />
          <path d="M14.4 7.6 C15.0 6.5 17.0 6.5 17.4 7.8 C17.6 8.8 16.4 9.4 15.5 9.1 C14.9 8.9 14.9 8.1 15.6 7.8" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${stemPath}" stroke="${c.primary}" stroke-width="2.1" fill="none" />
          <path d="M15.7 21.0 L13.8 20.2 L15.6 22.3 Z" fill="${c.primary}" />
          <path d="M16.0 24.8 L17.9 24.0 L16.1 26.1 Z" fill="${c.primary}" />
          <path d="${leafLeft}" fill="${c.primary}" />
          <path d="${leafRight}" fill="${c.primary}" />
          <path d="${calyxPath}" fill="${c.primary}" />
          <path d="${bloomBase}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.7" />
          <path d="M10.6 9.2 C12.8 11.4 14.5 13.4 15.9 15.8 M21.4 9.2 C19.2 11.4 17.5 13.4 16.1 15.8" stroke="#FFFFFF" stroke-width="0.95" fill="none" />
          <path d="M12.6 7.8 C13.5 5.8 18.5 5.8 19.4 7.8 C19.9 9.4 18.3 10.9 16.0 10.9 C13.7 10.9 12.1 9.4 12.6 7.8 Z" fill="none" stroke="#FFFFFF" stroke-width="0.95" />
          <path d="M14.5 7.7 C15.1 6.7 16.9 6.7 17.3 7.8 C17.5 8.7 16.4 9.3 15.6 9.0" stroke="#FFFFFF" stroke-width="0.9" fill="none" />
        </g>`;
      }

      const petalDark = isDuotone ? c.primary : '#B91C1C';
      const petalMid = c.primary;
      const petalBright = isDuotone ? c.primary : c.accent;
      const stemCol = isDuotone ? c.secondary : c.secondary;
      const leafDark = isDuotone ? c.secondary : '#15803D';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Thorny Stem & Serrated Leaves -->
        <path d="${stemPath}" stroke="${stemCol}" stroke-width="2.1" fill="none" />
        <path d="M15.7 21.0 L13.8 20.2 L15.6 22.3 Z" fill="${leafDark}" />
        <path d="M16.0 24.8 L17.9 24.0 L16.1 26.1 Z" fill="${leafDark}" />
        <path d="${leafLeft}" fill="${stemCol}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${leafDark}" stroke-width="${fine}" />
        <path d="${leafRight}" fill="${isDuotone ? c.secondary : '#22C55E'}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${leafDark}" stroke-width="${fine}" />

        <!-- Green Calyx Sepals -->
        <path d="${calyxPath}" fill="${leafDark}" stroke="${leafDark}" stroke-width="0.5" />

        <!-- Sculpted Layered Rose Petals -->
        <path d="${bloomBase}" fill="${petalDark}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.85" />
        <path d="M10.0 9.6 C9.5 12.8 11.8 16.1 16.0 16.3 C14.6 13.7 13.2 11.1 10.8 8.7 Z" fill="${petalMid}" stroke="${c.stroke}" stroke-width="0.7" />
        <path d="M22.0 9.6 C22.5 12.8 20.2 16.1 16.0 16.3 C17.4 13.7 18.8 11.1 21.2 8.7 Z" fill="${petalBright}" stroke="${c.stroke}" stroke-width="0.7" />
        <!-- Inner Furled Bud & Spiral Center -->
        <path d="M12.2 7.8 C13.2 5.4 18.8 5.4 19.8 7.8 C20.4 9.6 18.6 11.4 16.0 11.4 C13.4 11.4 11.6 9.6 12.2 7.8 Z" fill="${petalBright}" stroke="${c.stroke}" stroke-width="0.75" />
        <path d="M14.2 7.6 C14.8 6.4 17.2 6.4 17.6 7.8 C17.8 8.8 16.6 9.5 15.6 9.2 C15.0 9.0 14.9 8.1 15.7 7.8" fill="none" stroke="${c.stroke}" stroke-width="1.05" />
      </g>`;
    },
  },
  {
    id: 'hibiscus',
    char: '🌺',
    name: 'Hibiscus',
    unicodeHex: 'U+1F33A',
    category: 'weather',
    tags: ['hibiscus', 'flower', 'tropical', 'pink', 'hawaii', 'bloom', 'summer'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EC4899', fillSecondary: '#FBBF24', stroke: '#BE185D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="16" r="4" />
          <path d="M16 12C14 7 18 7 16 3M19 14c5-3 7 1 9 3M18 18c3 5 0 7 3 10M14 18c-3 5 0 7-3 10M13 14c-5-3-7 1-9 3" />
          <path d="M16 16l6-6" />
        </g>`;
      }
      return `${badge}<g>
        <!-- 5 Rounded Petals -->
        ${[0, 72, 144, 216, 288].map(deg => `
          <ellipse cx="16" cy="8.5" rx="4.5" ry="5.5" transform="rotate(${deg} 16 16)" fill="${c.primary}" stroke="#BE185D" stroke-width="0.8" />
        `).join('')}
        <!-- Darker center -->
        <circle cx="16" cy="16" r="4" fill="#BE185D" />
        <!-- Long yellow stamen -->
        <path d="M16 16l6-7" stroke="${c.secondary}" stroke-width="2" stroke-linecap="round" />
        <circle cx="22.5" cy="8.5" r="1.5" fill="#F59E0B" />
      </g>`;
    },
  },
  {
    id: 'sunflower',
    char: '🌻',
    name: 'Sunflower',
    unicodeHex: 'U+1F33B',
    category: 'weather',
    tags: ['sunflower', 'flower', 'yellow', 'summer', 'sun', 'nature', 'bloom'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FBBF24', fillSecondary: '#78350F', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="16" r="6" />
          <path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M7 25l3-3M22 10l3-3" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Golden petals around circumference -->
        ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(deg => `
          <ellipse cx="16" cy="6" rx="2" ry="4" transform="rotate(${deg} 16 16)" fill="${c.primary}" stroke="#D97706" stroke-width="0.6" />
        `).join('')}
        <!-- Rich seed center -->
        <circle cx="16" cy="16" r="6.2" fill="${c.secondary}" stroke="#451A03" stroke-width="1" />
        <circle cx="16" cy="16" r="4.5" fill="#92400E" opacity="0.6" />
        <circle cx="16" cy="16" r="2.5" fill="#78350F" />
      </g>`;
    },
  },
  {
    id: 'blossom',
    char: '🌼',
    name: 'Blossom',
    unicodeHex: 'U+1F33C',
    category: 'weather',
    tags: ['blossom', 'flower', 'yellow', 'daisy', 'bloom', 'spring', 'nature'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FEF08A', fillSecondary: '#F59E0B', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="16" r="4" />
          <path d="M16 4a4 4 0 0 0 0 8M16 20a4 4 0 0 0 0 8M4 16a4 4 0 0 0 8 0M20 16a4 4 0 0 0 8 0" />
        </g>`;
      }
      return `${badge}<g>
        <!-- 8 radiating rounded petals -->
        ${[0, 45, 90, 135, 180, 225, 270, 315].map(deg => `
          <circle cx="16" cy="8.5" r="4" transform="rotate(${deg} 16 16)" fill="${c.primary}" stroke="#FBBF24" stroke-width="0.8" />
        `).join('')}
        <!-- Golden Center -->
        <circle cx="16" cy="16" r="4.5" fill="${c.secondary}" stroke="#D97706" stroke-width="1" />
        <circle cx="14.8" cy="14.8" r="1.2" fill="#FFFFFF" opacity="0.6" />
      </g>`;
    },
  },
  {
    id: 'ear-of-corn',
    char: '🌽',
    name: 'Ear of Corn',
    unicodeHex: 'U+1F33D',
    category: 'objects-places',
    tags: ['corn', 'maize', 'ear of corn', 'vegetable', 'farm', 'harvest', 'food'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FBBF24', fillSecondary: '#16A34A', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M12 4c4-2 8 0 8 5l-2 15c-3 3-8 3-10 0z" />
          <path d="M10 24c-3-5-2-12 1-16M18 24c3-5 2-12-1-16" />
        </g>`;
      }
      return `${badge}<g transform="rotate(-30 16 16)">
        <!-- Golden Corn Cob -->
        <rect x="12" y="4" width="8" height="20" rx="4" fill="${c.primary}" stroke="#D97706" stroke-width="1" />
        <!-- Kernel Grid Lines -->
        <path d="M16 4v20M12 9h8M12 14h8M12 19h8" stroke="#D97706" stroke-width="1" />
        <!-- Husk Leaves -->
        <path d="M9 24c-2-7 1-13 4-16 0 7 2 13 5 17z" fill="${c.secondary}" stroke="#15803D" stroke-width="0.8" />
        <path d="M23 24c2-7-1-13-4-16 0 7-2 13-5 17z" fill="#22C55E" stroke="#15803D" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'sheaf-of-rice',
    char: '🌾',
    name: 'Sheaf of Rice',
    unicodeHex: 'U+1F33E',
    category: 'weather',
    tags: ['rice', 'sheaf of rice', 'grain', 'wheat', 'harvest', 'cereal', 'nature'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#65A30D', fillAccent: '#FDE047', stroke: '#B45309' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const stalks = [
        'M6.6 28.4 Q10.6 16.4 18.4 4.8',
        'M7.2 28.6 Q14.0 18.0 24.4 5.8',
        'M7.8 28.8 Q17.6 20.4 27.6 11.2',
      ];
      const leafLower = 'M7.6 27.6 Q15.0 25.4 22.8 26.2 Q16.2 23.4 8.6 25.8 Z';
      const leafSide = 'M6.8 27.4 Q5.6 19.2 9.4 12.2 Q8.0 19.6 7.8 26.8 Z';
      const grains: Array<{ x: number; y: number; rot: number; alt: boolean }> = [
        // Upper stalk
        { x: 17.6, y: 5.8, rot: 22, alt: false },
        { x: 16.0, y: 7.4, rot: -32, alt: true },
        { x: 15.2, y: 9.2, rot: 28, alt: true },
        { x: 13.6, y: 11.2, rot: -26, alt: false },
        { x: 12.8, y: 13.0, rot: 32, alt: false },
        // Center main stalk
        { x: 23.4, y: 6.8, rot: 38, alt: true },
        { x: 21.6, y: 8.6, rot: -16, alt: false },
        { x: 20.8, y: 10.6, rot: 42, alt: false },
        { x: 18.8, y: 12.6, rot: -12, alt: true },
        { x: 18.2, y: 14.6, rot: 46, alt: true },
        { x: 16.2, y: 16.6, rot: -8, alt: false },
        // Lower stalk
        { x: 26.4, y: 12.0, rot: 54, alt: false },
        { x: 24.4, y: 13.6, rot: 2, alt: true },
        { x: 23.6, y: 15.6, rot: 58, alt: true },
        { x: 21.4, y: 17.2, rot: 8, alt: false },
      ];

      const grainShape = 'M0 -2.2 C1.1 -1.2 1.1 1.2 0 2.2 C-1.1 1.2 -1.1 -1.2 0 -2.2 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          ${stalks.map(d => `<path d="${d}" stroke-width="${fine}" />`).join('')}
          <path d="${leafLower}" stroke-width="${fine}" />
          <path d="${leafSide}" stroke-width="${fine}" />
          ${grains.map(g => `<path d="${grainShape}" transform="translate(${g.x} ${g.y}) rotate(${g.rot})" stroke-width="${fine}" />`).join('')}
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          ${stalks.map(d => `<path d="${d}" stroke="${c.primary}" stroke-width="1.4" fill="none" />`).join('')}
          <path d="${leafLower}" fill="${c.primary}" />
          <path d="${leafSide}" fill="${c.primary}" />
          ${grains.map(g => `<path d="${grainShape}" transform="translate(${g.x} ${g.y}) rotate(${g.rot})" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.45" />`).join('')}
        </g>`;
      }

      const stemCol = isDuotone ? c.secondary : c.secondary;
      const goldA = c.primary;
      const goldB = isDuotone ? c.secondary : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Arching Stalks & Leaf Blades -->
        ${stalks.map(d => `<path d="${d}" stroke="${stemCol}" stroke-width="1.35" fill="none" />`).join('')}
        <path d="${leafLower}" fill="${stemCol}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="#4D7C0F" stroke-width="0.6" />
        <path d="${leafSide}" fill="#84CC16" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="#4D7C0F" stroke-width="0.6" />
        <!-- Overlapping Golden Rice Grains -->
        ${grains.map(g => `<path d="${grainShape}" transform="translate(${g.x} ${g.y}) rotate(${g.rot})" fill="${g.alt ? goldB : goldA}" stroke="${c.stroke}" stroke-width="0.6" />`).join('')}
      </g>`;
    },
  },
  {
    id: 'herb',
    char: '🌿',
    name: 'Herb',
    unicodeHex: 'U+1F33F',
    category: 'weather',
    tags: ['herb', 'leaf', 'plant', 'mint', 'basil', 'green', 'cooking'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#22C55E', fillSecondary: '#4ADE80', stroke: '#15803D' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const stemPath = 'M6.2 27.6 Q14.6 18.6 24.0 6.8';
      const leaves = [
        { d: 'M22.2 8.8 C22.4 5.8 25.0 4.2 27.8 4.4 C27.4 7.4 25.4 9.6 22.2 8.8 Z', vein: 'M22.5 8.6 L26.6 5.4', alt: false },
        { d: 'M18.6 12.6 C15.8 10.6 15.2 7.6 16.6 5.4 C19.0 7.0 20.0 9.8 18.6 12.6 Z', vein: 'M18.4 12.0 L17.0 7.0', alt: true },
        { d: 'M19.4 12.4 C21.8 10.2 25.0 10.0 27.4 11.4 C25.2 13.8 22.0 14.2 19.4 12.4 Z', vein: 'M19.8 12.3 L25.6 11.6', alt: false },
        { d: 'M14.4 17.2 C11.2 15.4 9.8 12.4 10.8 9.8 C13.6 11.4 15.4 14.2 14.4 17.2 Z', vein: 'M14.1 16.6 L11.6 11.4', alt: true },
        { d: 'M15.2 17.0 C17.8 14.8 21.4 15.0 24.0 17.0 C21.4 19.4 17.8 19.4 15.2 17.0 Z', vein: 'M15.7 17.0 L22.2 17.0', alt: false },
        { d: 'M10.4 21.8 C7.0 20.4 5.2 17.6 5.8 15.0 C8.8 16.2 11.0 18.8 10.4 21.8 Z', vein: 'M10.0 21.2 L6.8 16.4', alt: true },
        { d: 'M11.2 21.6 C14.0 19.6 17.6 20.0 20.0 22.4 C17.2 24.6 13.6 24.2 11.2 21.6 Z', vein: 'M11.8 21.7 L18.2 22.3', alt: false },
      ];

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${stemPath}" />
          ${leaves.map(l => `<path d="${l.d}" /><path d="${l.vein}" stroke-width="${fine}" />`).join('')}
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${stemPath}" stroke="${c.primary}" stroke-width="1.9" fill="none" />
          ${leaves.map(l => `<path d="${l.d}" fill="${c.primary}" /><path d="${l.vein}" stroke="#FFFFFF" stroke-width="0.75" fill="none" />`).join('')}
        </g>`;
      }

      const leafDark = c.primary;
      const leafLight = isDuotone ? c.secondary : c.secondary;
      const veinCol = isDuotone ? c.stroke : '#15803D';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Arching Herb Stem -->
        <path d="${stemPath}" stroke="${veinCol}" stroke-width="1.9" fill="none" />
        <!-- Pointed Lanceolate Herb Leaves with Midribs -->
        ${leaves.map(l => `
          <path d="${l.d}" fill="${l.alt ? leafLight : leafDark}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${veinCol}" stroke-width="0.75" />
          <path d="${l.vein}" stroke="${veinCol}" stroke-width="0.7" fill="none" opacity="0.8" />
        `).join('')}
      </g>`;
    },
  },
  {
    id: 'four-leaf-clover',
    char: '🍀',
    name: 'Four Leaf Clover',
    unicodeHex: 'U+1F340',
    category: 'weather',
    tags: ['clover', 'four leaf clover', 'lucky', 'luck', 'irish', 'nature', 'plant'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#22C55E', stroke: '#15803D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M16 16v9c0 2 2 3 4 3" />
          <path d="M16 16c-3-5-8-5-8 0s5 3 8 0z" />
          <path d="M16 16c-5-3-5-8 0-8s3 5 0 8z" />
          <path d="M16 16c3-5 8-5 8 0s-5 3-8 0z" />
          <path d="M16 16c-5 3-5 8 0 8s3-5 0-8z" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Stem -->
        <path d="M16 16v9c0 2 2 3 4 3" stroke="#15803D" stroke-width="2" stroke-linecap="round" fill="none" />
        <!-- 4 Heart leaflets -->
        ${[0, 90, 180, 270].map(deg => `
          <g transform="rotate(${deg} 16 16)">
            <path d="M16 16c-3-5-8-5-8 0s5 4 8 0z" fill="${c.primary}" stroke="#15803D" stroke-width="0.8" />
            <path d="M16 16c3-5 8-5 8 0s-5 4-8 0z" fill="#4ADE80" stroke="#15803D" stroke-width="0.8" />
          </g>
        `).join('')}
      </g>`;
    },
  },
  {
    id: 'maple-leaf',
    char: '🍁',
    name: 'Maple Leaf',
    unicodeHex: 'U+1F341',
    category: 'weather',
    tags: ['maple', 'leaf', 'autumn', 'fall', 'canada', 'orange', 'red'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EA580C', fillSecondary: '#F97316', stroke: '#9A3412' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const leafPath = 'M16.0 22.4 L22.6 23.2 L21.4 20.6 L28.2 16.8 L26.0 15.2 L27.6 11.4 L23.4 12.2 L22.6 10.0 L19.0 13.8 L20.4 7.0 L18.2 7.8 L16.0 3.4 L13.8 7.8 L11.6 7.0 L13.0 13.8 L9.4 10.0 L8.6 12.2 L4.4 11.4 L6.0 15.2 L3.8 16.8 L10.6 20.6 L9.4 23.2 Z';
      const veinsPath = 'M16.0 22.4 V6.4 M16.0 21.0 L24.8 13.4 M16.0 21.0 L7.2 13.4 M16.0 21.8 L20.8 22.1 M16.0 21.8 L11.2 22.1';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <line x1="16.0" y1="22.4" x2="16.0" y2="28.6" />
          <path d="${leafPath}" />
          <path d="${veinsPath}" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <line x1="16.0" y1="22.0" x2="16.0" y2="28.6" stroke="${c.primary}" stroke-width="2.1" />
          <path d="${leafPath}" fill="${c.primary}" />
          <path d="${veinsPath}" stroke="#FFFFFF" stroke-width="0.9" fill="none" />
        </g>`;
      }

      const veinCol = isDuotone ? c.stroke : '#9A3412';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Stem -->
        <line x1="16.0" y1="22.0" x2="16.0" y2="28.6" stroke="#7C2D12" stroke-width="2.1" />
        <!-- Sharp 5-Lobed Palmate Maple Leaf -->
        <path d="${leafPath}" fill="${c.primary}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.9" />
        <!-- Radiating Maple Midribs -->
        <path d="${veinsPath}" stroke="${veinCol}" stroke-width="1.0" fill="none" opacity="0.85" />
      </g>`;
    },
  },
  {
    id: 'fallen-leaf',
    char: '🍂',
    name: 'Fallen Leaf',
    unicodeHex: 'U+1F342',
    category: 'weather',
    tags: ['fallen leaf', 'leaves', 'autumn', 'fall', 'season', 'nature', 'brown'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#B45309', stroke: '#78350F' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const backLeaf = 'M7.4 25.0 C6.4 20.6 9.8 16.4 15.6 15.6 C18.0 15.3 19.8 16.2 20.8 17.4 C19.2 21.8 15.0 25.4 9.8 25.4 C8.6 25.4 7.8 25.2 7.4 25.0 Z';
      const backVeins = 'M5.2 27.6 Q6.6 26.0 7.8 24.8 M8.0 24.6 Q13.6 20.6 19.4 17.6 M11.4 22.0 L11.0 19.4 M14.6 20.2 L14.4 17.6 M11.6 22.2 L14.4 22.4';
      const frontLeaf = 'M15.2 14.0 C14.4 10.4 16.8 6.6 21.4 5.2 C23.8 4.5 26.0 4.8 27.2 5.6 C26.6 10.4 23.2 14.6 18.0 15.4 C16.6 15.6 15.7 14.8 15.2 14.0 Z';
      const frontVeins = 'M12.6 16.8 Q14.0 15.2 15.4 13.8 M15.6 13.6 Q20.8 9.6 26.0 6.2 M18.6 11.4 L18.2 8.8 M21.4 9.4 L21.2 7.0 M18.8 11.6 L21.8 11.8';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${backLeaf}" />
          <path d="${backVeins}" stroke-width="${fine}" />
          <path d="${frontLeaf}" />
          <path d="${frontVeins}" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${backLeaf}" fill="${c.primary}" />
          <path d="M5.2 27.6 Q6.6 26.0 7.8 24.8" stroke="${c.primary}" stroke-width="1.3" fill="none" />
          <path d="M8.4 24.4 Q13.6 20.6 19.2 17.8" stroke="#FFFFFF" stroke-width="0.9" fill="none" />
          <path d="${frontLeaf}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <path d="M12.6 16.8 Q14.0 15.2 15.4 13.8" stroke="${c.primary}" stroke-width="1.3" fill="none" />
          <path d="M15.8 13.5 Q20.8 9.6 25.8 6.4" stroke="#FFFFFF" stroke-width="0.9" fill="none" />
        </g>`;
      }

      const veinCol = isDuotone ? c.stroke : '#78350F';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Lower Drifting Russet Autumn Leaf -->
        <path d="${backLeaf}" fill="${c.secondary}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.9" />
        <path d="${backVeins}" stroke="${veinCol}" stroke-width="0.85" fill="none" opacity="0.85" />
        <!-- Upper Drifting Golden-Amber Leaf -->
        <path d="${frontLeaf}" fill="${c.primary}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.9" />
        <path d="${frontVeins}" stroke="${veinCol}" stroke-width="0.85" fill="none" opacity="0.85" />
      </g>`;
    },
  },
  {
    id: 'leaf-fluttering-in-wind',
    char: '🍃',
    name: 'Leaf Fluttering in Wind',
    unicodeHex: 'U+1F343',
    category: 'weather',
    tags: ['leaf in wind', 'fluttering', 'breeze', 'wind', 'nature', 'green', 'spring'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#22C55E', fillSecondary: '#38BDF8', fillAccent: '#4ADE80', stroke: '#15803D' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const windTop = 'M3.4 11.2 C7.8 9.0 12.0 10.8 15.2 9.0 C17.4 7.8 18.2 5.6 16.4 4.6 C14.8 3.8 13.4 5.0 14.0 6.4';
      const windMid = 'M3.2 21.4 C8.4 22.4 13.4 20.4 17.4 17.6';
      const windBot = 'M5.8 25.4 C10.4 26.0 14.6 24.6 18.4 22.4';
      const leafBig = 'M15.6 15.6 C15.2 11.4 18.4 7.4 24.4 6.6 C26.0 6.4 27.4 6.8 28.0 7.4 C27.2 12.4 23.6 16.6 18.2 16.8 C16.8 16.8 16.0 16.2 15.6 15.6 Z';
      const leafSmall = 'M19.0 24.4 C19.2 21.0 22.0 18.2 26.8 18.0 C27.8 18.0 28.6 18.3 29.0 18.8 C28.2 22.4 25.2 25.4 21.0 25.4 C19.8 25.4 19.2 24.9 19.0 24.4 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${windTop}" stroke-width="${fine}" />
          <path d="${windMid}" stroke-width="${fine}" />
          <path d="${windBot}" stroke-width="${fine}" />
          <path d="${leafBig}" />
          <path d="M13.6 17.4 L15.6 15.6 Q21.0 11.6 26.6 8.0" stroke-width="${fine}" />
          <path d="${leafSmall}" />
          <path d="M17.4 25.6 L19.2 24.2 Q23.6 21.0 27.8 19.0" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${windTop}" stroke="${c.primary}" stroke-width="1.35" fill="none" />
          <path d="${windMid}" stroke="${c.primary}" stroke-width="1.35" fill="none" />
          <path d="${windBot}" stroke="${c.primary}" stroke-width="1.2" fill="none" />
          <path d="${leafBig}" fill="${c.primary}" />
          <path d="M13.6 17.4 L15.6 15.6" stroke="${c.primary}" stroke-width="1.2" fill="none" />
          <path d="M16.2 15.2 Q21.2 11.4 26.4 8.2" stroke="#FFFFFF" stroke-width="0.9" fill="none" />
          <path d="${leafSmall}" fill="${c.primary}" />
          <path d="M17.4 25.6 L19.2 24.2" stroke="${c.primary}" stroke-width="1.1" fill="none" />
          <path d="M19.6 24.0 Q23.8 21.0 27.6 19.2" stroke="#FFFFFF" stroke-width="0.8" fill="none" />
        </g>`;
      }

      const windCol = isDuotone ? c.secondary : c.secondary;
      const leafColA = c.primary;
      const leafColB = isDuotone ? c.primary : c.accent;
      const veinCol = isDuotone ? c.stroke : '#15803D';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Swirling Wind Gusts -->
        <path d="${windTop}" stroke="${windCol}" stroke-width="1.5" fill="none" opacity="0.85" />
        <path d="${windMid}" stroke="${windCol}" stroke-width="1.5" fill="none" opacity="0.8" />
        <path d="${windBot}" stroke="${windCol}" stroke-width="1.35" fill="none" opacity="0.7" />
        <!-- Larger Fluttering Green Leaf -->
        <path d="${leafBig}" fill="${leafColA}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.9" />
        <path d="M13.6 17.4 L15.6 15.6 Q21.0 11.6 26.6 8.0" stroke="${veinCol}" stroke-width="0.95" fill="none" />
        <!-- Smaller Fluttering Leaf -->
        <path d="${leafSmall}" fill="${leafColB}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.85" />
        <path d="M17.4 25.6 L19.2 24.2 Q23.6 21.0 27.8 19.0" stroke="${veinCol}" stroke-width="0.85" fill="none" />
      </g>`;
    },
  },
  {
    id: 'mushroom',
    char: '🍄',
    name: 'Mushroom',
    unicodeHex: 'U+1F344',
    category: 'weather',
    tags: ['mushroom', 'toadstool', 'fungus', 'nature', 'forest', 'red', 'autumn'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#FEF08A', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M13 18v7c0 2 2 3 3 3s3-1 3-3v-7" />
          <path d="M4 18c0-8 6-13 12-13s12 5 12 13H4z" />
          <circle cx="16" cy="11" r="2" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Stem -->
        <path d="M13 17v7c0 2 1.5 3 3 3s3-1 3-3v-7z" fill="${c.secondary}" stroke="#D97706" stroke-width="1" />
        <!-- Red Toadstool Cap -->
        <path d="M4 18c0-8 5.5-13 12-13s12 5 12 13H4z" fill="${c.primary}" stroke="#B91C1C" stroke-width="1.2" />
        <!-- White Spots -->
        <circle cx="16" cy="10" r="2.2" fill="#FFFFFF" />
        <circle cx="9" cy="14" r="1.6" fill="#FFFFFF" />
        <circle cx="23" cy="14" r="1.6" fill="#FFFFFF" />
        <circle cx="15" cy="16" r="1.2" fill="#FFFFFF" />
      </g>`;
    },
  },
];
