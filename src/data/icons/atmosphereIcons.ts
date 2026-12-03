import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const atmosphereIcons: WimojiIconDef[] = [
  {
    id: 'thermometer',
    char: '🌡',
    name: 'Thermometer',
    unicodeHex: 'U+1F321',
    category: 'weather',
    tags: ['thermometer', 'temperature', 'hot', 'cold', 'weather', 'climate', 'heat'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#E2E8F0', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M14 19V7a2 2 0 0 1 4 0v12a5 5 0 1 1-4 0z" />
          <path d="M16 11v7" />
          <circle cx="16" cy="22" r="2.5" />
        </g>`;
      }
      return `${badge}<g>
        <path d="M14 19V7a2 2 0 0 1 4 0v12a5 5 0 1 1-4 0z" fill="${c.secondary}" stroke="#94A3B8" stroke-width="1.2" />
        <path d="M16 12v7" stroke="${c.primary}" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="16" cy="22" r="3" fill="${c.primary}" />
      </g>`;
    },
  },
  {
    id: 'sun-behind-small-cloud',
    char: '🌤',
    name: 'Sun Behind Small Cloud',
    unicodeHex: 'U+1F324',
    category: 'weather',
    tags: ['sun', 'small cloud', 'mostly sunny', 'weather', 'sky', 'warm'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#BAE6FD', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" fill="none">
          <circle cx="14" cy="13" r="5" />
          <path d="M14 5v2.5M7 8l1.8 1.8M21 8l-1.8 1.8M5 14h2.5M23 14h-2" />
          <path d="M12 24h12a4 4 0 0 0 1-7.9 5.5 5.5 0 0 0-8.5-1.5A3.5 3.5 0 0 0 12 24z" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Sun with prominent rays -->
        <circle cx="14" cy="13" r="5.5" fill="${c.primary}" />
        <path d="M14 4v3M6.5 6.5l2.2 2.2M21.5 6.5l-2.2 2.2M4 13h3M24 13h-2" stroke="${c.primary}" stroke-width="2" stroke-linecap="round" />
        <!-- Small cloud in front -->
        <path d="M11 25h13a4 4 0 0 0 1-7.9 5.5 5.5 0 0 0-8.5-1.5A3.5 3.5 0 0 0 11 25z" fill="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'sun-behind-large-cloud',
    char: '🌥',
    name: 'Sun Behind Large Cloud',
    unicodeHex: 'U+1F325',
    category: 'weather',
    tags: ['sun', 'large cloud', 'mostly cloudy', 'overcast', 'weather', 'sky'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#94A3B8', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Sun Arc & Prominent Radiant Rays Behind Cloud -->
          <path d="M6 12 A5.5 5.5 0 1 1 16.5 11" />
          <path d="M11 2.5v3M5.5 5.5l2.2 2.2M16.5 5.5l-2.2 2.2M3 11h3" />
          <!-- Large Cloud in front -->
          <path d="M6 25h19a5 5 0 0 0 1-9.9A7.5 7.5 0 0 0 10 14a5 5 0 0 0-4 11z" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Sun Behind Cloud -->
        <circle cx="12" cy="11" r="5.5" fill="${c.primary}" />
        <path d="M12 2.5v3M5.5 5.5l2.2 2.2M18.5 5.5l-2.2 2.2M3.5 11h3" stroke="${c.primary}" stroke-width="2" stroke-linecap="round" />
        <!-- Large cloud taking main focus -->
        <path d="M6 25h19a5 5 0 0 0 1-9.9A7.5 7.5 0 0 0 10 14a5 5 0 0 0-4 11z" fill="${c.secondary}" stroke="${c.stroke}" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'sun-behind-rain-cloud',
    char: '🌦',
    name: 'Sun Behind Rain Cloud',
    unicodeHex: 'U+1F326',
    category: 'weather',
    tags: ['sun', 'rain', 'cloud', 'shower', 'weather', 'sprinkle'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#94A3B8', fillAccent: '#38BDF8', stroke: '#0284C7' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Sun Arc & Radiant Rays behind -->
          <path d="M7 10 A4.5 4.5 0 1 1 16.5 10" />
          <path d="M11.5 2.5v2.5M6 5l1.8 1.8M17 5l-1.8 1.8M3.5 10h2.5" />
          <!-- Cloud in front -->
          <path d="M6.5 20h17a4.5 4.5 0 0 0 .8-8.9A6.5 6.5 0 0 0 10.5 12 4 4 0 0 0 6.5 20z" />
          <!-- True Droplets -->
          <path d="M8.5 22.5c-.7 1.1-1.3 2-1.3 2.7a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.7z" />
          <path d="M14.5 22.5c-.7 1.1-1.3 2-1.3 2.7a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.7z" />
          <path d="M20.5 22.5c-.7 1.1-1.3 2-1.3 2.7a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.7z" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Sun -->
        <circle cx="12" cy="10" r="4.5" fill="${c.primary}" />
        <path d="M12 2.5v2.5M6 5l1.8 1.8M18 5l-1.8 1.8" stroke="${c.primary}" stroke-width="1.8" />
        <!-- Cloud -->
        <path d="M6.5 20h17a4.5 4.5 0 0 0 .8-8.9A6.5 6.5 0 0 0 10.5 12 4 4 0 0 0 6.5 20z" fill="${c.secondary}" stroke="${c.stroke}" stroke-width="0.8" />
        <!-- Rain Drops in clear Sky Blue with blue stroke (never black) -->
        <path d="M8.5 22.5c-.7 1.1-1.3 2-1.3 2.7a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.7z" fill="#38BDF8" stroke="#0284C7" stroke-width="0.8" />
        <path d="M14.5 22.5c-.7 1.1-1.3 2-1.3 2.7a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.7z" fill="#38BDF8" stroke="#0284C7" stroke-width="0.8" />
        <path d="M20.5 22.5c-.7 1.1-1.3 2-1.3 2.7a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.7z" fill="#38BDF8" stroke="#0284C7" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'cloud-with-rain',
    char: '🌧',
    name: 'Cloud with Rain',
    unicodeHex: 'U+1F327',
    category: 'weather',
    tags: ['cloud', 'rain', 'drops', 'shower', 'weather', 'rainy', 'wet'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#64748B', fillSecondary: '#38BDF8', stroke: '#334155' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M7 19h18a5 5 0 0 0 1-9.9A7 7 0 0 0 10 10a4.5 4.5 0 0 0-3 9z" />
          <!-- Clear Droplets -->
          <path d="M8.5 22c-.7 1.2-1.3 2.1-1.3 2.8a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.8z" />
          <path d="M13.5 23c-.7 1.2-1.3 2.1-1.3 2.8a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.8z" />
          <path d="M18.5 22c-.7 1.2-1.3 2.1-1.3 2.8a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.8z" />
          <path d="M23.5 23c-.7 1.2-1.3 2.1-1.3 2.8a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.8z" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <path d="M7 19h18a5 5 0 0 0 1-9.9A7 7 0 0 0 10 10a4.5 4.5 0 0 0-3 9z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <path d="M8.5 22c-.7 1.2-1.3 2.1-1.3 2.8a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.8z" fill="#38BDF8" stroke="#0284C7" stroke-width="0.8" />
        <path d="M13.5 23c-.7 1.2-1.3 2.1-1.3 2.8a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.8z" fill="#38BDF8" stroke="#0284C7" stroke-width="0.8" />
        <path d="M18.5 22c-.7 1.2-1.3 2.1-1.3 2.8a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.8z" fill="#38BDF8" stroke="#0284C7" stroke-width="0.8" />
        <path d="M23.5 23c-.7 1.2-1.3 2.1-1.3 2.8a1.3 1.3 0 0 0 2.6 0c0-.7-.6-1.6-1.3-2.8z" fill="#38BDF8" stroke="#0284C7" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'cloud-with-snow',
    char: '🌨',
    name: 'Cloud with Snow',
    unicodeHex: 'U+1F328',
    category: 'weather',
    tags: ['cloud', 'snow', 'flurries', 'cold', 'winter', 'weather'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#64748B', fillSecondary: '#E0F2FE', stroke: '#334155' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M7 18h18a5 5 0 0 0 1-9.9A7 7 0 0 0 10 9a4.5 4.5 0 0 0-3 9z" />
          <!-- Falling Snowflake Asterisks (not black dots) -->
          <path d="M9 21v4 M7 23h4 M7.5 21.5l3 3 M10.5 21.5l-3 3" />
          <path d="M15 23v4 M13 25h4 M13.5 23.5l3 3 M16.5 23.5l-3 3" />
          <path d="M21 21v4 M19 23h4 M19.5 21.5l3 3 M22.5 21.5l-3 3" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <path d="M7 18h18a5 5 0 0 0 1-9.9A7 7 0 0 0 10 9a4.5 4.5 0 0 0-3 9z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <path d="M9 21v4 M7 23h4 M7.5 21.5l3 3 M10.5 21.5l-3 3" stroke="#BAE6FD" stroke-width="1.3" />
        <path d="M15 23v4 M13 25h4 M13.5 23.5l3 3 M16.5 23.5l-3 3" stroke="#BAE6FD" stroke-width="1.3" />
        <path d="M21 21v4 M19 23h4 M19.5 21.5l3 3 M22.5 21.5l-3 3" stroke="#BAE6FD" stroke-width="1.3" />
      </g>`;
    },
  },
  {
    id: 'cloud-with-lightning',
    char: '🌩',
    name: 'Cloud with Lightning',
    unicodeHex: 'U+1F329',
    category: 'weather',
    tags: ['cloud', 'lightning', 'thunder', 'storm', 'weather', 'tempest'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#64748B', fillSecondary: '#F59E0B', stroke: '#334155' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Cloud contour cleanly open at lightning strike -->
          <path d="M7 18h5 M18 18h7a5 5 0 0 0 1-9.9A7 7 0 0 0 10 9a4.5 4.5 0 0 0-3 9z" />
          <!-- Sharp Bold Lightning Bolt -->
          <polygon points="15.5,13 11.5,20 15.5,20 13,28 19.5,19.5 15.5,19.5 18,13" fill="${c.stroke}" stroke="${c.stroke}" stroke-width="0.8" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <path d="M7 18h18a5 5 0 0 0 1-9.9A7 7 0 0 0 10 9a4.5 4.5 0 0 0-3 9z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <polygon points="15.5,13 11.5,20 15.5,20 13,28 19.5,19.5 15.5,19.5 18,13" fill="#FBBF24" stroke="#D97706" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'tornado',
    char: '🌪',
    name: 'Tornado',
    unicodeHex: 'U+1F32A',
    category: 'weather',
    tags: ['tornado', 'twister', 'cyclone', 'whirlwind', 'storm', 'weather'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#64748B', stroke: '#334155' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth + 0.8}" stroke-linecap="round" fill="none">
        <path d="M5 6h22M7 10h18M9 14h14M11 18h10M13 22h6M15 26h2" />
      </g>`;
    },
  },
  {
    id: 'fog',
    char: '🌫',
    name: 'Fog',
    unicodeHex: 'U+1F32B',
    category: 'weather',
    tags: ['fog', 'mist', 'haze', 'weather', 'cloudy', 'grey'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#94A3B8', stroke: '#64748B' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth + 1.2}" stroke-linecap="round" fill="none">
        <path d="M5 9h22M3 14h26M6 19h20M4 24h24" />
      </g>`;
    },
  },
  {
    id: 'wind-face',
    char: '🌬',
    name: 'Wind Face',
    unicodeHex: 'U+1F32C',
    category: 'weather',
    tags: ['wind', 'blow', 'breeze', 'face', 'cloud', 'gust', 'weather'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#E0F2FE',
        fillSecondary: '#38BDF8',
        fillAccent: '#7DD3FC',
        stroke: '#0284C7',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const cloudProfile = 'M15.4 9.0 C15.4 6.2 12.6 5.2 10.6 6.6 C7.4 5.8 4.6 8.4 5.2 11.8 C2.8 13.0 2.4 16.8 4.4 18.6 C3.8 21.8 6.4 24.8 10.0 24.4 C12.4 24.2 14.4 22.8 15.0 20.6 C15.2 19.6 15.2 18.8 15.2 18.2 L16.2 17.5 C16.6 17.2 16.6 16.5 16.0 16.2 L15.2 15.9 L16.1 15.4 C16.6 15.1 16.6 14.4 16.0 14.1 L15.2 13.8 L16.9 12.8 C17.5 12.4 17.3 11.5 16.5 11.1 L15.4 10.5 Z';

      if (isOutline) {
        const fine = Math.max(0.8, sw * 0.65);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${cloudProfile}" />
          <!-- Calm Curved Eye & Brow -->
          <path d="M11.0 11.6 Q12.4 10.6 13.8 11.6" stroke-width="${fine}" />
          <path d="M10.4 14.5 Q11.8 16.0 10.6 17.5" stroke-width="${fine}" />
          <!-- Swirling Wind Gusts -->
          <path d="M17.8 14.2 H24.4 C26.6 14.2 27.6 12.4 27.0 10.8 C26.4 9.4 24.4 9.6 24.0 11.0" />
          <path d="M18.0 16.2 H26.8 C28.6 16.2 29.4 17.4 28.8 18.6" />
          <path d="M17.4 18.2 H23.4 C25.6 18.2 26.6 20.0 26.0 21.6 C25.4 23.0 23.4 22.8 23.0 21.4" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${cloudProfile}" fill="${c.primary}" />
          <!-- Eye & Cheek Cutouts -->
          <path d="M11.0 11.6 Q12.4 10.6 13.8 11.6" stroke="#FFFFFF" stroke-width="1.15" fill="none" />
          <path d="M10.4 14.5 Q11.8 16.0 10.6 17.5" stroke="#FFFFFF" stroke-width="1.0" fill="none" />
          <!-- Wind Gust Swirls -->
          <g stroke="${c.primary}" stroke-width="1.8" fill="none">
            <path d="M17.8 14.2 H24.4 C26.6 14.2 27.6 12.4 27.0 10.8 C26.4 9.4 24.4 9.6 24.0 11.0" />
            <path d="M18.0 16.2 H26.8 C28.6 16.2 29.4 17.4 28.8 18.6" />
            <path d="M17.4 18.2 H23.4 C25.6 18.2 26.6 20.0 26.0 21.6 C25.4 23.0 23.4 22.8 23.0 21.4" />
          </g>
        </g>`;
      }

      const windCol = isDuotone ? c.secondary : '#38BDF8';
      const deepStroke = isDuotone ? c.stroke : '#0284C7';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <linearGradient id="wimoji-wind-cloud" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stop-color="#FFFFFF" />
            <stop offset="65%" stop-color="${isDuotone ? c.primary : '#E0F2FE'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.accent : '#BAE6FD'}" />
          </linearGradient>
        </defs>

        <!-- Puffy Cloud Face Profile -->
        <path d="${cloudProfile}" fill="url(#wimoji-wind-cloud)" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${deepStroke}" stroke-width="1.2" />

        <!-- Subtle Cloud Puff Highlight & Puffed Cheek Blush -->
        <path d="M6.4 11.2 C6.2 9.4 7.8 7.8 9.8 8.0" stroke="#FFFFFF" stroke-width="1.1" fill="none" opacity="0.8" />
        <circle cx="11.8" cy="15.8" r="1.7" fill="${isDuotone ? c.accent : '#93C5FD'}" opacity="0.45" />
        <path d="M10.4 14.6 Q11.8 16.0 10.6 17.4" stroke="${deepStroke}" stroke-width="0.9" fill="none" opacity="0.7" />

        <!-- Peaceful Closed Eye & Soft Brow -->
        <path d="M11.1 9.6 Q12.6 8.8 14.0 9.6" stroke="${deepStroke}" stroke-width="0.8" fill="none" opacity="0.7" />
        <path d="M11.0 11.7 Q12.5 10.7 13.9 11.7" stroke="${isDuotone ? c.stroke : '#0F172A'}" stroke-width="1.2" fill="none" />

        <!-- Dynamic Swirling Wind Streams -->
        <g fill="none">
          <path d="M17.8 14.2 H24.4 C26.6 14.2 27.6 12.4 27.0 10.8 C26.4 9.4 24.4 9.6 24.0 11.0" stroke="${windCol}" stroke-width="1.8" />
          <path d="M18.0 16.2 H26.8 C28.6 16.2 29.4 17.4 28.8 18.6" stroke="${deepStroke}" stroke-width="1.6" />
          <path d="M17.4 18.2 H23.4 C25.6 18.2 26.6 20.0 26.0 21.6 C25.4 23.0 23.4 22.8 23.0 21.4" stroke="${windCol}" stroke-width="1.7" />
          <!-- Inner Crisp Air Highlights -->
          <path d="M18.6 14.2 H23.4" stroke="#E0F2FE" stroke-width="0.6" opacity="0.85" />
          <path d="M18.8 16.2 H25.2" stroke="#BAE6FD" stroke-width="0.55" opacity="0.8" />
        </g>
      </g>`;
    },
  },
];
