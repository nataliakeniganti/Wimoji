import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const weatherIcons: WimojiIconDef[] = [
  {
    id: 'sun',
    char: '☀',
    name: 'Sun',
    unicodeHex: 'U+2600',
    category: 'weather',
    tags: ['sun', 'sunny', 'weather', 'warm', 'bright', 'summer', 'day'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#F59E0B',
        fillSecondary: '#FCD34D',
        stroke: '#B45309',
      });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}" fill="none">
          <circle cx="16" cy="16" r="6" />
          <path d="M16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M7.5 24.5l2.8-2.8M21.7 10.3l2.8-2.8" />
        </g>`;
      }
      return `${badge}<g>
        <path d="M16 4v3.5M16 24.5v3.5M4 16h3.5M24.5 16h3.5M7.5 7.5l2.5 2.5M22 22l2.5 2.5M7.5 24.5l2.5-2.5M22 10l2.5-2.5" stroke="${c.primary}" stroke-width="${opts.strokeWidth + 1}" stroke-linecap="round" />
        <circle cx="16" cy="16" r="6.5" fill="${c.primary}" />
        <circle cx="14.5" cy="14.5" r="2.5" fill="${c.secondary}" opacity="${c.duotoneOpacity}" />
      </g>`;
    },
  },
  {
    id: 'cloud',
    char: '☁',
    name: 'Cloud',
    unicodeHex: 'U+2601',
    category: 'weather',
    tags: ['cloud', 'weather', 'overcast', 'sky', 'cumulus'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#93C5FD',
        fillSecondary: '#DBEAFE',
        stroke: '#3B82F6',
      });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<path d="M9 23h14a6 6 0 0 0 1-11.9A8 8 0 0 0 8.5 13 5.5 5.5 0 0 0 9 23z" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}" fill="none" />`;
      }
      return `${badge}<g>
        <path d="M9 23h14a6 6 0 0 0 1-11.9A8 8 0 0 0 8.5 13 5.5 5.5 0 0 0 9 23z" fill="${c.primary}" />
        <path d="M11 16a6 6 0 0 1 8-4 5 5 0 0 1 3 3" stroke="${c.secondary}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" fill="none" opacity="${c.duotoneOpacity}" />
      </g>`;
    },
  },
  {
    id: 'sun-behind-cloud',
    char: '⛅',
    name: 'Sun Behind Cloud',
    unicodeHex: 'U+26C5',
    category: 'weather',
    tags: ['partly cloudy', 'sun', 'cloud', 'weather', 'morning', 'sky'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#F59E0B',
        fillSecondary: '#93C5FD',
        stroke: '#1E293B',
      });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}" fill="none">
          <path d="M12 7a5 5 0 0 1 4.9 4" />
          <path d="M12 4v2M7 9l1.5 1.5M17 9l-1.5 1.5M19 6l-1 2" />
          <path d="M7 24h15a5 5 0 0 0 1-9.9A6.5 6.5 0 0 0 10.5 16 4.5 4.5 0 0 0 7 24z" />
        </g>`;
      }
      return `${badge}<g>
        <circle cx="13" cy="11" r="5" fill="${c.primary}" />
        <path d="M13 3v2.5M7 6l1.8 1.8M19 6l-1.8 1.8" stroke="${c.primary}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" />
        <path d="M7 25h16a5 5 0 0 0 .8-9.9A6.5 6.5 0 0 0 10.5 17 4.5 4.5 0 0 0 7 25z" fill="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'cloud-lightning-rain',
    char: '⛈',
    name: 'Thunder Cloud and Rain',
    unicodeHex: 'U+26C8',
    category: 'weather',
    tags: ['storm', 'thunder', 'lightning', 'rain', 'tempest', 'weather'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#64748B',
        fillSecondary: '#EAB308',
        fillAccent: '#38BDF8',
        stroke: '#334155',
      });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}" fill="none">
          <path d="M7 17h17a5 5 0 0 0 1-9.9A7 7 0 0 0 9.5 9 4.5 4.5 0 0 0 7 17z" />
          <path d="M15 17l-3 6h4l-2 5 6-7h-4l2-4" />
          <path d="M9 21l-1 3M24 21l-1 3" />
        </g>`;
      }
      return `${badge}<g>
        <path d="M7 17h17a5 5 0 0 0 1-9.9A7 7 0 0 0 9.5 9 4.5 4.5 0 0 0 7 17z" fill="${c.primary}" />
        <path d="M16 16l-3.5 6.5h3.5L14 28l6-7.5h-4l3-4.5z" fill="${c.secondary}" />
        <path d="M9 22l-1.5 3M23 21l-1.5 3" stroke="${c.accent}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'umbrella',
    char: '☂',
    name: 'Umbrella',
    unicodeHex: 'U+2602',
    category: 'weather',
    tags: ['umbrella', 'rain', 'weather', 'shelter', 'accessory'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#8B5CF6',
        fillSecondary: '#C4B5FD',
        stroke: '#6D28D9',
      });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}" fill="none">
          <path d="M16 5v3" />
          <path d="M4 17c0-6.6 5.4-12 12-12s12 5.4 12 12c-2-2-4-2-6 0-2-2-4-2-6 0-2-2-4-2-6 0-2-2-4-2-6 0z" />
          <path d="M16 17v7a2.5 2.5 0 0 1-5 0" />
        </g>`;
      }
      return `${badge}<g>
        <path d="M16 4v3" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" />
        <path d="M4 17c0-6.6 5.4-12 12-12s12 5.4 12 12c-2-1.8-4-1.8-6 0-2-1.8-4-1.8-6 0-2-1.8-4-1.8-6 0-2-1.8-4-1.8-6 0z" fill="${c.primary}" />
        <path d="M16 17v7a2.5 2.5 0 0 1-5 0" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" fill="none" />
      </g>`;
    },
  },
  {
    id: 'umbrella-with-rain',
    char: '☔',
    name: 'Umbrella with Rain Drops',
    unicodeHex: 'U+2614',
    category: 'weather',
    tags: ['umbrella', 'rain', 'drops', 'weather', 'storm', 'wet'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#3B82F6',
        fillSecondary: '#60A5FA',
        fillAccent: '#93C5FD',
        stroke: '#1D4ED8',
      });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}" fill="none">
          <path d="M16 5v3M5 18c0-6 4.9-11 11-11s11 5 11 11c-1.8-1.5-3.6-1.5-5.5 0-1.8-1.5-3.6-1.5-5.5 0-1.8-1.5-3.6-1.5-5.5 0-1.8-1.5-3.6-1.5-5.5 0z" />
          <path d="M16 18v6a2.5 2.5 0 0 1-5 0" />
          <path d="M6 8l-1.5 2.5M10 5l-1.5 2.5M26 8l-1.5 2.5" />
        </g>`;
      }
      return `${badge}<g>
        <path d="M16 5v3" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" />
        <path d="M5 18c0-6 4.9-11 11-11s11 5 11 11c-1.8-1.5-3.6-1.5-5.5 0-1.8-1.5-3.6-1.5-5.5 0-1.8-1.5-3.6-1.5-5.5 0-1.8-1.5-3.6-1.5-5.5 0z" fill="${c.primary}" />
        <path d="M16 18v6a2.5 2.5 0 0 1-5 0" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" fill="none" />
        <circle cx="7" cy="8" r="1.2" fill="${c.accent}" />
        <circle cx="25" cy="7" r="1.2" fill="${c.accent}" />
        <circle cx="28" cy="13" r="1.2" fill="${c.accent}" />
      </g>`;
    },
  },
  {
    id: 'snowman',
    char: '☃',
    name: 'Snowman',
    unicodeHex: 'U+2603',
    category: 'weather',
    tags: ['snowman', 'winter', 'snow', 'cold', 'december', 'holiday', 'snowflakes', 'carrot'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#F8FAFC',
        fillSecondary: '#EF4444',
        fillAccent: '#F97316',
        stroke: '#334155',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.6);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const snowMarksOutline = `
        <path d="M5.2 6.2 V8.6 M4.0 7.4 H6.4 M4.3 6.5 L6.1 8.3 M6.1 6.5 L4.3 8.3" stroke-width="${fine * 0.85}" />
        <path d="M26.5 6.8 V9.2 M25.3 8.0 H27.7 M25.6 7.1 L27.4 8.9 M27.4 7.1 L25.6 8.9" stroke-width="${fine * 0.85}" />
        <circle cx="5.2" cy="18.5" r="0.85" />
        <circle cx="27.2" cy="18.2" r="0.85" />
        <circle cx="7.4" cy="25.8" r="0.7" />
        <circle cx="25.2" cy="25.4" r="0.7" />
      `;

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Top Hat -->
          <path d="M11.6 7.4 H20.4" />
          <path d="M13.0 7.4 V3.6 H19.0 V7.4" />
          <!-- Head & Carrot Nose -->
          <path d="M12.2 14.5 A4.5 4.5 0 1 1 19.8 14.5" />
          <circle cx="14.2" cy="10.4" r="0.5" fill="${c.stroke}" stroke="none" />
          <circle cx="17.5" cy="10.4" r="0.5" fill="${c.stroke}" stroke="none" />
          <path d="M16.2 11.4 L20.0 12.1 L16.2 12.7 Z" stroke-width="${fine}" />
          <!-- Scarf -->
          <path d="M11.6 15.2 Q16 16.4 20.4 15.2 L20.0 17.2 Q16 18.2 12.0 17.2 Z" stroke-width="${fine}" />
          <path d="M17.2 17.4 L18.2 21.8 H15.8 L15.4 17.6" stroke-width="${fine}" />
          <!-- Body & Buttons -->
          <path d="M12.4 17.0 A6.5 6.5 0 1 0 19.6 17.0" />
          <circle cx="15.0" cy="22.8" r="0.65" fill="${c.stroke}" stroke="none" />
          <circle cx="15.0" cy="25.6" r="0.65" fill="${c.stroke}" stroke="none" />
          <!-- Twig Arms -->
          <path d="M10.4 19.2 L5.0 15.6 M6.6 16.7 L5.8 14.8" stroke-width="${fine}" />
          <path d="M21.6 19.2 L27.0 15.6 M25.4 16.7 L26.2 14.8" stroke-width="${fine}" />
          <!-- Falling Snowflakes -->
          ${snowMarksOutline}
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <!-- Twig Arms -->
          <path d="M10.4 19.2 L5.0 15.6 M6.6 16.7 L5.8 14.8 M21.6 19.2 L27.0 15.6 M25.4 16.7 L26.2 14.8" stroke="${c.primary}" stroke-width="1.35" fill="none" />
          <!-- Snowballs & Top Hat -->
          <circle cx="16" cy="22.5" r="6.5" fill="${c.primary}" />
          <circle cx="16" cy="11.8" r="4.5" fill="${c.primary}" />
          <path d="M11.6 7.4 H20.4 M13.0 7.4 V3.4 H19.0 V7.4 Z" fill="${c.primary}" stroke="${c.primary}" stroke-width="0.9" />
          <line x1="13.0" y1="6.4" x2="19.0" y2="6.4" stroke="#FFFFFF" stroke-width="0.9" />
          <!-- Face & Carrot Nose Cutout -->
          <circle cx="14.2" cy="10.4" r="0.65" fill="#FFFFFF" />
          <circle cx="17.5" cy="10.4" r="0.65" fill="#FFFFFF" />
          <polygon points="16.2,11.3 20.5,12.1 16.2,12.8" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.35" />
          <!-- Scarf & Buttons Cutout -->
          <path d="M11.4 15.2 Q16 16.4 20.6 15.2 L20.0 17.3 Q16 18.2 12.0 17.3 Z" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.4" />
          <path d="M17.2 17.3 L18.2 21.8 H15.8 L15.4 17.6 Z" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.4" />
          <circle cx="15.0" cy="22.8" r="0.7" fill="#FFFFFF" />
          <circle cx="15.0" cy="25.6" r="0.7" fill="#FFFFFF" />
          <!-- Falling Snowflakes -->
          <path d="M5.2 6.2 V8.6 M4.0 7.4 H6.4 M26.5 6.8 V9.2 M25.3 8.0 H27.7" stroke="${c.primary}" stroke-width="1.1" />
          <circle cx="5.2" cy="18.5" r="0.95" fill="${c.primary}" />
          <circle cx="27.2" cy="18.2" r="0.95" fill="${c.primary}" />
          <circle cx="7.4" cy="25.8" r="0.8" fill="${c.primary}" />
          <circle cx="25.2" cy="25.4" r="0.8" fill="${c.primary}" />
        </g>`;
      }

      const snowBody = isDuotone ? c.primary : '#FFFFFF';
      const snowShade = isDuotone ? c.primary : '#DBEAFE';
      const bodyStroke = isDuotone ? c.stroke : '#94A3B8';
      const hatFill = isDuotone ? c.stroke : '#0F172A';
      const scarfFill = c.secondary;
      const scarfDark = isDuotone ? c.stroke : '#B91C1C';
      const carrotFill = isDuotone ? c.accent : '#F97316';
      const twigStroke = isDuotone ? c.stroke : '#78350F';
      const flakeFill = isDuotone ? c.accent : '#7DD3FC';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Falling Snowflakes -->
        <g stroke="${flakeFill}" stroke-width="1.1">
          <path d="M5.2 6.0 V8.6 M3.9 7.3 H6.5 M4.3 6.4 L6.1 8.2 M6.1 6.4 L4.3 8.2" />
          <path d="M26.5 6.6 V9.2 M25.2 7.9 H27.8 M25.6 7.0 L27.4 8.8 M27.4 7.0 L25.6 8.8" />
        </g>
        <circle cx="5.2" cy="18.6" r="1.05" fill="${flakeFill}" />
        <circle cx="27.2" cy="18.3" r="1.05" fill="${flakeFill}" />
        <circle cx="7.3" cy="25.8" r="0.85" fill="${flakeFill}" opacity="0.9" />
        <circle cx="25.2" cy="25.4" r="0.85" fill="${flakeFill}" opacity="0.9" />

        <!-- Branching Twig Arms -->
        <path d="M10.4 19.2 L5.0 15.6 M6.6 16.7 L5.8 14.8" stroke="${twigStroke}" stroke-width="1.3" fill="none" />
        <path d="M21.6 19.2 L27.0 15.6 M25.4 16.7 L26.2 14.8" stroke="${twigStroke}" stroke-width="1.3" fill="none" />

        <!-- Snowman Lower Body -->
        <circle cx="16" cy="22.5" r="6.5" fill="${snowBody}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${bodyStroke}" stroke-width="0.75" />
        <path d="M11.2 26.8 A5.8 5.8 0 0 0 21.8 19.8 A6.5 6.5 0 0 1 11.2 26.8 Z" fill="${snowShade}" opacity="0.65" />

        <!-- Snowman Head -->
        <circle cx="16" cy="11.8" r="4.5" fill="${snowBody}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${bodyStroke}" stroke-width="0.75" />

        <!-- Top Hat with Red Ribbon -->
        <rect x="13.0" y="3.4" width="6.0" height="4.0" rx="0.5" fill="${hatFill}" />
        <rect x="13.0" y="6.1" width="6.0" height="1.1" fill="${scarfFill}" />
        <rect x="11.2" y="7.1" width="9.6" height="1.2" rx="0.6" fill="${hatFill}" />

        <!-- Coal Eyes, Smile & Carrot Nose -->
        <circle cx="14.2" cy="10.4" r="0.6" fill="#0F172A" />
        <circle cx="17.5" cy="10.4" r="0.6" fill="#0F172A" />
        <path d="M14.0 13.5 Q15.8 14.5 17.8 13.5" fill="none" stroke="#0F172A" stroke-width="0.65" stroke-dasharray="0.2 1.1" />
        <polygon points="16.2,11.2 20.6,12.0 16.2,12.7" fill="${carrotFill}" stroke="#C2410C" stroke-width="0.35" />

        <!-- Cozy Red Scarf -->
        <path d="M17.2 17.2 L18.3 21.8 H15.9 L15.4 17.4 Z" fill="${scarfFill}" stroke="${scarfDark}" stroke-width="0.45" />
        <path d="M11.6 15.2 Q16 16.4 20.4 15.2 L20.0 17.2 Q16 18.2 12.0 17.2 Z" fill="${scarfFill}" stroke="${scarfDark}" stroke-width="0.45" />

        <!-- Coal Belly Buttons -->
        <circle cx="15.0" cy="22.8" r="0.7" fill="#0F172A" />
        <circle cx="15.0" cy="25.6" r="0.7" fill="#0F172A" />
      </g>`;
    },
  },
  {
    id: 'snowman-no-snow',
    char: '⛄',
    name: 'Snowman Without Snow',
    unicodeHex: 'U+26C4',
    category: 'weather',
    tags: ['snowman', 'winter', 'frosty', 'cold', 'scarf', 'carrot'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#F8FAFC',
        fillSecondary: '#EF4444',
        fillAccent: '#F97316',
        stroke: '#334155',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.6);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Top Hat -->
          <path d="M11.6 7.4 H20.4" />
          <path d="M13.0 7.4 V3.6 H19.0 V7.4" />
          <!-- Head & Carrot Nose -->
          <path d="M12.2 14.5 A4.5 4.5 0 1 1 19.8 14.5" />
          <circle cx="14.2" cy="10.4" r="0.5" fill="${c.stroke}" stroke="none" />
          <circle cx="17.5" cy="10.4" r="0.5" fill="${c.stroke}" stroke="none" />
          <path d="M16.2 11.4 L20.0 12.1 L16.2 12.7 Z" stroke-width="${fine}" />
          <!-- Scarf -->
          <path d="M11.6 15.2 Q16 16.4 20.4 15.2 L20.0 17.2 Q16 18.2 12.0 17.2 Z" stroke-width="${fine}" />
          <path d="M17.2 17.4 L18.2 21.8 H15.8 L15.4 17.6" stroke-width="${fine}" />
          <!-- Body & Buttons -->
          <path d="M12.4 17.0 A6.5 6.5 0 1 0 19.6 17.0" />
          <circle cx="15.0" cy="22.8" r="0.65" fill="${c.stroke}" stroke="none" />
          <circle cx="15.0" cy="25.6" r="0.65" fill="${c.stroke}" stroke="none" />
          <!-- Twig Arms -->
          <path d="M10.4 19.2 L5.0 15.6 M6.6 16.7 L5.8 14.8" stroke-width="${fine}" />
          <path d="M21.6 19.2 L27.0 15.6 M25.4 16.7 L26.2 14.8" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="M10.4 19.2 L5.0 15.6 M6.6 16.7 L5.8 14.8 M21.6 19.2 L27.0 15.6 M25.4 16.7 L26.2 14.8" stroke="${c.primary}" stroke-width="1.35" fill="none" />
          <circle cx="16" cy="22.5" r="6.5" fill="${c.primary}" />
          <circle cx="16" cy="11.8" r="4.5" fill="${c.primary}" />
          <path d="M11.6 7.4 H20.4 M13.0 7.4 V3.4 H19.0 V7.4 Z" fill="${c.primary}" stroke="${c.primary}" stroke-width="0.9" />
          <line x1="13.0" y1="6.4" x2="19.0" y2="6.4" stroke="#FFFFFF" stroke-width="0.9" />
          <circle cx="14.2" cy="10.4" r="0.65" fill="#FFFFFF" />
          <circle cx="17.5" cy="10.4" r="0.65" fill="#FFFFFF" />
          <polygon points="16.2,11.3 20.5,12.1 16.2,12.8" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.35" />
          <path d="M11.4 15.2 Q16 16.4 20.6 15.2 L20.0 17.3 Q16 18.2 12.0 17.3 Z" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.4" />
          <path d="M17.2 17.3 L18.2 21.8 H15.8 L15.4 17.6 Z" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.4" />
          <circle cx="15.0" cy="22.8" r="0.7" fill="#FFFFFF" />
          <circle cx="15.0" cy="25.6" r="0.7" fill="#FFFFFF" />
        </g>`;
      }

      const snowBody = isDuotone ? c.primary : '#FFFFFF';
      const snowShade = isDuotone ? c.primary : '#DBEAFE';
      const bodyStroke = isDuotone ? c.stroke : '#94A3B8';
      const hatFill = isDuotone ? c.stroke : '#0F172A';
      const scarfFill = c.secondary;
      const scarfDark = isDuotone ? c.stroke : '#B91C1C';
      const carrotFill = isDuotone ? c.accent : '#F97316';
      const twigStroke = isDuotone ? c.stroke : '#78350F';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Branching Twig Arms -->
        <path d="M10.4 19.2 L5.0 15.6 M6.6 16.7 L5.8 14.8" stroke="${twigStroke}" stroke-width="1.3" fill="none" />
        <path d="M21.6 19.2 L27.0 15.6 M25.4 16.7 L26.2 14.8" stroke="${twigStroke}" stroke-width="1.3" fill="none" />

        <!-- Snowman Lower Body -->
        <circle cx="16" cy="22.5" r="6.5" fill="${snowBody}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${bodyStroke}" stroke-width="0.75" />
        <path d="M11.2 26.8 A5.8 5.8 0 0 0 21.8 19.8 A6.5 6.5 0 0 1 11.2 26.8 Z" fill="${snowShade}" opacity="0.65" />

        <!-- Snowman Head -->
        <circle cx="16" cy="11.8" r="4.5" fill="${snowBody}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${bodyStroke}" stroke-width="0.75" />

        <!-- Top Hat with Red Ribbon -->
        <rect x="13.0" y="3.4" width="6.0" height="4.0" rx="0.5" fill="${hatFill}" />
        <rect x="13.0" y="6.1" width="6.0" height="1.1" fill="${scarfFill}" />
        <rect x="11.2" y="7.1" width="9.6" height="1.2" rx="0.6" fill="${hatFill}" />

        <!-- Coal Eyes, Smile & Carrot Nose -->
        <circle cx="14.2" cy="10.4" r="0.6" fill="#0F172A" />
        <circle cx="17.5" cy="10.4" r="0.6" fill="#0F172A" />
        <path d="M14.0 13.5 Q15.8 14.5 17.8 13.5" fill="none" stroke="#0F172A" stroke-width="0.65" stroke-dasharray="0.2 1.1" />
        <polygon points="16.2,11.2 20.6,12.0 16.2,12.7" fill="${carrotFill}" stroke="#C2410C" stroke-width="0.35" />

        <!-- Cozy Red Scarf -->
        <path d="M17.2 17.2 L18.3 21.8 H15.9 L15.4 17.4 Z" fill="${scarfFill}" stroke="${scarfDark}" stroke-width="0.45" />
        <path d="M11.6 15.2 Q16 16.4 20.4 15.2 L20.0 17.2 Q16 18.2 12.0 17.2 Z" fill="${scarfFill}" stroke="${scarfDark}" stroke-width="0.45" />

        <!-- Coal Belly Buttons -->
        <circle cx="15.0" cy="22.8" r="0.7" fill="#0F172A" />
        <circle cx="15.0" cy="25.6" r="0.7" fill="#0F172A" />
      </g>`;
    },
  },
  {
    id: 'comet',
    char: '☄',
    name: 'Comet',
    unicodeHex: 'U+2604',
    category: 'weather',
    tags: ['comet', 'meteor', 'asteroid', 'space', 'shooting star', 'sky'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#38BDF8',
        fillSecondary: '#BAE6FD',
        fillAccent: '#E0F2FE',
        stroke: '#0284C7',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      if (isOutline) {
        const fine = Math.max(0.8, sw * 0.65);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="9.8" cy="22.2" r="4.4" />
          <path d="M7.0 18.7 L23.5 4.2 M10.0 21.8 L27.6 5.2 M13.3 25.0 L27.2 10.6" />
          <path d="M16.2 16.8 L24.2 9.2" stroke-width="${fine}" />
          <circle cx="8.6" cy="21.0" r="1.2" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g fill="${c.primary}" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6.4 19.2 L24.5 3.8 L28.4 7.7 L12.8 25.6 Z" opacity="0.55" />
          <path d="M8.5 21.0 L26.5 4.5" stroke="${c.primary}" stroke-width="2.2" />
          <circle cx="9.8" cy="22.2" r="4.8" />
          <circle cx="8.4" cy="20.8" r="1.4" fill="#FFFFFF" opacity="0.55" />
        </g>`;
      }

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <linearGradient id="wimoji-comet-tail" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stop-color="${isDuotone ? c.primary : '#38BDF8'}" stop-opacity="0.9" />
            <stop offset="52%" stop-color="${isDuotone ? c.secondary : '#7DD3FC'}" stop-opacity="0.45" />
            <stop offset="100%" stop-color="${isDuotone ? c.accent : '#E0F2FE'}" stop-opacity="0" />
          </linearGradient>
          <radialGradient id="wimoji-comet-core" cx="0.38" cy="0.38" r="0.65">
            <stop offset="0%" stop-color="#FFFFFF" />
            <stop offset="45%" stop-color="${isDuotone ? c.secondary : '#BAE6FD'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.primary : '#0284C7'}" />
          </radialGradient>
        </defs>

        <!-- Sweeping Tapered Ion & Dust Tail -->
        <path d="M6.2 18.8 L25.6 3.2 L28.8 6.8 L13.0 25.8 Z" fill="url(#wimoji-comet-tail)" />
        <path d="M8.4 20.6 L24.8 5.2" stroke="${isDuotone ? c.accent : '#E0F2FE'}" stroke-width="1.6" opacity="0.85" />
        <path d="M7.2 18.4 L21.0 6.8" stroke="${isDuotone ? c.secondary : '#7DD3FC'}" stroke-width="1.1" opacity="0.7" />
        <path d="M11.6 23.8 L25.2 10.6" stroke="${isDuotone ? c.primary : '#38BDF8'}" stroke-width="1.1" opacity="0.6" />

        <!-- Outer Coma Glow -->
        <circle cx="9.8" cy="22.2" r="6.4" fill="${isDuotone ? c.secondary : '#7DD3FC'}" opacity="${isDuotone ? '0.25' : '0.32'}" />

        <!-- Icy Comet Nucleus -->
        <circle cx="9.8" cy="22.2" r="4.5" fill="url(#wimoji-comet-core)" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${isDuotone ? c.stroke : '#0369A1'}" stroke-width="0.9" />
        <!-- Ice Facet & Specular Shine -->
        <circle cx="8.4" cy="20.7" r="1.4" fill="#FFFFFF" opacity="0.85" />
        <circle cx="11.2" cy="23.6" r="0.9" fill="${isDuotone ? c.stroke : '#0369A1'}" opacity="0.28" />

        <!-- Trailing Ice & Star Dust Motes -->
        <circle cx="19.5" cy="14.5" r="0.8" fill="#E0F2FE" />
        <circle cx="23.2" cy="9.4" r="0.65" fill="#BAE6FD" />
        <circle cx="17.2" cy="9.8" r="0.6" fill="#7DD3FC" />
        <circle cx="26.8" cy="7.6" r="0.55" fill="#FFFFFF" opacity="0.8" />
      </g>`;
    },
  },
  {
    id: 'meteor',
    char: '🪋',
    name: 'Meteor',
    unicodeHex: 'U+1FA8B',
    category: 'weather',
    tags: ['meteor', 'meteorite', 'fireball', 'shooting star', 'space rock', 'asteroid', 'flame', 'space', 'sky', 'bolide', 'astronomy', '🪋'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#EA580C',
        fillSecondary: '#FACC15',
        fillAccent: '#DC2626',
        stroke: '#7C2D12',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const rockShape = 'M7.5 19.8 L10.6 18.4 L13.4 20.0 L13.8 23.0 L11.4 25.2 L8.0 24.8 L6.6 22.2 Z';
      const outerFlame = 'M6.2 18.4 C3.8 21.0 4.2 25.2 7.0 27.0 C9.8 28.6 13.4 27.6 15.2 24.8 C19.2 19.2 24.0 12.2 28.4 3.8 C20.6 8.6 12.8 13.0 6.2 18.4 Z';
      const innerFlame = 'M7.4 19.2 C5.6 21.2 5.8 24.2 7.8 25.6 C10.0 26.8 12.8 25.8 14.0 23.8 C17.4 19.0 21.2 13.8 24.8 7.4 C18.6 11.4 12.4 15.0 7.4 19.2 Z';

      if (isOutline) {
        const fine = Math.max(0.8, sw * 0.65);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${rockShape}" />
          <path d="M5.4 19.4 C3.8 22.0 4.4 25.6 7.4 27.0 C10.4 28.4 13.6 27.0 15.4 24.2 C19.2 18.8 23.8 12.2 28.2 4.0 C20.6 8.8 13.0 13.2 7.2 17.8" />
          <path d="M14.8 16.0 L21.2 10.6 M16.4 19.4 L23.4 13.2" stroke-width="${fine}" />
          <circle cx="9.6" cy="21.4" r="1.0" stroke-width="${fine}" />
          <circle cx="11.5" cy="23.2" r="0.65" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g fill="${c.primary}" stroke-linecap="round" stroke-linejoin="round">
          <path d="${outerFlame}" opacity="0.5" />
          <path d="${innerFlame}" opacity="0.75" />
          <path d="${rockShape}" />
          <circle cx="9.5" cy="21.4" r="1.0" fill="#FFFFFF" opacity="0.5" />
          <circle cx="11.5" cy="23.2" r="0.7" fill="#FFFFFF" opacity="0.45" />
          <circle cx="19.6" cy="9.2" r="0.85" />
          <circle cx="22.8" cy="14.2" r="0.8" />
        </g>`;
      }

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <linearGradient id="wimoji-meteor-fire" x1="0.1" y1="0.9" x2="0.9" y2="0.1">
            <stop offset="0%" stop-color="${isDuotone ? c.accent : '#DC2626'}" />
            <stop offset="48%" stop-color="${isDuotone ? c.primary : '#F97316'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.secondary : '#FACC15'}" stop-opacity="0.1" />
          </linearGradient>
          <linearGradient id="wimoji-meteor-core" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stop-color="${isDuotone ? c.stroke : '#78350F'}" />
            <stop offset="65%" stop-color="${isDuotone ? c.primary : '#9A3412'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.secondary : '#EA580C'}" />
          </linearGradient>
        </defs>

        <!-- Outer Blazing Flame Envelope & Shockwave -->
        <path d="${outerFlame}" fill="url(#wimoji-meteor-fire)" fill-opacity="${isDuotone ? '0.65' : '0.92'}" />
        <!-- Inner Superheated Golden Flame Sheath -->
        <path d="${innerFlame}" fill="${isDuotone ? c.secondary : '#FACC15'}" opacity="${isDuotone ? '0.45' : '0.8'}" />
        <!-- White-Hot Leading Shockwave Rim -->
        <path d="M5.4 20.6 C4.4 23.2 5.8 25.8 8.4 26.6" stroke="#FEF08A" stroke-width="1.3" fill="none" opacity="0.9" />

        <!-- Forked Flame Plume Streaks -->
        <path d="M13.8 16.4 L23.6 7.8 M16.4 18.6 L24.6 11.4 M10.6 16.8 L19.4 9.6" stroke="${isDuotone ? c.accent : '#FB923C'}" stroke-width="1.25" fill="none" opacity="0.8" />

        <!-- Jagged Cratered Space Rock / Meteorite -->
        <path d="${rockShape}" fill="url(#wimoji-meteor-core)" stroke="${isDuotone ? c.stroke : '#451A03'}" stroke-width="0.95" />
        <!-- Craters & Glowing Molten Cracks -->
        <circle cx="9.6" cy="21.4" r="1.0" fill="${isDuotone ? c.stroke : '#451A03'}" opacity="0.55" />
        <circle cx="11.6" cy="23.2" r="0.65" fill="${isDuotone ? c.stroke : '#451A03'}" opacity="0.5" />
        <path d="M7.4 22.8 L9.0 23.8 L10.8 24.4" stroke="#FDBA74" stroke-width="0.8" fill="none" opacity="0.85" />

        <!-- Flying Molten Embers -->
        <circle cx="19.6" cy="8.4" r="0.85" fill="${isDuotone ? c.secondary : '#FDE047'}" />
        <circle cx="23.4" cy="13.8" r="0.75" fill="${isDuotone ? c.accent : '#F97316'}" />
        <circle cx="16.2" cy="11.2" r="0.65" fill="#FEF08A" />
        <circle cx="26.2" cy="9.2" r="0.6" fill="#FB923C" opacity="0.85" />
      </g>`;
    },
  },
  {
    id: 'shamrock',
    char: '☘',
    name: 'Shamrock',
    unicodeHex: 'U+2618',
    category: 'weather',
    tags: ['shamrock', 'clover', 'plant', 'nature', 'irish', 'lucky', 'green'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#10B981',
        fillSecondary: '#059669',
        stroke: '#047857',
      });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}" fill="none">
          <circle cx="16" cy="9.5" r="4" />
          <circle cx="10.5" cy="17" r="4" />
          <circle cx="21.5" cy="17" r="4" />
          <path d="M16 16v10c0 1-1 2-2 2" />
        </g>`;
      }
      return `${badge}<g>
        <path d="M16 16c0 5-1 9-3 11" stroke="${c.secondary}" stroke-width="${opts.strokeWidth + 0.5}" stroke-linecap="round" fill="none" />
        <circle cx="16" cy="9.5" r="4.5" fill="${c.primary}" />
        <circle cx="10.5" cy="16.5" r="4.5" fill="${c.primary}" />
        <circle cx="21.5" cy="16.5" r="4.5" fill="${c.primary}" />
        <circle cx="16" cy="15" r="2.5" fill="${c.primary}" />
      </g>`;
    },
  },
  {
    id: 'hot-springs',
    char: '♨',
    name: 'Hot Springs',
    unicodeHex: 'U+2668',
    category: 'weather',
    tags: ['hot springs', 'onsen', 'thermal', 'steam', 'warm', 'spa', 'relax'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#EF4444',
        fillSecondary: '#F87171',
        stroke: '#B91C1C',
      });
      const badge = getBadgeMarkup(opts);
      const stroke = c.stroke === 'none' ? c.primary : c.stroke;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}" fill="none">
        <ellipse cx="16" cy="24" rx="10" ry="3" />
        <path d="M11 18c0-3 2-4 2-7s-2-4-2-7" />
        <path d="M16 18c0-3 2-4 2-7s-2-4-2-7" />
        <path d="M21 18c0-3 2-4 2-7s-2-4-2-7" />
      </g>`;
    },
  },
];
