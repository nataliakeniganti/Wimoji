import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const natureCelestialIcons: WimojiIconDef[] = [
  {
    id: 'rainbow',
    char: '🌈',
    name: 'Rainbow',
    unicodeHex: 'U+1F308',
    category: 'weather',
    tags: ['rainbow', 'nature', 'sky', 'colors', 'pride', 'weather', 'hope'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" fill="none">
          <path d="M4 26a12 12 0 0 1 24 0" />
          <path d="M7 26a9 9 0 0 1 18 0" />
          <path d="M10 26a6 6 0 0 1 12 0" />
          <path d="M13 26a3 3 0 0 1 6 0" />
        </g>`;
      }
      return `${badge}<g fill="none" stroke-linecap="round">
        <path d="M4 26a12 12 0 0 1 24 0" stroke="#EF4444" stroke-width="2.6" />
        <path d="M6.6 26a9.4 9.4 0 0 1 18.8 0" stroke="#F97316" stroke-width="2.6" />
        <path d="M9.2 26a6.8 6.8 0 0 1 13.6 0" stroke="#FBBF24" stroke-width="2.6" />
        <path d="M11.8 26a4.2 4.2 0 0 1 8.4 0" stroke="#10B981" stroke-width="2.6" />
        <path d="M14.4 26a1.6 1.6 0 0 1 3.2 0" stroke="#3B82F6" stroke-width="2.6" />
      </g>`;
    },
  },
  {
    id: 'bridge-at-night',
    char: '🌉',
    name: 'Bridge at Night',
    unicodeHex: 'U+1F309',
    category: 'weather',
    tags: ['bridge', 'night', 'golden gate', 'suspension bridge', 'city', 'evening', 'stars', 'moon', 'water', '🌉'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#0B132B',
        fillSecondary: '#FACC15',
        fillAccent: '#DC2626',
        stroke: '#0F172A',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const mainCable = 'M3.5 14.0 Q7.6 13.4 10.3 8.4 Q16.0 16.2 21.8 9.8 Q24.8 13.8 28.5 14.8';

      if (isOutline) {
        const fine = Math.max(0.65, sw * 0.52);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <clipPath id="wimoji-bridge-night-outline-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <g clip-path="url(#wimoji-bridge-night-outline-clip)">
            <!-- Crescent Moon & Stars -->
            <path d="M16.2 6.8 A1.7 1.7 0 1 0 17.6 9.4 A1.3 1.3 0 1 1 16.2 6.8 Z" stroke-width="${fine}" />
            <circle cx="6.8" cy="7.8" r="0.55" fill="${c.stroke}" stroke="none" />
            <circle cx="25.2" cy="7.6" r="0.55" fill="${c.stroke}" stroke="none" />

            <!-- Left & Right Suspension Towers -->
            <path d="M9.6 22.0 V8.4 M11.0 22.0 V8.4 M9.6 11.0 H11.0 M9.6 14.4 H11.0" />
            <path d="M21.2 22.0 V9.8 M22.4 22.0 V9.8 M21.2 12.2 H22.4 M21.2 15.2 H22.4" />

            <!-- Suspension Cables, Verticals & Bridge Deck -->
            <path d="${mainCable}" stroke-width="${fine}" />
            <path d="M6.4 13.2 V17.8 M8.4 11.4 V17.8 M13.2 11.8 V17.8 M16.0 13.4 V17.8 M18.8 12.2 V17.8 M24.8 12.6 V17.8" stroke-width="${fine}" />
            <line x1="4.0" y1="17.8" x2="28.0" y2="17.8" />

            <!-- Water Horizon & Light Reflections -->
            <line x1="4.0" y1="22.0" x2="28.0" y2="22.0" stroke-width="${fine}" />
            <path d="M8.0 24.2 H13.0 M19.0 24.2 H24.0 M13.5 26.0 H18.5" stroke-width="${fine}" />
          </g>
          <rect x="4" y="4" width="24" height="24" rx="4" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <clipPath id="wimoji-bridge-night-sil-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />
          <g clip-path="url(#wimoji-bridge-night-sil-clip)">
            <!-- Moon & Stars -->
            <path d="M16.2 6.8 A1.7 1.7 0 1 0 17.6 9.4 A1.3 1.3 0 1 1 16.2 6.8 Z" fill="#FFFFFF" />
            <circle cx="6.8" cy="7.8" r="0.65" fill="#FFFFFF" />
            <circle cx="25.2" cy="7.6" r="0.65" fill="#FFFFFF" />

            <!-- Suspension Bridge Cutout -->
            <g stroke="#FFFFFF" fill="none">
              <path d="M9.7 22.0 V8.4 M10.9 22.0 V8.4 M9.7 11.2 H10.9 M9.7 14.4 H10.9" stroke-width="1.2" />
              <path d="M21.2 22.0 V9.8 M22.3 22.0 V9.8 M21.2 12.2 H22.3 M21.2 15.2 H22.3" stroke-width="1.15" />
              <path d="${mainCable}" stroke-width="1.05" />
              <path d="M6.4 13.2 V17.8 M8.4 11.4 V17.8 M13.2 11.8 V17.8 M16.0 13.4 V17.8 M18.8 12.2 V17.8 M24.8 12.6 V17.8" stroke-width="0.6" />
              <line x1="4.0" y1="17.8" x2="28.0" y2="17.8" stroke-width="1.3" />
              <line x1="4.0" y1="22.0" x2="28.0" y2="22.0" stroke-width="0.8" />
              <path d="M7.8 24.2 H13.2 M18.8 24.2 H24.2 M13.4 26.0 H18.6" stroke-width="0.8" />
            </g>
          </g>
        </g>`;
      }

      const skyTop = isDuotone ? c.primary : '#060B1E';
      const skyBottom = isDuotone ? c.primary : '#1E1B4B';
      const waterTop = isDuotone ? c.stroke : '#1E3A8A';
      const waterBottom = isDuotone ? c.stroke : '#0F172A';
      const towerCol = isDuotone ? c.accent : '#DC2626';
      const towerShade = isDuotone ? c.stroke : '#991B1B';
      const lightColor = isDuotone ? c.secondary : '#FACC15';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-bridge-night-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <linearGradient id="wimoji-bridge-night-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${skyTop}" />
            <stop offset="100%" stop-color="${skyBottom}" />
          </linearGradient>
          <linearGradient id="wimoji-bridge-night-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${waterTop}" />
            <stop offset="100%" stop-color="${waterBottom}" />
          </linearGradient>
        </defs>

        <g clip-path="url(#wimoji-bridge-night-clip)">
          <!-- Midnight Sky -->
          <rect x="4" y="4" width="24" height="18.2" fill="url(#wimoji-bridge-night-sky)" fill-opacity="${isDuotone ? '0.92' : '1'}" />
          <path d="M4 16.5 H28 V22.2 H4 Z" fill="#1D4ED8" opacity="0.22" />

          <!-- Crescent Moon & Starry Night Sky -->
          <path d="M16.2 6.8 A1.7 1.7 0 1 0 17.6 9.4 A1.3 1.3 0 1 1 16.2 6.8 Z" fill="#FEF08A" />
          <circle cx="6.6" cy="7.6" r="0.6" fill="#FDE68A" />
          <circle cx="12.6" cy="6.6" r="0.45" fill="#E2E8F0" opacity="0.85" />
          <circle cx="20.2" cy="6.9" r="0.45" fill="#E2E8F0" opacity="0.8" />
          <circle cx="25.2" cy="7.6" r="0.6" fill="#FDE68A" />
          <circle cx="24.6" cy="10.8" r="0.45" fill="#FDE68A" opacity="0.75" />
          <circle cx="7.4" cy="11.0" r="0.4" fill="#E2E8F0" opacity="0.7" />

          <!-- Night Bay Water -->
          <rect x="4" y="21.8" width="24" height="6.2" fill="url(#wimoji-bridge-night-sea)" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
          <line x1="4" y1="21.8" x2="28" y2="21.8" stroke="#60A5FA" stroke-width="0.6" opacity="0.45" />

          <!-- Shimmering Bridge & Moon Reflections on Water -->
          <path d="M6.8 23.4 H13.4 M18.6 23.4 H25.2" stroke="${lightColor}" stroke-width="0.7" opacity="0.6" />
          <path d="M14.2 24.8 H17.8 M8.6 25.0 H12.2 M19.8 25.0 H23.4" stroke="#FEF08A" stroke-width="0.6" opacity="0.48" />
          <path d="M15.0 26.4 H17.0 M9.6 26.4 H11.2 M20.8 26.4 H22.4" stroke="#93C5FD" stroke-width="0.55" opacity="0.42" />

          <!-- Suspender Verticals -->
          <g stroke="${towerCol}" stroke-width="0.6" opacity="0.75">
            <line x1="6.4" y1="13.2" x2="6.4" y2="17.8" />
            <line x1="8.4" y1="11.4" x2="8.4" y2="17.8" />
            <line x1="13.2" y1="11.8" x2="13.2" y2="17.8" />
            <line x1="16.0" y1="13.4" x2="16.0" y2="17.8" />
            <line x1="18.8" y1="12.2" x2="18.8" y2="17.8" />
            <line x1="24.8" y1="12.6" x2="24.8" y2="17.8" />
          </g>

          <!-- Illuminated Golden Cable Glow & Main Suspension Cable -->
          <path d="${mainCable}" stroke="${lightColor}" stroke-width="1.8" fill="none" opacity="0.28" />
          <path d="${mainCable}" stroke="${towerCol}" stroke-width="1.05" fill="none" />

          <!-- Bridge Deck & Pier Bases -->
          <rect x="8.8" y="21.3" width="3.0" height="0.9" fill="#475569" />
          <rect x="20.4" y="21.3" width="2.8" height="0.9" fill="#475569" />
          <rect x="3.5" y="17.6" width="25.0" height="1.25" fill="#1E293B" />
          <line x1="3.5" y1="17.6" x2="28.5" y2="17.6" stroke="#CBD5E1" stroke-width="0.55" opacity="0.65" />

          <!-- Left Golden Gate Tower -->
          <path d="M9.3 21.5 V8.4 H10.0 V10.8 H10.6 V8.4 H11.3 V21.5 Z" fill="${towerCol}" />
          <rect x="9.5" y="11.0" width="1.6" height="0.9" fill="${towerShade}" />
          <rect x="9.4" y="14.4" width="1.8" height="1.0" fill="${towerShade}" />

          <!-- Right Golden Gate Tower -->
          <path d="M20.9 21.5 V9.8 H21.5 V12.0 H22.1 V9.8 H22.7 V21.5 Z" fill="${towerCol}" />
          <rect x="21.0" y="12.2" width="1.5" height="0.85" fill="${towerShade}" />
          <rect x="21.0" y="15.2" width="1.6" height="0.9" fill="${towerShade}" />

          <!-- Warm Bridge Deck & Cable Lights -->
          <circle cx="10.3" cy="8.2" r="0.65" fill="#FEF08A" />
          <circle cx="21.8" cy="9.6" r="0.6" fill="#FEF08A" />
          <circle cx="6.4" cy="13.2" r="0.42" fill="${lightColor}" />
          <circle cx="8.4" cy="11.4" r="0.42" fill="${lightColor}" />
          <circle cx="13.2" cy="11.8" r="0.42" fill="${lightColor}" />
          <circle cx="16.0" cy="13.4" r="0.42" fill="${lightColor}" />
          <circle cx="18.8" cy="12.2" r="0.42" fill="${lightColor}" />
          <circle cx="24.8" cy="12.6" r="0.42" fill="${lightColor}" />
          <circle cx="6.0" cy="17.15" r="0.45" fill="${lightColor}" />
          <circle cx="13.2" cy="17.15" r="0.45" fill="${lightColor}" />
          <circle cx="16.0" cy="17.15" r="0.45" fill="${lightColor}" />
          <circle cx="18.8" cy="17.15" r="0.45" fill="${lightColor}" />
          <circle cx="25.6" cy="17.15" r="0.45" fill="${lightColor}" />
        </g>
      </g>`;
    },
  },
  {
    id: 'water-wave',
    char: '🌊',
    name: 'Water Wave',
    unicodeHex: 'U+1F30A',
    category: 'weather',
    tags: ['wave', 'water', 'ocean', 'sea', 'surf', 'tsunami', 'nature', 'blue'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#38BDF8', fillSecondary: '#0284C7', stroke: '#0369A1' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<path d="M4 24c4 0 7-3 9-7 2-4 5-8 9-8 2 0 4 1 5 3-1 2-3 3-5 3-3 0-5 3-7 6-2 3-5 3-7 3" stroke="${c.stroke}" stroke-width="${opts.strokeWidth + 0.5}" stroke-linecap="round" fill="none" />`;
      }
      return `${badge}<g>
        <path d="M4 26c4 0 7-3 9-7 2-4 5-8 9-8 3 0 5 2 6 5-1.5 1-3.5 1.5-5 1.5-4 0-6 4-8 7-2 3-5 3-7 3-1 0-3-.5-4-1.5z" fill="${c.primary}" />
        <path d="M22 11c1-1 3-1 5 1-1.5 2-3 3-5 3s-3-2 0-4z" fill="#F8FAFC" />
        <path d="M4 27c5 0 8-2 11-5s5-4 9-4c3 0 5 1 5 3" stroke="#BAE6FD" stroke-width="2" stroke-linecap="round" fill="none" />
      </g>`;
    },
  },
  {
    id: 'volcano',
    char: '🌋',
    name: 'Volcano',
    unicodeHex: 'U+1F30B',
    category: 'weather',
    tags: ['volcano', 'eruption', 'lava', 'mountain', 'nature', 'magma', 'fire'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#78716C', fillSecondary: '#EF4444', stroke: '#57534E' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M5 27l7-13h8l7 13H5z" />
          <path d="M12 14c1-2 2-3 4-3s3 1 4 3" />
          <path d="M14 8l-2-4M18 8l2-4M16 6V3" />
        </g>`;
      }
      return `${badge}<g>
        <path d="M4 28L12 13h8l8 15H4z" fill="${c.primary}" />
        <path d="M12 13h8l-2 5h-4z" fill="${c.secondary}" />
        <path d="M13 18v5M16 18v7M19 18v4" stroke="${c.secondary}" stroke-width="1.8" stroke-linecap="round" />
        <path d="M13 9L11 4M19 9l2-4M16 8V3" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" />
        <circle cx="16" cy="4" r="1.5" fill="#EF4444" />
      </g>`;
    },
  },
  {
    id: 'milky-way',
    char: '🌌',
    name: 'Milky Way',
    unicodeHex: 'U+1F30C',
    category: 'weather',
    tags: ['milky way', 'galaxy', 'space', 'stars', 'cosmos', 'universe', 'astronomy'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#8B5CF6',
        fillSecondary: '#38BDF8',
        fillAccent: '#EC4899',
        stroke: '#1E1B4B',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      if (isOutline) {
        const fine = Math.max(0.75, sw * 0.6);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="4" y="4" width="24" height="24" rx="4" />
          <path d="M5.5 23.5 C10.5 21.0 13.5 18.0 16.5 14.5 C19.5 11.0 22.5 8.2 26.5 5.8" />
          <path d="M8.0 26.0 C12.5 23.2 15.5 19.6 18.8 16.0 C21.8 12.6 24.4 10.4 27.0 8.8" stroke-width="${fine}" />
          <circle cx="9.2" cy="9.4" r="0.9" fill="${c.stroke}" stroke="none" />
          <circle cx="22.8" cy="21.6" r="0.9" fill="${c.stroke}" stroke="none" />
          <circle cx="14.0" cy="8.2" r="0.65" fill="${c.stroke}" stroke="none" />
          <circle cx="18.2" cy="24.2" r="0.65" fill="${c.stroke}" stroke="none" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <clipPath id="wimoji-milky-sil-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />
          <g clip-path="url(#wimoji-milky-sil-clip)">
            <path d="M3.5 25.5 C9.0 21.5 13.5 17.5 16.2 14.2 C19.2 10.6 23.0 7.4 28.5 4.2" stroke="#FFFFFF" stroke-width="5.2" opacity="0.28" fill="none" />
            <path d="M3.5 25.5 C9.0 21.5 13.5 17.5 16.2 14.2 C19.2 10.6 23.0 7.4 28.5 4.2" stroke="#FFFFFF" stroke-width="1.8" opacity="0.65" fill="none" />
            <circle cx="9.2" cy="9.4" r="1.0" fill="#FFFFFF" />
            <circle cx="22.8" cy="21.6" r="1.0" fill="#FFFFFF" />
            <circle cx="14.2" cy="8.0" r="0.7" fill="#FFFFFF" />
            <circle cx="17.8" cy="24.0" r="0.7" fill="#FFFFFF" />
          </g>
        </g>`;
      }

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-milky-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <linearGradient id="wimoji-milky-sky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${isDuotone ? c.stroke : '#020617'}" />
            <stop offset="48%" stop-color="${isDuotone ? c.stroke : '#11163B'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.stroke : '#090D24'}" />
          </linearGradient>
          <linearGradient id="wimoji-milky-nebula" x1="0.1" y1="0.9" x2="0.9" y2="0.1">
            <stop offset="0%" stop-color="${isDuotone ? c.primary : '#4C1D95'}" />
            <stop offset="30%" stop-color="${isDuotone ? c.primary : '#7C3AED'}" />
            <stop offset="55%" stop-color="${isDuotone ? c.accent : '#EC4899'}" />
            <stop offset="80%" stop-color="${isDuotone ? c.secondary : '#38BDF8'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.secondary : '#6366F1'}" />
          </linearGradient>
          <radialGradient id="wimoji-milky-core" cx="0.52" cy="0.48" r="0.48">
            <stop offset="0%" stop-color="#FEF3C7" stop-opacity="0.88" />
            <stop offset="38%" stop-color="${isDuotone ? c.accent : '#C084FC'}" stop-opacity="0.45" />
            <stop offset="100%" stop-color="${isDuotone ? c.primary : '#4338CA'}" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="wimoji-milky-glow-tr" cx="0.78" cy="0.22" r="0.35">
            <stop offset="0%" stop-color="${isDuotone ? c.secondary : '#38BDF8'}" stop-opacity="0.42" />
            <stop offset="100%" stop-color="${isDuotone ? c.secondary : '#38BDF8'}" stop-opacity="0" />
          </radialGradient>
        </defs>

        <g clip-path="url(#wimoji-milky-clip)">
          <!-- Deep Space Sky -->
          <rect x="4" y="4" width="24" height="24" fill="url(#wimoji-milky-sky)" fill-opacity="${isDuotone ? '0.9' : '1'}" />

          <!-- Outer Soft Galactic Haze Band -->
          <path d="M2.5 26.8 C8.2 22.8 12.6 18.8 16.0 15.0 C19.4 11.2 23.2 7.8 29.5 4.0" stroke="url(#wimoji-milky-nebula)" stroke-width="11.5" opacity="${isDuotone ? '0.45' : '0.42'}" fill="none" />
          <!-- Mid-Band Cosmic Nebula Stream -->
          <path d="M3.2 26.0 C8.8 22.2 13.0 18.2 16.2 14.8 C19.4 11.2 23.4 8.0 28.8 4.6" stroke="url(#wimoji-milky-nebula)" stroke-width="6.2" opacity="${isDuotone ? '0.6' : '0.62'}" fill="none" />

          <!-- Luminous Galactic Core & Cyan Arm Glow -->
          <rect x="4" y="4" width="24" height="24" fill="url(#wimoji-milky-core)" />
          <rect x="4" y="4" width="24" height="24" fill="url(#wimoji-milky-glow-tr)" />

          <!-- Inner Starlight Ribbon -->
          <path d="M4.2 25.2 C9.5 21.6 13.4 17.8 16.4 14.6 C19.6 11.2 23.6 8.2 28.0 5.4" stroke="#E0E7FF" stroke-width="2.0" opacity="0.52" fill="none" />
          <!-- Subtle Cosmic Dust Rift -->
          <path d="M7.2 23.4 C11.4 20.6 14.4 17.6 16.8 15.0 C19.2 12.4 22.0 9.8 25.4 7.8" stroke="#0F172A" stroke-width="0.9" opacity="0.32" fill="none" />

          <!-- 4-Point Twinkling Stars -->
          <path d="M9.4 7.8 L9.8 9.0 L11.0 9.4 L9.8 9.8 L9.4 11.0 L9.0 9.8 L7.8 9.4 L9.0 9.0 Z" fill="#FFFFFF" />
          <path d="M22.6 20.2 L23.0 21.2 L24.0 21.6 L23.0 22.0 L22.6 23.0 L22.2 22.0 L21.2 21.6 L22.2 21.2 Z" fill="#FDE68A" />

          <!-- Starfield Clusters -->
          <circle cx="14.2" cy="7.6" r="0.65" fill="#E0F2FE" />
          <circle cx="19.8" cy="7.0" r="0.5" fill="#FFFFFF" opacity="0.85" />
          <circle cx="24.8" cy="13.2" r="0.6" fill="#BAE6FD" />
          <circle cx="7.4" cy="14.6" r="0.55" fill="#E9D5FF" />
          <circle cx="16.4" cy="14.6" r="0.7" fill="#FEF3C7" opacity="0.9" />
          <circle cx="12.2" cy="19.6" r="0.5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="17.8" cy="24.6" r="0.6" fill="#C4B5FD" />
          <circle cx="25.4" cy="25.2" r="0.5" fill="#FFFFFF" opacity="0.75" />
          <circle cx="6.8" cy="25.0" r="0.45" fill="#FDE68A" opacity="0.8" />
        </g>
      </g>`;
    },
  },
  {
    id: 'globe-europe-africa',
    char: '🌍',
    name: 'Globe Europe-Africa',
    unicodeHex: 'U+1F30D',
    category: 'weather',
    tags: ['globe', 'earth', 'world', 'planet', 'europe', 'africa', 'geography', '🌍'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#10B981', fillSecondary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const isOutline = opts.style === 'outline';
      const isDuotone = opts.style === 'duotone';
      const isSilhouette = opts.style === 'silhouette';

      const landPaths = [
        // Greenland/Iceland edge
        'M8.0 5.5 C9.8 4.4 12.2 4.4 12.6 6.2 C11.4 7.4 9.2 7.8 7.6 7.0 Z',
        // British Isles
        'M10.4 9.2 C11.0 8.6 11.8 9.0 11.6 10.0 C11.2 10.6 10.2 10.2 10.4 9.2 Z',
        // Europe & Eurasia
        'M14.2 5.2 C17.5 4.2 22.8 5.2 26.2 8.2 C27.8 10.0 28.4 12.2 27.6 13.8 C25.8 14.2 24.4 13.4 23.0 13.8 C21.8 14.2 21.0 13.2 20.0 13.2 C19.0 13.2 18.6 14.6 17.6 14.2 C16.6 13.8 16.4 12.6 15.2 12.8 C14.0 13.0 13.0 13.6 11.8 13.2 C11.0 12.8 11.2 11.4 12.2 10.6 C13.2 9.8 13.4 8.2 14.4 7.6 C15.2 7.0 14.6 6.0 14.2 5.2 Z',
        // Africa & Arabian Peninsula
        'M11.6 15.2 C13.2 14.2 16.0 14.6 18.0 15.2 C19.4 15.6 20.2 15.0 21.4 14.8 C23.2 14.6 25.0 15.4 25.6 16.8 C24.6 18.2 23.0 18.6 21.6 18.0 C21.2 19.2 22.2 20.0 22.4 21.0 C21.6 22.4 20.4 24.2 19.2 26.2 C18.2 27.6 16.8 27.4 16.2 25.8 C15.6 24.2 15.6 22.0 14.8 20.6 C14.0 19.6 11.6 19.8 10.4 18.6 C9.4 17.4 10.2 15.8 11.6 15.2 Z',
        // Madagascar
        'M22.4 22.2 C23.2 22.0 23.6 23.0 23.0 24.2 C22.4 24.6 21.8 23.4 22.4 22.2 Z',
      ];

      if (isOutline) {
        return `${badge}<defs><clipPath id="wimoji-globe-eu-clip"><circle cx="16" cy="16" r="12.5" /></clipPath></defs>
        <g stroke="${c.stroke}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <g clip-path="url(#wimoji-globe-eu-clip)" stroke-width="${Math.max(1, sw * 0.65)}">
            ${landPaths.map((d) => `<path d="${d}" />`).join('\n            ')}
          </g>
          <circle cx="16" cy="16" r="12.5" stroke-width="${sw}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<defs><clipPath id="wimoji-globe-eu-sil-clip"><circle cx="16" cy="16" r="12.5" /></clipPath></defs>
        <g>
          <circle cx="16" cy="16" r="12.5" fill="${c.primary}" />
          <g clip-path="url(#wimoji-globe-eu-sil-clip)" fill="#FFFFFF">
            ${landPaths.map((d) => `<path d="${d}" />`).join('\n            ')}
          </g>
        </g>`;
      }

      const landStroke = isDuotone ? c.stroke : '#047857';

      return `${badge}<defs><clipPath id="wimoji-globe-eu-color-clip"><circle cx="16" cy="16" r="12.5" /></clipPath></defs>
      <g>
        <circle cx="16" cy="16" r="12.5" fill="${c.secondary}"${isDuotone ? ` fill-opacity="${c.duotoneOpacity}"` : ''} />
        <g clip-path="url(#wimoji-globe-eu-color-clip)">
          ${landPaths
            .map(
              (d) =>
                `<path d="${d}" fill="${c.primary}" stroke="${landStroke}" stroke-width="0.6" stroke-linejoin="round" />`
            )
            .join('\n          ')}
          <ellipse cx="11.5" cy="9.5" rx="6.5" ry="4.5" transform="rotate(-35 11.5 9.5)" fill="#FFFFFF" opacity="0.16" />
        </g>
        <circle cx="16" cy="16" r="12.5" fill="none" stroke="${c.stroke}" stroke-width="1.1" />
      </g>`;
    },
  },
  {
    id: 'globe-americas',
    char: '🌎',
    name: 'Globe Americas',
    unicodeHex: 'U+1F30E',
    category: 'weather',
    tags: ['globe', 'earth', 'world', 'planet', 'americas', 'usa', 'geography', '🌎'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#10B981', fillSecondary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const isOutline = opts.style === 'outline';
      const isDuotone = opts.style === 'duotone';
      const isSilhouette = opts.style === 'silhouette';

      const landPaths = [
        // North & Central America
        'M7.2 7.4 C9.6 4.8 14.5 4.0 18.2 5.4 C19.4 6.2 18.6 7.8 17.2 8.4 C16.0 8.8 16.6 9.8 17.8 10.2 C18.4 11.0 17.0 12.6 15.4 13.6 C14.2 14.2 13.8 15.2 14.4 16.0 C14.8 16.6 14.2 17.2 13.2 16.6 C11.8 15.8 10.6 14.2 9.4 13.0 C8.2 11.8 6.4 10.4 6.4 8.8 C6.4 8.2 6.8 7.8 7.2 7.4 Z',
        // Greenland
        'M19.8 5.0 C21.6 5.4 23.4 6.6 23.8 8.0 C22.4 8.6 20.6 8.0 19.8 6.8 C19.4 6.0 19.4 5.4 19.8 5.0 Z',
        // Caribbean Islands
        'M16.2 14.8 C17.4 14.6 18.4 15.2 18.0 15.8 C17.2 16.0 16.2 15.6 16.2 14.8 Z',
        // South America
        'M14.6 17.2 C16.4 16.4 19.6 17.2 21.8 18.8 C23.6 20.2 23.6 22.0 21.8 23.6 C20.4 24.8 19.4 26.6 18.2 27.8 C17.2 28.0 16.6 26.8 16.6 25.0 C16.6 23.0 15.4 21.4 14.4 19.8 C13.6 18.6 13.6 17.8 14.6 17.2 Z',
      ];

      if (isOutline) {
        return `${badge}<defs><clipPath id="wimoji-globe-am-clip"><circle cx="16" cy="16" r="12.5" /></clipPath></defs>
        <g stroke="${c.stroke}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <g clip-path="url(#wimoji-globe-am-clip)" stroke-width="${Math.max(1, sw * 0.65)}">
            ${landPaths.map((d) => `<path d="${d}" />`).join('\n            ')}
          </g>
          <circle cx="16" cy="16" r="12.5" stroke-width="${sw}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<defs><clipPath id="wimoji-globe-am-sil-clip"><circle cx="16" cy="16" r="12.5" /></clipPath></defs>
        <g>
          <circle cx="16" cy="16" r="12.5" fill="${c.primary}" />
          <g clip-path="url(#wimoji-globe-am-sil-clip)" fill="#FFFFFF">
            ${landPaths.map((d) => `<path d="${d}" />`).join('\n            ')}
          </g>
        </g>`;
      }

      const landStroke = isDuotone ? c.stroke : '#047857';

      return `${badge}<defs><clipPath id="wimoji-globe-am-color-clip"><circle cx="16" cy="16" r="12.5" /></clipPath></defs>
      <g>
        <circle cx="16" cy="16" r="12.5" fill="${c.secondary}"${isDuotone ? ` fill-opacity="${c.duotoneOpacity}"` : ''} />
        <g clip-path="url(#wimoji-globe-am-color-clip)">
          ${landPaths
            .map(
              (d) =>
                `<path d="${d}" fill="${c.primary}" stroke="${landStroke}" stroke-width="0.6" stroke-linejoin="round" />`
            )
            .join('\n          ')}
          <ellipse cx="11.5" cy="9.5" rx="6.5" ry="4.5" transform="rotate(-35 11.5 9.5)" fill="#FFFFFF" opacity="0.16" />
        </g>
        <circle cx="16" cy="16" r="12.5" fill="none" stroke="${c.stroke}" stroke-width="1.1" />
      </g>`;
    },
  },
  {
    id: 'globe-asia-australia',
    char: '🌏',
    name: 'Globe Asia-Australia',
    unicodeHex: 'U+1F30F',
    category: 'weather',
    tags: ['globe', 'earth', 'world', 'planet', 'asia', 'australia', 'geography', '🌏'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#10B981', fillSecondary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const isOutline = opts.style === 'outline';
      const isDuotone = opts.style === 'duotone';
      const isSilhouette = opts.style === 'silhouette';

      const landPaths = [
        // Asia, India & Southeast Asia
        'M6.6 7.8 C9.8 4.4 16.8 3.8 22.4 6.0 C25.2 7.2 26.8 9.2 26.2 10.8 C25.2 11.4 24.0 10.4 23.2 11.2 C22.6 12.2 22.4 13.8 21.2 14.4 C20.0 15.0 19.0 14.2 18.2 15.0 C17.4 16.0 17.2 17.8 16.0 18.0 C14.8 18.2 14.4 16.4 13.6 15.6 C12.8 15.0 11.8 16.8 10.8 17.0 C9.8 17.2 9.2 15.6 8.4 14.4 C7.4 13.0 5.4 12.6 5.0 11.0 C4.8 9.8 5.6 8.8 6.6 7.8 Z',
        // Japan
        'M23.8 11.8 C24.6 11.6 25.2 12.8 24.6 14.2 C23.8 14.8 23.2 13.4 23.8 11.8 Z',
        // Maritime Southeast Asia Islands
        'M15.4 19.2 C16.8 19.0 18.2 19.6 18.4 20.4 C17.2 20.8 15.6 20.2 15.4 19.2 Z',
        'M19.8 19.4 C21.0 19.2 22.0 19.8 21.6 20.6 C20.6 20.8 19.6 20.2 19.8 19.4 Z',
        // Australia
        'M18.6 22.2 C20.2 21.0 22.6 20.6 24.2 21.8 C25.6 23.0 25.6 25.4 23.8 26.6 C22.4 27.4 21.2 26.2 19.8 26.0 C18.4 25.8 17.4 24.6 17.8 23.4 C18.0 22.8 18.2 22.5 18.6 22.2 Z',
        // New Zealand
        'M26.2 25.2 C26.8 25.0 27.2 26.0 26.4 27.0 C25.8 27.0 25.8 25.8 26.2 25.2 Z',
      ];

      if (isOutline) {
        return `${badge}<defs><clipPath id="wimoji-globe-as-clip"><circle cx="16" cy="16" r="12.5" /></clipPath></defs>
        <g stroke="${c.stroke}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <g clip-path="url(#wimoji-globe-as-clip)" stroke-width="${Math.max(1, sw * 0.65)}">
            ${landPaths.map((d) => `<path d="${d}" />`).join('\n            ')}
          </g>
          <circle cx="16" cy="16" r="12.5" stroke-width="${sw}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<defs><clipPath id="wimoji-globe-as-sil-clip"><circle cx="16" cy="16" r="12.5" /></clipPath></defs>
        <g>
          <circle cx="16" cy="16" r="12.5" fill="${c.primary}" />
          <g clip-path="url(#wimoji-globe-as-sil-clip)" fill="#FFFFFF">
            ${landPaths.map((d) => `<path d="${d}" />`).join('\n            ')}
          </g>
        </g>`;
      }

      const landStroke = isDuotone ? c.stroke : '#047857';

      return `${badge}<defs><clipPath id="wimoji-globe-as-color-clip"><circle cx="16" cy="16" r="12.5" /></clipPath></defs>
      <g>
        <circle cx="16" cy="16" r="12.5" fill="${c.secondary}"${isDuotone ? ` fill-opacity="${c.duotoneOpacity}"` : ''} />
        <g clip-path="url(#wimoji-globe-as-color-clip)">
          ${landPaths
            .map(
              (d) =>
                `<path d="${d}" fill="${c.primary}" stroke="${landStroke}" stroke-width="0.6" stroke-linejoin="round" />`
            )
            .join('\n          ')}
          <ellipse cx="11.5" cy="9.5" rx="6.5" ry="4.5" transform="rotate(-35 11.5 9.5)" fill="#FFFFFF" opacity="0.16" />
        </g>
        <circle cx="16" cy="16" r="12.5" fill="none" stroke="${c.stroke}" stroke-width="1.1" />
      </g>`;
    },
  },
  {
    id: 'globe-with-meridians',
    char: '🌐',
    name: 'Globe with Meridians',
    unicodeHex: 'U+1F310',
    category: 'weather',
    tags: ['globe', 'meridians', 'web', 'internet', 'network', 'world', 'global'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth + 0.3}" stroke-linecap="round" fill="none">
        <circle cx="16" cy="16" r="12" />
        <path d="M4 16h24" />
        <path d="M6 10h20M6 22h20" />
        <ellipse cx="16" cy="16" rx="6" ry="12" />
      </g>`;
    },
  },
];
