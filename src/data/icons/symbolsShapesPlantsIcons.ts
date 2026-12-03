import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const symbolsShapesPlantsIcons: WimojiIconDef[] = [
  // 1. Khanda (U+1FAAF) - Sikh faith emblem
  {
    id: 'khanda-symbol',
    char: '🪯',
    name: 'Khanda Symbol',
    unicodeHex: 'U+1FAAF',
    category: 'symbols',
    tags: ['khanda', 'sikh', 'sikhism', 'sword', 'faith', 'religion', 'chakkar', 'kirpan', 'punjab', '🪯'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#7C3AED',
        fillSecondary: '#C4B5FD',
        stroke: '#5B21B6',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');

      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${Math.max(1.2, sw * 0.7)}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="3" y="3" width="26" height="26" rx="6" stroke-width="${sw}" />
          <!-- Central sword -->
          <path d="M16 7 L17.1 9.5 C17.7 12.2 17.6 15.8 17.3 18.6 H14.7 C14.4 15.8 14.3 12.2 14.9 9.5 Z" />
          <line x1="13.2" y1="19.2" x2="18.8" y2="19.2" />
          <line x1="16" y1="19.2" x2="16" y2="23.5" />
          <circle cx="16" cy="24.5" r="1" />
          <!-- Chakkar ring -->
          <circle cx="16" cy="14.5" r="3.4" />
          <!-- Left and right kirpans -->
          <path d="M14.7 24.8 C11 24.8 8 21.6 8.8 16 C9.2 13 10.6 9.8 11.4 8.6 C10.3 11.2 9.6 14.4 10 17.4 C10.4 19.8 12.2 22.2 14.5 23" />
          <path d="M17.3 24.8 C21 24.8 24 21.6 23.2 16 C22.8 13 21.4 9.8 20.6 8.6 C21.7 11.2 22.4 14.4 22 17.4 C21.6 19.8 19.8 22.2 17.5 23" />
        </g>`;
      }

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <!-- Chakkar quoit ring -->
        <circle cx="16" cy="14.5" r="3.4" fill="none" stroke="${ink}" stroke-width="1.5" />
        <!-- Central double-edged blade & hilt -->
        <path d="M16 7 L17.1 9.5 C17.7 12.2 17.6 15.8 17.3 18.6 H14.7 C14.4 15.8 14.3 12.2 14.9 9.5 Z" fill="${ink}" />
        <rect x="13" y="18.6" width="6" height="1.4" rx="0.4" fill="${ink}" />
        <rect x="15.3" y="20" width="1.4" height="3.6" rx="0.3" fill="${ink}" />
        <circle cx="16" cy="24.5" r="1.1" fill="${ink}" />
        <!-- Left and right curved kirpans -->
        <path d="M14.7 25 C11 25 8 21.6 8.8 16 C9.2 13 10.6 9.8 11.4 8.6 C10.3 11.2 9.6 14.4 10 17.4 C10.4 19.8 12.2 22.2 14.5 23 Z" fill="${ink}" />
        <path d="M17.3 25 C21 25 24 21.6 23.2 16 C22.8 13 21.4 9.8 20.6 8.6 C21.7 11.2 22.4 14.4 22 17.4 C21.6 19.8 19.8 22.2 17.5 23 Z" fill="${ink}" />
      </g>`;
    },
  },

  // 2. Heavy Equals Sign (U+1F7F0)
  {
    id: 'heavy-equals-sign',
    char: '🟰',
    name: 'Heavy Equals Sign',
    unicodeHex: 'U+1F7F0',
    category: 'symbols',
    tags: ['equals', 'heavy', 'math', 'equal sign', 'equality', 'is', 'equivalent', '🟰'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#64748B', stroke: '#334155' });
      const badge = getBadgeMarkup(opts);
      const topStroke = opts.style === 'outline' ? c.stroke : c.primary;
      const bottomStroke = opts.style === 'outline' ? c.stroke : (opts.style === 'duotone' ? c.secondary : c.primary);
      return `${badge}<g stroke-width="${opts.strokeWidth + 2}" stroke-linecap="round" fill="none">
        <path d="M6 11h20" stroke="${topStroke}" />
        <path d="M6 21h20" stroke="${bottomStroke}" />
      </g>`;
    },
  },

  // 3. Black Square Button (U+1F532)
  {
    id: 'black-square-button',
    char: '🔲',
    name: 'Black Square Button',
    unicodeHex: 'U+1F532',
    category: 'shapes-suits',
    tags: ['black square button', 'button', 'square', 'box', 'dark', 'ui', 'control', '🔲'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#334155',
        fillSecondary: '#F8FAFC',
        stroke: '#1E293B',
      });
      const badge = getBadgeMarkup(opts);

      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="3" y="3" width="26" height="26" rx="5" />
          <rect x="8.5" y="8.5" width="15" height="15" rx="2.5" />
        </g>`;
      }

      if (opts.style === 'silhouette') {
        return `${badge}<g fill="${c.primary}">
          <path d="M8 3 H24 C26.8 3 29 5.2 29 8 V24 C29 26.8 26.8 29 24 29 H8 C5.2 29 3 26.8 3 24 V8 C3 5.2 5.2 3 8 3 Z M11 8.5 C9.6 8.5 8.5 9.6 8.5 11 V21 C8.5 22.4 9.6 23.5 11 23.5 H21 C22.4 23.5 23.5 22.4 23.5 21 V11 C23.5 9.6 22.4 8.5 21 8.5 Z" fill-rule="evenodd" />
        </g>`;
      }

      const outerColor = opts.style === 'duotone' ? c.primary : '#334155';
      const innerColor = opts.style === 'duotone' ? c.secondary : '#F8FAFC';

      return `${badge}<g>
        <rect x="3" y="3" width="26" height="26" rx="5" fill="${outerColor}" stroke="#1E293B" stroke-width="0.8" />
        <rect x="8.5" y="8.5" width="15" height="15" rx="2.5" fill="${innerColor}" stroke="#CBD5E1" stroke-width="0.8" />
        <rect x="9.5" y="9.5" width="13" height="3" rx="1" fill="#FFFFFF" opacity="0.6" />
      </g>`;
    },
  },

  // 4. White Square Button (U+1F533)
  {
    id: 'white-square-button',
    char: '🔳',
    name: 'White Square Button',
    unicodeHex: 'U+1F533',
    category: 'shapes-suits',
    tags: ['white square button', 'button', 'square', 'box', 'inset', 'ui', 'control', '🔳'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#0F172A',
        fillSecondary: '#CBD5E1',
        stroke: '#475569',
      });
      const badge = getBadgeMarkup(opts);

      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="3" y="3" width="26" height="26" rx="5" />
          <rect x="8.5" y="8.5" width="15" height="15" rx="2.5" fill="${c.stroke}" />
        </g>`;
      }

      if (opts.style === 'silhouette') {
        return `${badge}<g fill="${c.secondary}">
          <rect x="3" y="3" width="26" height="26" rx="5" />
          <rect x="8.5" y="8.5" width="15" height="15" rx="2.5" fill="${c.primary}" />
        </g>`;
      }

      const outerColor = opts.style === 'duotone' ? c.secondary : '#CBD5E1';
      const innerColor = opts.style === 'duotone' ? c.primary : '#0F172A';

      return `${badge}<g>
        <rect x="3" y="3" width="26" height="26" rx="5" fill="${outerColor}" stroke="#94A3B8" stroke-width="0.8" />
        <rect x="8.5" y="8.5" width="15" height="15" rx="2.5" fill="${innerColor}" stroke="#000000" stroke-width="0.8" />
        <rect x="9.5" y="9.5" width="13" height="2" rx="0.8" fill="#334155" opacity="0.6" />
      </g>`;
    },
  },

  // 5. Diamond Shape with a Dot Inside (U+1F4A0)
  {
    id: 'diamond-shape-with-a-dot-inside',
    char: '💠',
    name: 'Diamond Shape with a Dot Inside',
    unicodeHex: 'U+1F4A0',
    category: 'shapes-suits',
    tags: ['diamond', 'dot', 'cute', 'kawaii', 'flower diamond', 'jewel', 'crystal', 'cyan', '💠'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#06B6D4',
        fillSecondary: '#38BDF8',
        fillAccent: '#FFFFFF',
        stroke: '#0891B2',
      });
      const badge = getBadgeMarkup(opts);

      // 4-lobed kawaii diamond flower path
      const flowerPath = 'M16 2.5 C17.8 7.2 20.8 10.2 25.5 12 C28.5 13.2 28.5 18.8 25.5 20 C20.8 21.8 17.8 24.8 16 29.5 C14.2 24.8 11.2 21.8 6.5 20 C3.5 18.8 3.5 13.2 6.5 12 C11.2 10.2 14.2 7.2 16 2.5 Z';

      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${flowerPath}" />
          <path d="M16 8 L24 16 L16 24 L8 16 Z" />
          <circle cx="16" cy="16" r="2.5" />
        </g>`;
      }

      if (opts.style === 'silhouette') {
        return `${badge}<g fill="${c.primary}">
          <path d="${flowerPath}" />
          <circle cx="16" cy="16" r="2.5" fill="#FFFFFF" />
        </g>`;
      }

      const pColor = c.primary;
      const sColor = opts.style === 'duotone' ? c.secondary : '#38BDF8';
      const aColor = opts.style === 'duotone' ? c.primary : '#FFFFFF';

      return `${badge}<g stroke-linejoin="round">
        <path d="${flowerPath}" fill="${pColor}" stroke="#0891B2" stroke-width="0.8" />
        <path d="M16 8 L24 16 L16 24 L8 16 Z" fill="${sColor}" opacity="0.85" />
        <!-- Facet highlights -->
        <polygon points="16,8 24,16 16,16" fill="#7DD3FC" opacity="0.4" />
        <polygon points="16,8 8,16 16,16" fill="#BAE6FD" opacity="0.6" />
        <!-- Sparkling center circle dot -->
        <circle cx="16" cy="16" r="3" fill="${aColor}" stroke="#0891B2" stroke-width="0.6" />
      </g>`;
    },
  },

  // 6. Large Blue Diamond (U+1F537)
  {
    id: 'large-blue-diamond',
    char: '🔷',
    name: 'Large Blue Diamond',
    unicodeHex: 'U+1F537',
    category: 'shapes-suits',
    tags: ['blue diamond', 'large', 'rhombus', 'gem', 'jewel', 'blue', 'geometric', '🔷'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#2563EB' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<rect x="6.5" y="6.5" width="19" height="19" rx="2" transform="rotate(45 16 16)" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<rect x="6.5" y="6.5" width="19" height="19" rx="2.5" transform="rotate(45 16 16)" fill="${c.primary}" />`;
    },
  },

  // 7. Small Blue Diamond (U+1F539)
  {
    id: 'small-blue-diamond',
    char: '🔹',
    name: 'Small Blue Diamond',
    unicodeHex: 'U+1F539',
    category: 'shapes-suits',
    tags: ['blue diamond', 'small', 'rhombus', 'gem', 'jewel', 'blue', 'geometric', '🔹'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#2563EB' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<rect x="9.5" y="9.5" width="13" height="13" rx="1.5" transform="rotate(45 16 16)" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<rect x="9.5" y="9.5" width="13" height="13" rx="2" transform="rotate(45 16 16)" fill="${c.primary}" />`;
    },
  },

  // 8. Down-Pointing Red Triangle (U+1F53B)
  {
    id: 'down-pointing-red-triangle',
    char: '🔻',
    name: 'Down-Pointing Red Triangle',
    unicodeHex: 'U+1F53B',
    category: 'shapes-suits',
    tags: ['red triangle down', 'down', 'triangle', 'arrow', 'negative', 'decrease', 'red', '🔻'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#EA580C' });
      const badge = getBadgeMarkup(opts);
      const d = 'M6.3 6.2 L25.7 6.2 Q27.9 6.2 26.8 8.1 L17.1 24.9 Q16 26.8 14.9 24.9 L5.2 8.1 Q4.1 6.2 6.3 6.2 Z';
      if (opts.style === 'outline') {
        return `${badge}<path d="${d}" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none" />`;
      }
      return `${badge}<path d="${d}" fill="${c.primary}" />`;
    },
  },

  // 9. Up-Pointing Red Triangle (U+1F53A)
  {
    id: 'up-pointing-red-triangle',
    char: '🔺',
    name: 'Up-Pointing Red Triangle',
    unicodeHex: 'U+1F53A',
    category: 'shapes-suits',
    tags: ['red triangle up', 'up', 'triangle', 'arrow', 'positive', 'increase', 'red', '🔺'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#EA580C' });
      const badge = getBadgeMarkup(opts);
      const d = 'M14.9 7.1 Q16 5.2 17.1 7.1 L26.8 23.9 Q27.9 25.8 25.7 25.8 L6.3 25.8 Q4.1 25.8 5.2 23.9 Z';
      if (opts.style === 'outline') {
        return `${badge}<path d="${d}" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none" />`;
      }
      return `${badge}<path d="${d}" fill="${c.primary}" />`;
    },
  },

  // 10. Large Orange Diamond (U+1F536)
  {
    id: 'large-orange-diamond',
    char: '🔶',
    name: 'Large Orange Diamond',
    unicodeHex: 'U+1F536',
    category: 'shapes-suits',
    tags: ['orange diamond', 'large', 'rhombus', 'amber', 'gem', 'orange', 'geometric', '🔶'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F97316', stroke: '#C2410C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<rect x="6.5" y="6.5" width="19" height="19" rx="2" transform="rotate(45 16 16)" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<rect x="6.5" y="6.5" width="19" height="19" rx="2.5" transform="rotate(45 16 16)" fill="${c.primary}" />`;
    },
  },

  // 11. Small Orange Diamond (U+1F538)
  {
    id: 'small-orange-diamond',
    char: '🔸',
    name: 'Small Orange Diamond',
    unicodeHex: 'U+1F538',
    category: 'shapes-suits',
    tags: ['orange diamond', 'small', 'rhombus', 'amber', 'gem', 'orange', 'geometric', '🔸'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F97316', stroke: '#C2410C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<rect x="9.5" y="9.5" width="13" height="13" rx="1.5" transform="rotate(45 16 16)" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" fill="none" />`;
      }
      return `${badge}<rect x="9.5" y="9.5" width="13" height="13" rx="2" transform="rotate(45 16 16)" fill="${c.primary}" />`;
    },
  },

  // 12. High Brightness Symbol (U+1F506)
  {
    id: 'high-brightness-symbol',
    char: '🔆',
    name: 'High Brightness Symbol',
    unicodeHex: 'U+1F506',
    category: 'time-media',
    tags: ['high brightness', 'brightness', 'screen', 'display', 'sun', 'bright', 'level', 'light', '🔆'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#F59E0B',
        fillSecondary: '#FBBF24',
        stroke: '#B45309',
      });
      const badge = getBadgeMarkup(opts);

      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth + 0.4}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="16" r="5" />
          <line x1="16" y1="3" x2="16" y2="7.5" />
          <line x1="16" y1="24.5" x2="16" y2="29" />
          <line x1="3" y1="16" x2="7.5" y2="16" />
          <line x1="24.5" y1="16" x2="29" y2="16" />
          <line x1="6.8" y1="6.8" x2="10" y2="10" />
          <line x1="22" y1="22" x2="25.2" y2="25.2" />
          <line x1="6.8" y1="25.2" x2="10" y2="22" />
          <line x1="22" y1="10" x2="25.2" y2="6.8" />
        </g>`;
      }

      if (opts.style === 'silhouette') {
        return `${badge}<g fill="${c.primary}" stroke="${c.primary}" stroke-width="${opts.strokeWidth + 0.4}" stroke-linecap="round">
          <circle cx="16" cy="16" r="5" stroke="none" />
          <line x1="16" y1="3" x2="16" y2="7.5" />
          <line x1="16" y1="24.5" x2="16" y2="29" />
          <line x1="3" y1="16" x2="7.5" y2="16" />
          <line x1="24.5" y1="16" x2="29" y2="16" />
          <line x1="6.8" y1="6.8" x2="10" y2="10" />
          <line x1="22" y1="22" x2="25.2" y2="25.2" />
          <line x1="6.8" y1="25.2" x2="10" y2="22" />
          <line x1="22" y1="10" x2="25.2" y2="6.8" />
        </g>`;
      }

      return `${badge}<g stroke-linecap="round">
        <!-- 8 Full Radiant Sunburst Rays -->
        <g stroke="${c.primary}" stroke-width="${opts.strokeWidth + 0.6}">
          <line x1="16" y1="3" x2="16" y2="7.5" />
          <line x1="16" y1="24.5" x2="16" y2="29" />
          <line x1="3" y1="16" x2="7.5" y2="16" />
          <line x1="24.5" y1="16" x2="29" y2="16" />
          <line x1="6.8" y1="6.8" x2="10" y2="10" />
          <line x1="22" y1="22" x2="25.2" y2="25.2" />
          <line x1="6.8" y1="25.2" x2="10" y2="22" />
          <line x1="22" y1="10" x2="25.2" y2="6.8" />
        </g>
        <!-- Radiant Glowing Center Sun -->
        <circle cx="16" cy="16" r="5.5" fill="${c.primary}" />
        <circle cx="14.5" cy="14.5" r="2.8" fill="${c.secondary}" />
        <circle cx="13.5" cy="13.5" r="1.2" fill="#FFFFFF" opacity="0.6" />
      </g>`;
    },
  },

  // 13. Low Brightness Symbol (U+1F505)
  {
    id: 'low-brightness-symbol',
    char: '🔅',
    name: 'Low Brightness Symbol',
    unicodeHex: 'U+1F505',
    category: 'time-media',
    tags: ['low brightness', 'dim', 'screen', 'display', 'sun', 'night mode', 'level', 'darker', '🔅'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#64748B',
        fillSecondary: '#94A3B8',
        stroke: '#475569',
      });
      const badge = getBadgeMarkup(opts);

      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="16" r="4" />
          <line x1="16" y1="5.5" x2="16" y2="8" />
          <line x1="16" y1="24" x2="16" y2="26.5" />
          <line x1="5.5" y1="16" x2="8" y2="16" />
          <line x1="24" y1="16" x2="26.5" y2="16" />
          <line x1="8.6" y1="8.6" x2="10.4" y2="10.4" />
          <line x1="21.6" y1="21.6" x2="23.4" y2="23.4" />
          <line x1="8.6" y1="23.4" x2="10.4" y2="21.6" />
          <line x1="21.6" y1="10.4" x2="23.4" y2="8.6" />
        </g>`;
      }

      if (opts.style === 'silhouette') {
        return `${badge}<g fill="${c.primary}" stroke="${c.primary}" stroke-width="${opts.strokeWidth}" stroke-linecap="round">
          <circle cx="16" cy="16" r="4" stroke="none" />
          <line x1="16" y1="5.5" x2="16" y2="8" />
          <line x1="16" y1="24" x2="16" y2="26.5" />
          <line x1="5.5" y1="16" x2="8" y2="16" />
          <line x1="24" y1="16" x2="26.5" y2="16" />
          <line x1="8.6" y1="8.6" x2="10.4" y2="10.4" />
          <line x1="21.6" y1="21.6" x2="23.4" y2="23.4" />
          <line x1="8.6" y1="23.4" x2="10.4" y2="21.6" />
          <line x1="21.6" y1="10.4" x2="23.4" y2="8.6" />
        </g>`;
      }

      return `${badge}<g stroke-linecap="round">
        <!-- 8 Shorter / Dimmed Rays -->
        <g stroke="${c.primary}" stroke-width="${opts.strokeWidth + 0.2}">
          <line x1="16" y1="5.5" x2="16" y2="8" />
          <line x1="16" y1="24" x2="16" y2="26.5" />
          <line x1="5.5" y1="16" x2="8" y2="16" />
          <line x1="24" y1="16" x2="26.5" y2="16" />
          <line x1="8.6" y1="8.6" x2="10.4" y2="10.4" />
          <line x1="21.6" y1="21.6" x2="23.4" y2="23.4" />
          <line x1="8.6" y1="23.4" x2="10.4" y2="21.6" />
          <line x1="21.6" y1="10.4" x2="23.4" y2="8.6" />
        </g>
        <!-- Hollow/Dimmed Center Circle -->
        <circle cx="16" cy="16" r="4.5" fill="${c.secondary}" stroke="${c.primary}" stroke-width="1.2" />
        <circle cx="16" cy="16" r="2.2" fill="#FFFFFF" opacity="0.4" />
      </g>`;
    },
  },

  // 14. Repeat Button (U+1F501)
  {
    id: 'repeat-button',
    char: '🔁',
    name: 'Repeat Button',
    unicodeHex: 'U+1F501',
    category: 'time-media',
    tags: ['repeat', 'loop', 'media', 'player', 'arrows', 'circle', 'cycle', 'music', '🔁'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#3B82F6',
        fillSecondary: '#93C5FD',
        stroke: '#1D4ED8',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Rounded Button Backdrop Badge -->
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <!-- Top clockwise loop arrow -->
        <path d="M8.5 14.5 V11.5 C8.5 10 9.8 8.8 11.5 8.8 H20.5" stroke="${ink}" stroke-width="${o ? sw : 2.2}" fill="none" />
        <polygon points="19.5,5.8 24.2,8.8 19.5,11.8" fill="${ink}" />
        <!-- Bottom clockwise loop arrow -->
        <path d="M23.5 17.5 V20.5 C23.5 22 22.2 23.2 20.5 23.2 H11.5" stroke="${ink}" stroke-width="${o ? sw : 2.2}" fill="none" />
        <polygon points="12.5,20.2 7.8,23.2 12.5,26.2" fill="${ink}" />
      </g>`;
    },
  },

  // 15. Repeat Single (U+1F502)
  {
    id: 'repeat-single',
    char: '🔂',
    name: 'Repeat Single',
    unicodeHex: 'U+1F502',
    category: 'time-media',
    tags: ['repeat single', 'repeat one', 'loop once', 'media', 'player', 'music', 'track', '1', '🔂'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#3B82F6',
        fillSecondary: '#93C5FD',
        stroke: '#1D4ED8',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <path d="M8.5 14.5 V11.5 C8.5 10 9.8 8.8 11.5 8.8 H20.5" stroke="${ink}" stroke-width="${o ? sw : 2.2}" fill="none" />
        <polygon points="19.5,5.8 24.2,8.8 19.5,11.8" fill="${ink}" />
        <path d="M23.5 17.5 V20.5 C23.5 22 22.2 23.2 20.5 23.2 H11.5" stroke="${ink}" stroke-width="${o ? sw : 2.2}" fill="none" />
        <polygon points="12.5,20.2 7.8,23.2 12.5,26.2" fill="${ink}" />
        <!-- Center Numeral '1' -->
        <g stroke="${ink}" stroke-width="${o ? sw : 2.1}" fill="none">
          <polyline points="14.5,14 16.5,12.5 16.5,19.5" />
          <line x1="14.2" y1="19.5" x2="18.8" y2="19.5" />
        </g>
      </g>`;
    },
  },

  // 16. Twisted Rightwards Arrows (U+1F500)
  {
    id: 'twisted-rightwards-arrows',
    char: '🔀',
    name: 'Twisted Rightwards Arrows',
    unicodeHex: 'U+1F500',
    category: 'time-media',
    tags: ['shuffle', 'twisted arrows', 'random', 'music', 'media', 'cross', 'tracks', 'player', '🔀'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#3B82F6',
        fillSecondary: '#93C5FD',
        stroke: '#1D4ED8',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <!-- Bottom-left to top-right path -->
        <path d="M6.5 21 H10 C12.5 21 14 18 15 16.5" stroke="${ink}" stroke-width="${o ? sw : 2.2}" fill="none" />
        <path d="M17 15.5 C18 14 19.5 11 21.5 11" stroke="${ink}" stroke-width="${o ? sw : 2.2}" fill="none" />
        <polygon points="19.5,7.8 24.2,11 19.5,14.2" fill="${ink}" />
        <!-- Top-left to bottom-right path -->
        <path d="M6.5 11 H10 C12.5 11 14.5 15 16 17 C17.5 19 19.5 21 21.5 21" stroke="${ink}" stroke-width="${o ? sw : 2.2}" fill="none" />
        <polygon points="19.5,17.8 24.2,21 19.5,24.2" fill="${ink}" />
      </g>`;
    },
  },

  // 17. Up-Pointing Small Red Triangle (U+1F53C)
  {
    id: 'up-pointing-small-red-triangle',
    char: '🔼',
    name: 'Up-Pointing Small Red Triangle',
    unicodeHex: 'U+1F53C',
    category: 'shapes-suits',
    tags: ['up-pointing small red triangle', 'up button', 'triangle', 'arrow', 'up', 'button', 'red', '🔼'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#3B82F6',
        fillSecondary: '#93C5FD',
        stroke: '#1D4ED8',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <polygon points="16,9.5 23,21.5 9,21.5" fill="${o ? 'none' : ink}" stroke="${o ? ink : 'none'}" stroke-width="${o ? sw : 0}" />
      </g>`;
    },
  },

  // 18. Down-Pointing Small Red Triangle (U+1F53D)
  {
    id: 'down-pointing-small-red-triangle',
    char: '🔽',
    name: 'Down-Pointing Small Red Triangle',
    unicodeHex: 'U+1F53D',
    category: 'shapes-suits',
    tags: ['down-pointing small red triangle', 'down button', 'triangle', 'arrow', 'down', 'button', 'red', '🔽'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#3B82F6',
        fillSecondary: '#93C5FD',
        stroke: '#1D4ED8',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <polygon points="9,10.5 23,10.5 16,22.5" fill="${o ? 'none' : ink}" stroke="${o ? ink : 'none'}" stroke-width="${o ? sw : 0}" />
      </g>`;
    },
  },

  // 19. Wilted Flower (U+1F940)
  {
    id: 'wilted-flower',
    char: '🥀',
    name: 'Wilted Flower',
    unicodeHex: 'U+1F940',
    category: 'objects-places',
    tags: ['wilted flower', 'dying rose', 'drooping', 'dead flower', 'sad', 'rose', 'faded', '🥀'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#9F1239',
        fillSecondary: '#4D7C0F',
        fillAccent: '#BE123C',
        stroke: '#881337',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const stemPath = 'M17.2 29.0 C18.8 22.8 20.0 15.6 18.6 9.8 C17.8 6.6 13.8 6.4 11.4 10.6';
      const wiltedLeaf = 'M18.8 18.8 C22.2 19.2 24.4 21.8 23.6 25.0 C20.8 24.6 19.0 22.2 18.8 18.8 Z';
      const outerBloom = 'M11.6 10.6 C8.4 10.2 6.2 12.2 5.8 15.2 C5.5 17.8 7.0 20.0 9.6 20.6 C12.0 21.2 14.0 19.4 14.2 16.8 C14.4 14.2 13.2 12.0 11.6 10.6 Z';
      const fallingPetal = 'M6.0 24.6 C7.4 24.0 9.0 25.0 9.2 26.6 C7.8 27.2 6.2 26.4 6.0 24.6 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Bent Drooping Stem & Wilted Leaf -->
          <path d="${stemPath}" />
          <path d="${wiltedLeaf}" />
          <!-- Wilted Calyx & Hanging Rose Petals -->
          <path d="M11.4 10.6 C10.4 9.2 9.2 9.2 8.4 10.0 M11.4 10.6 C12.8 9.8 13.8 10.4 14.2 11.6" stroke-width="${fine}" />
          <path d="${outerBloom}" />
          <path d="M7.6 14.2 C7.8 16.4 9.6 17.8 11.4 17.2 C12.4 16.8 12.8 15.2 11.8 14.2" stroke-width="${fine}" />
          <!-- Fallen Petal -->
          <path d="${fallingPetal}" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${stemPath}" stroke="${c.primary}" stroke-width="2.0" fill="none" />
          <path d="${wiltedLeaf}" fill="${c.primary}" />
          <path d="${outerBloom}" fill="${c.primary}" />
          <path d="M7.6 14.2 C7.8 16.4 9.6 17.8 11.4 17.2 C12.4 16.8 12.8 15.2 11.8 14.2" stroke="#FFFFFF" stroke-width="0.95" fill="none" />
          <path d="${fallingPetal}" fill="${c.primary}" />
        </g>`;
      }

      const petalDark = c.primary;
      const petalMid = isDuotone ? c.primary : c.accent;
      const stemCol = isDuotone ? c.secondary : c.secondary;
      const leafCol = isDuotone ? c.secondary : '#65A30D';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Bent Snapped Stem & Drooping Olive Leaf -->
        <path d="${stemPath}" stroke="${stemCol}" stroke-width="2.0" fill="none" />
        <path d="${wiltedLeaf}" fill="${leafCol}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${stemCol}" stroke-width="${fine}" />
        <!-- Wilted Calyx Sepals -->
        <path d="M11.4 10.6 C10.0 9.0 8.8 9.2 8.2 10.4 M11.4 10.6 C13.0 9.8 14.0 10.4 14.4 11.8" stroke="${stemCol}" stroke-width="1.15" fill="none" />
        <!-- Limp Hanging Rose Blossom -->
        <path d="${outerBloom}" fill="${petalDark}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.85" />
        <path d="M7.4 13.8 C6.8 16.2 8.0 18.6 10.2 19.4 C11.8 19.8 13.0 18.4 12.6 16.2 C12.2 14.2 10.0 13.0 7.4 13.8 Z" fill="${petalMid}" stroke="${c.stroke}" stroke-width="0.7" />
        <path d="M8.6 14.8 C8.8 16.2 10.0 17.0 11.0 16.4" stroke="${c.stroke}" stroke-width="0.9" fill="none" />
        <!-- Detached Fallen Petal -->
        <path d="${fallingPetal}" fill="${petalMid}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.7" />
      </g>`;
    },
  },

  // 20. Lotus (U+1FAB7)
  {
    id: 'lotus',
    char: '🪷',
    name: 'Lotus',
    unicodeHex: 'U+1FAB7',
    category: 'objects-places',
    tags: ['lotus', 'flower', 'blossom', 'buddhism', 'hinduism', 'zen', 'pond', 'peace', 'pink', '🪷'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#EC4899',
        fillSecondary: '#10B981',
        fillAccent: '#FBBF24',
        stroke: '#BE185D',
      });
      const badge = getBadgeMarkup(opts);

      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Center petal -->
          <path d="M16 5 C14 10 13.5 16 16 21 C18.5 16 18 10 16 5 Z" />
          <!-- Inner petals -->
          <path d="M14 8 C10 12 9.5 17 15 22 C13 18 13 13 14 8 Z" />
          <path d="M18 8 C22 12 22.5 17 17 22 C19 18 19 13 18 8 Z" />
          <!-- Outer cupped petals -->
          <path d="M10 13 C5 17 5 22 13 23" />
          <path d="M22 13 C27 17 27 22 19 23" />
          <!-- Water ripple base -->
          <path d="M5 25 C10 27.5 22 27.5 27 25" />
        </g>`;
      }

      if (opts.style === 'silhouette') {
        return `${badge}<g fill="${c.primary}">
          <path d="M16 5 C14 10 13.5 16 16 21 C18.5 16 18 10 16 5 Z" />
          <path d="M14 8 C10 12 9.5 17 15 22 C13 18 13 13 14 8 Z" />
          <path d="M18 8 C22 12 22.5 17 17 22 C19 18 19 13 18 8 Z" />
          <path d="M10 13 C5 17 5 22 13 23 C8 21 8 16 10 13 Z" />
          <path d="M22 13 C27 17 27 22 19 23 C24 21 24 16 22 13 Z" />
          <ellipse cx="16" cy="25" rx="11" ry="2" />
        </g>`;
      }

      const petalMain = opts.style === 'duotone' ? c.primary : '#EC4899';
      const petalLight = opts.style === 'duotone' ? c.secondary : '#F472B6';
      const stamenColor = opts.style === 'duotone' ? c.primary : '#FBBF24';
      const waterColor = opts.style === 'duotone' ? c.secondary : '#10B981';

      return `${badge}<g stroke-linejoin="round">
        <!-- Floating water pad ripples -->
        <ellipse cx="16" cy="25.5" rx="11" ry="2.5" fill="${waterColor}" opacity="0.8" />
        <!-- Outer left cupped petal -->
        <path d="M10 13 C4.5 17 5 22.5 14 23.5 C8.5 21.5 8 16 10 13 Z" fill="#DB2777" stroke="#BE185D" stroke-width="0.8" />
        <!-- Outer right cupped petal -->
        <path d="M22 13 C27.5 17 27 22.5 18 23.5 C23.5 21.5 24 16 22 13 Z" fill="#DB2777" stroke="#BE185D" stroke-width="0.8" />
        <!-- Inner left petal -->
        <path d="M14 8 C9.5 12 9 17.5 15.5 22.5 C13 18 13 13 14 8 Z" fill="${petalMain}" stroke="#BE185D" stroke-width="0.8" />
        <!-- Inner right petal -->
        <path d="M18 8 C22.5 12 23 17.5 16.5 22.5 C19 18 19 13 18 8 Z" fill="${petalMain}" stroke="#BE185D" stroke-width="0.8" />
        <!-- Central upright petal -->
        <path d="M16 5 C13.5 10 13 16 16 21.5 C19 16 18.5 10 16 5 Z" fill="${petalLight}" stroke="#BE185D" stroke-width="0.8" />
        <!-- Golden stamen center -->
        <ellipse cx="16" cy="20.5" rx="2.5" ry="1.2" fill="${stamenColor}" />
      </g>`;
    },
  },

  // 21. White Flower (U+1F4AE)
  {
    id: 'white-flower',
    char: '💮',
    name: 'White Flower',
    unicodeHex: 'U+1F4AE',
    category: 'objects-places',
    tags: ['white flower', 'japanese stamp', 'cherry blossom', 'sakura', 'good job', 'seal', 'rosette', '💮'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#DC2626',
        fillSecondary: '#FFFFFF',
        fillAccent: '#F59E0B',
        stroke: '#B91C1C',
      });
      const badge = getBadgeMarkup(opts);

      // Stylized 5-lobed notched cherry blossom seal
      const outerSeal = 'M16 3 C17.5 4.5 18 6 19.5 4 C22 5.5 24.5 7 24.5 9.5 C26.5 11 28 12.5 27 15 C28.5 17 28.5 19.5 26.5 21.5 C26 23.8 24 25.5 22 26.5 C20 28.5 18 28 16 29 C14 28 12 28.5 10 26.5 C8 25.5 6 23.8 5.5 21.5 C3.5 19.5 3.5 17 5 15 C4 12.5 5.5 11 7.5 9.5 C7.5 7 10 5.5 12.5 4 C14 6 14.5 4.5 16 3 Z';

      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${outerSeal}" />
          <circle cx="16" cy="16" r="6" />
          <circle cx="16" cy="16" r="2.5" />
        </g>`;
      }

      if (opts.style === 'silhouette') {
        return `${badge}<g fill="${c.primary}">
          <path d="${outerSeal}" />
          <circle cx="16" cy="16" r="2.5" fill="#FFFFFF" />
        </g>`;
      }

      const sealColor = opts.style === 'duotone' ? c.primary : '#DC2626';
      const petalColor = opts.style === 'duotone' ? c.secondary : '#FFFFFF';

      return `${badge}<g stroke-linejoin="round">
        <!-- Outer Stamp Ink Contour -->
        <path d="${outerSeal}" fill="${sealColor}" stroke="#B91C1C" stroke-width="0.8" />
        <!-- Inner Petal Cutout / Stamp Stamp Pattern -->
        <path d="M16 5.5 C17 6.8 17.5 7.8 18.5 6.5 C20.5 7.6 22.5 8.8 22.5 10.8 C24 12 25 13.2 24.2 15 C25.2 16.5 25.2 18.5 23.5 20 C23 21.8 21.5 23 20 23.8 C18.5 25.2 17 25 16 25.8 C15 25 13.5 25.2 12 23.8 C10.5 23 9 21.8 8.5 20 C6.8 18.5 6.8 16.5 7.8 15 C7 13.2 8 12 9.5 10.8 C9.5 8.8 11.5 7.6 13.5 6.5 C14.5 7.8 15 6.8 16 5.5 Z" fill="${petalColor}" />
        <!-- Center Stamp Lines / Rosette Core -->
        <circle cx="16" cy="16" r="5" fill="none" stroke="${sealColor}" stroke-width="1.2" />
        <circle cx="16" cy="16" r="2.5" fill="${sealColor}" />
        <circle cx="16" cy="16" r="1.2" fill="#F59E0B" />
      </g>`;
    },
  },

  // 22. Hyacinth (U+1FABB)
  {
    id: 'hyacinth',
    char: '🪻',
    name: 'Hyacinth',
    unicodeHex: 'U+1FABB',
    category: 'objects-places',
    tags: ['hyacinth', 'flower', 'purple', 'lavender', 'spring', 'bloom', 'garden', 'violet', '🪻'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#8B5CF6',
        fillSecondary: '#22C55E',
        fillAccent: '#C4B5FD',
        stroke: '#6D28D9',
      });
      const badge = getBadgeMarkup(opts);

      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Central stalk -->
          <line x1="16" y1="6" x2="16" y2="28" />
          <!-- Sword-like basal leaves -->
          <path d="M12 28 C10 22 9 16 11 10 C13 16 14 22 15 28" />
          <path d="M20 28 C22 22 23 16 21 10 C19 16 18 22 17 28" />
          <!-- Flower raceme florets -->
          <circle cx="16" cy="7" r="2.5" />
          <circle cx="13" cy="11" r="2.8" />
          <circle cx="19" cy="11" r="2.8" />
          <circle cx="12" cy="16" r="3" />
          <circle cx="20" cy="16" r="3" />
          <circle cx="16" cy="14" r="2.8" />
          <circle cx="16" cy="19" r="3" />
        </g>`;
      }

      if (opts.style === 'silhouette') {
        return `${badge}<g fill="${c.primary}">
          <!-- Leaves -->
          <path d="M11 28 C9 22 8 16 10.5 10 C13 16 14 22 15 28 Z" />
          <path d="M21 28 C23 22 24 16 21.5 10 C19 16 18 22 17 28 Z" />
          <rect x="15" y="8" width="2" height="20" />
          <!-- Florets -->
          <circle cx="16" cy="7" r="2.8" />
          <circle cx="13" cy="11" r="3" />
          <circle cx="19" cy="11" r="3" />
          <circle cx="12" cy="16" r="3.2" />
          <circle cx="20" cy="16" r="3.2" />
          <circle cx="16" cy="14" r="3" />
          <circle cx="16" cy="19.5" r="3.2" />
        </g>`;
      }

      const floretDark = opts.style === 'duotone' ? c.primary : '#7C3AED';
      const floretLight = opts.style === 'duotone' ? c.secondary : '#A78BFA';
      const leafColor = opts.style === 'duotone' ? c.secondary : '#16A34A';

      return `${badge}<g stroke-linejoin="round">
        <!-- Upright green sword leaves -->
        <path d="M11 28 C9 22 8 16 10.5 10 C13 16 14 22 15 28 Z" fill="${leafColor}" stroke="#15803D" stroke-width="0.8" />
        <path d="M21 28 C23 22 24 16 21.5 10 C19 16 18 22 17 28 Z" fill="${leafColor}" stroke="#15803D" stroke-width="0.8" />
        <line x1="16" y1="8" x2="16" y2="28" stroke="#15803D" stroke-width="2" />
        <!-- Lower floret tier -->
        <circle cx="16" cy="19.5" r="3.2" fill="${floretDark}" stroke="#6D28D9" stroke-width="0.7" />
        <circle cx="16" cy="19.5" r="1.2" fill="#DDD6FE" />
        <!-- Middle floret tier -->
        <circle cx="12" cy="16" r="3.2" fill="${floretLight}" stroke="#6D28D9" stroke-width="0.7" />
        <circle cx="12" cy="16" r="1.1" fill="#FFFFFF" opacity="0.8" />
        <circle cx="20" cy="16" r="3.2" fill="${floretLight}" stroke="#6D28D9" stroke-width="0.7" />
        <circle cx="20" cy="16" r="1.1" fill="#FFFFFF" opacity="0.8" />
        <circle cx="16" cy="14" r="3" fill="${floretDark}" stroke="#6D28D9" stroke-width="0.7" />
        <circle cx="16" cy="14" r="1.1" fill="#DDD6FE" />
        <!-- Upper floret tier -->
        <circle cx="13" cy="10.8" r="3" fill="${floretLight}" stroke="#6D28D9" stroke-width="0.7" />
        <circle cx="13" cy="10.8" r="1" fill="#FFFFFF" opacity="0.8" />
        <circle cx="19" cy="10.8" r="3" fill="${floretLight}" stroke="#6D28D9" stroke-width="0.7" />
        <circle cx="19" cy="10.8" r="1" fill="#FFFFFF" opacity="0.8" />
        <!-- Top bud -->
        <circle cx="16" cy="7" r="2.8" fill="${floretDark}" stroke="#6D28D9" stroke-width="0.7" />
        <circle cx="16" cy="7" r="1" fill="#DDD6FE" />
      </g>`;
    },
  },

  // 23. Potted Plant (U+1FAB4)
  {
    id: 'potted-plant',
    char: '🪴',
    name: 'Potted Plant',
    unicodeHex: 'U+1FAB4',
    category: 'objects-places',
    tags: ['potted plant', 'houseplant', 'plant', 'pot', 'leaves', 'terracotta', 'monstera', 'indoor', 'greenery', '🪴'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#22C55E',
        fillSecondary: '#EA580C',
        stroke: '#15803D',
      });
      const badge = getBadgeMarkup(opts);

      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Pot rim & body -->
          <rect x="7.5" y="19" width="17" height="3" rx="1" />
          <polygon points="9,22 10.5,28.5 21.5,28.5 23,22" />
          <!-- Plant stems -->
          <path d="M16 19 V9" />
          <path d="M16 18 C14 15 11 13 9 12" />
          <path d="M16 18 C18 15 21 13 23 12" />
          <!-- Leaves -->
          <path d="M16 4 C13.5 7 13.5 11 16 13 C18.5 11 18.5 7 16 4 Z" />
          <path d="M9 7 C6.5 9 6.5 13 10 14 C12 12.5 12 9 9 7 Z" />
          <path d="M23 7 C25.5 9 25.5 13 22 14 C20 12.5 20 9 23 7 Z" />
        </g>`;
      }

      if (opts.style === 'silhouette') {
        return `${badge}<g fill="${c.primary}">
          <rect x="7.5" y="19" width="17" height="3" rx="1" />
          <polygon points="9,22 10.5,28.5 21.5,28.5 23,22" />
          <rect x="15" y="10" width="2" height="10" />
          <path d="M16 4 C13.5 7 13.5 11 16 13 C18.5 11 18.5 7 16 4 Z" />
          <path d="M9 7 C6.5 9 6.5 13 10 14 C12 12.5 12 9 9 7 Z" />
          <path d="M23 7 C25.5 9 25.5 13 22 14 C20 12.5 20 9 23 7 Z" />
        </g>`;
      }

      const leafDark = opts.style === 'duotone' ? c.primary : '#15803D';
      const leafLight = opts.style === 'duotone' ? c.primary : '#22C55E';
      const potColor = opts.style === 'duotone' ? c.secondary : '#EA580C';
      const potShadow = opts.style === 'duotone' ? c.secondary : '#C2410C';

      return `${badge}<g stroke-linejoin="round">
        <!-- Plant stems -->
        <path d="M16 20 V9" stroke="${leafDark}" stroke-width="2" stroke-linecap="round" />
        <path d="M16 18 C14 15 11 13 9 12" stroke="${leafDark}" stroke-width="1.8" stroke-linecap="round" />
        <path d="M16 18 C18 15 21 13 23 12" stroke="${leafDark}" stroke-width="1.8" stroke-linecap="round" />
        <!-- Left heart/monstera leaf -->
        <path d="M9 7 C6 9.5 6 13.5 10 14 C12 12.5 12.5 9 9 7 Z" fill="${leafLight}" stroke="${leafDark}" stroke-width="0.8" />
        <line x1="9" y1="7" x2="10" y2="14" stroke="${leafDark}" stroke-width="0.8" />
        <!-- Right heart/monstera leaf -->
        <path d="M23 7 C26 9.5 26 13.5 22 14 C20 12.5 19.5 9 23 7 Z" fill="${leafLight}" stroke="${leafDark}" stroke-width="0.8" />
        <line x1="23" y1="7" x2="22" y2="14" stroke="${leafDark}" stroke-width="0.8" />
        <!-- Top center upright leaf -->
        <path d="M16 4 C13.5 7 13.5 11 16 13.5 C18.5 11 18.5 7 16 4 Z" fill="#4ADE80" stroke="${leafDark}" stroke-width="0.8" />
        <line x1="16" y1="4.5" x2="16" y2="13.5" stroke="${leafDark}" stroke-width="0.8" />
        <!-- Soil -->
        <ellipse cx="16" cy="19.5" rx="6.5" ry="1.5" fill="#451A03" />
        <!-- Terracotta Pot Brim -->
        <rect x="7.5" y="19" width="17" height="3" rx="1.2" fill="${potColor}" stroke="#9A3412" stroke-width="0.8" />
        <!-- Terracotta Pot Tapered Body -->
        <polygon points="9,22 10.5,28.5 21.5,28.5 23,22" fill="${potShadow}" stroke="#9A3412" stroke-width="0.8" />
        <polygon points="9.5,22.5 10.5,28 14.5,28 14.5,22.5" fill="${potColor}" opacity="0.6" />
      </g>`;
    },
  },

  // 24. Wood (Log) (U+1FAB5)
  {
    id: 'wood-log',
    char: '🪵',
    name: 'Wood Log',
    unicodeHex: 'U+1FAB5',
    category: 'objects-places',
    tags: ['wood', 'log', 'timber', 'lumber', 'tree', 'bark', 'firewood', 'rings', 'nature', '🪵'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#78350F',
        fillSecondary: '#FDE68A',
        stroke: '#451A03',
      });
      const badge = getBadgeMarkup(opts);

      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Log cylinder -->
          <path d="M8.5 12 L24.5 14 C27 14 28 17 28 20 C28 23 27 26 24.5 26 L8.5 24" />
          <!-- Left cut cross-section face -->
          <ellipse cx="8.5" cy="18" rx="4.5" ry="6" />
          <ellipse cx="8.5" cy="18" rx="2.5" ry="3.5" />
          <circle cx="8.5" cy="18" r="0.8" />
          <!-- Bark grain line -->
          <path d="M12 17 C16 17 20 18 24 18" />
          <!-- Tiny sprout on top -->
          <path d="M19 13.5 C19 11 20 9 22 8" />
          <path d="M22 8 C23 9 22 11 20 11 Z" />
        </g>`;
      }

      if (opts.style === 'silhouette') {
        return `${badge}<g fill="${c.primary}">
          <path d="M8.5 12 L24.5 14 C27 14 28 17 28 20 C28 23 27 26 24.5 26 L8.5 24 Z" />
          <ellipse cx="8.5" cy="18" rx="4.5" ry="6" />
          <!-- Sprout -->
          <path d="M19 13.5 C19 11 20 9 22 8 C23 9 22 11 20 11 Z" />
        </g>`;
      }

      const barkColor = opts.style === 'duotone' ? c.primary : '#78350F';
      const barkShadow = opts.style === 'duotone' ? c.primary : '#92400E';
      const faceColor = opts.style === 'duotone' ? c.secondary : '#FDE68A';
      const ringColor = opts.style === 'duotone' ? c.primary : '#D97706';

      return `${badge}<g stroke-linejoin="round">
        <!-- Log Cylinder Body -->
        <path d="M8.5 12 L24.5 14 C27 14 28 17 28 20 C28 23 27 26 24.5 26 L8.5 24 Z" fill="${barkColor}" stroke="#451A03" stroke-width="0.8" />
        <!-- Top bark cylinder highlight -->
        <path d="M8.5 12 L24.5 14 C26 14.2 27 15.5 27.5 17 L8.5 15 Z" fill="${barkShadow}" opacity="0.6" />
        <!-- Bark wood grain lines -->
        <path d="M13 18 C17 18 21 19 25 19" stroke="#451A03" stroke-width="0.8" stroke-linecap="round" />
        <path d="M14 22 C18 22 21 23 24 23" stroke="#451A03" stroke-width="0.8" stroke-linecap="round" />
        <!-- Log Face (Annual Rings) -->
        <ellipse cx="8.5" cy="18" rx="4.5" ry="6" fill="${faceColor}" stroke="#451A03" stroke-width="0.8" />
        <!-- Outer Tree Ring -->
        <ellipse cx="8.5" cy="18" rx="3.2" ry="4.3" fill="none" stroke="${ringColor}" stroke-width="0.8" />
        <!-- Inner Tree Ring -->
        <ellipse cx="8.5" cy="18" rx="1.8" ry="2.4" fill="none" stroke="${ringColor}" stroke-width="0.8" />
        <!-- Center Pith -->
        <circle cx="8.5" cy="18" r="0.8" fill="${ringColor}" />
        <!-- Fresh green sprout on log -->
        <path d="M19 13.5 C19 11 20 9 22 8" stroke="#16A34A" stroke-width="1.2" stroke-linecap="round" fill="none" />
        <path d="M22 8 C23.5 9 23 11 20.5 11 Z" fill="#22C55E" stroke="#15803D" stroke-width="0.6" />
      </g>`;
    },
  },

  // 25. Fire (U+1F525)
  {
    id: 'fire',
    char: '🔥',
    name: 'Fire',
    unicodeHex: 'U+1F525',
    category: 'weather',
    tags: ['fire', 'flame', 'hot', 'burn', 'heat', 'campfire', 'lit', 'blaze', 'energy', '🔥'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#EF4444',
        fillSecondary: '#F97316',
        fillAccent: '#FDE047',
        stroke: '#B91C1C',
      });
      const badge = getBadgeMarkup(opts);

      // Outer dancing flame path
      const outerFlame = 'M16 2.5 C16 6 12 8 12 12 C10 10 10 8 11 6 C7 9 5 14 5 19 C5 25.5 10 29.5 16 29.5 C22 29.5 27 25.5 27 19 C27 13 23 8 20 8 C21 11 20 13 18 13 C18 9 17 5 16 2.5 Z';
      // Middle flame tongue path
      const midFlame = 'M16 11 C15 13 13 15 13 18 C11.5 16.5 11.5 15 12 13.5 C9.5 16 8.5 19 8.5 22 C8.5 26.5 11.8 28.5 16 28.5 C20.2 28.5 23.5 26.5 23.5 22 C23.5 17 20 14 18 14 C19 16 18.5 17.5 17.5 17.5 C17.5 15 16.8 12.5 16 11 Z';
      // Inner hot yellow core
      const innerFlame = 'M16 18 C14.5 20 13.5 21.5 13.5 23.5 C13.5 26 14.8 27.5 16 27.5 C17.2 27.5 18.5 26 18.5 23.5 C18.5 21.5 17.5 20 16 18 Z';

      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${outerFlame}" />
          <path d="${midFlame}" />
          <path d="${innerFlame}" />
        </g>`;
      }

      if (opts.style === 'silhouette') {
        return `${badge}<g fill="${c.primary}">
          <path d="${outerFlame}" />
        </g>`;
      }

      const pColor = c.primary;
      const sColor = opts.style === 'duotone' ? c.secondary : '#F97316';
      const aColor = opts.style === 'duotone' ? c.primary : '#FDE047';

      return `${badge}<g stroke-linejoin="round">
        <!-- Outer Roaring Flame -->
        <path d="${outerFlame}" fill="${pColor}" stroke="#B91C1C" stroke-width="0.8" />
        <!-- Middle Licking Flame Tongue -->
        <path d="${midFlame}" fill="${sColor}" />
        <!-- Inner Incandescent Golden Core -->
        <path d="${innerFlame}" fill="${aColor}" />
      </g>`;
    },
  },

  // 26. Bubbles (U+1FAE7)
  {
    id: 'bubbles',
    char: '🫧',
    name: 'Bubbles',
    unicodeHex: 'U+1FAE7',
    category: 'weather',
    tags: ['bubbles', 'bubble', 'soap', 'water', 'floating', 'bath', 'clean', 'fizzy', 'translucent', '🫧'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#38BDF8',
        fillSecondary: '#818CF8',
        fillAccent: '#FFFFFF',
        stroke: '#0284C7',
      });
      const badge = getBadgeMarkup(opts);

      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Large bubble -->
          <circle cx="12" cy="18" r="7.5" />
          <path d="M7.8 14.5 C8.8 12.2 11 11.5 13.5 12" />
          <!-- Medium bubble -->
          <circle cx="22" cy="10" r="5" />
          <path d="M19.2 7.8 C20.2 6.8 22 6.8 23.5 7.5" />
          <!-- Small bubble -->
          <circle cx="23.5" cy="22" r="3.2" />
          <path d="M21.8 20.2 C22.4 19.6 23.4 19.6 24.2 20.2" />
        </g>`;
      }

      if (opts.style === 'silhouette') {
        return `${badge}<g fill="${c.primary}">
          <!-- Large bubble -->
          <circle cx="12" cy="18" r="7.5" />
          <path d="M7.8 14.5 C8.8 12.2 11 11.5 13.5 12" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" fill="none" />
          <!-- Medium bubble -->
          <circle cx="22" cy="10" r="5" />
          <path d="M19.2 7.8 C20.2 6.8 22 6.8 23.5 7.5" stroke="#FFFFFF" stroke-width="1" stroke-linecap="round" fill="none" />
          <!-- Small bubble -->
          <circle cx="23.5" cy="22" r="3.2" />
          <path d="M21.8 20.2 C22.4 19.6 23.4 19.6 24.2 20.2" stroke="#FFFFFF" stroke-width="0.8" stroke-linecap="round" fill="none" />
        </g>`;
      }

      const bubbleColor = opts.style === 'duotone' ? c.primary : '#38BDF8';
      const bubbleStroke = opts.style === 'duotone' ? c.stroke : '#0284C7';

      return `${badge}<g stroke-linecap="round">
        <!-- 1. Large Bubble (Center-Left) -->
        <circle cx="12" cy="18" r="7.5" fill="${bubbleColor}" fill-opacity="0.35" stroke="${bubbleStroke}" stroke-width="1.2" />
        <!-- Bottom iridescence glow -->
        <path d="M8.5 21.5 C10.5 24 14.5 24 16.5 21" stroke="#F472B6" stroke-width="1.2" fill="none" opacity="0.6" />
        <!-- Top reflection crescent glint -->
        <path d="M7.8 14.5 C8.8 12.2 11 11.5 13.5 12" stroke="#FFFFFF" stroke-width="1.5" fill="none" />
        <circle cx="8.8" cy="16.5" r="0.75" fill="#FFFFFF" />

        <!-- 2. Medium Bubble (Top-Right) -->
        <circle cx="22" cy="10" r="5" fill="${bubbleColor}" fill-opacity="0.35" stroke="${bubbleStroke}" stroke-width="1.1" />
        <path d="M19.5 12.5 C21 14 23.5 13.5 24.5 12" stroke="#F472B6" stroke-width="1" fill="none" opacity="0.5" />
        <path d="M19.2 7.8 C20.2 6.8 22 6.8 23.5 7.5" stroke="#FFFFFF" stroke-width="1.2" fill="none" />

        <!-- 3. Small Bubble (Bottom-Right) -->
        <circle cx="23.5" cy="22" r="3.2" fill="${bubbleColor}" fill-opacity="0.35" stroke="${bubbleStroke}" stroke-width="1" />
        <path d="M21.8 20.2 C22.4 19.6 23.4 19.6 24.2 20.2" stroke="#FFFFFF" stroke-width="0.9" fill="none" />
      </g>`;
    },
  },
];
