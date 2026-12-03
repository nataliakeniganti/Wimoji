import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const weatherSceneryIcons: WimojiIconDef[] = [
  {
    id: 'cyclone',
    char: '🌀',
    name: 'Cyclone',
    unicodeHex: 'U+1F300',
    category: 'weather',
    tags: ['cyclone', 'hurricane', 'twister', 'tornado', 'swirl', 'spiral', 'storm', 'wind', '🌀'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#0284C7',
        fillSecondary: '#38BDF8',
        fillAccent: '#E0F2FE',
        stroke: '#0369A1',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.8, sw * 0.65);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const centerlinePath =
        'M16.13 14.30 C16.69 14.13, 17.43 14.22, 18.05 14.65 C18.67 15.09, 19.16 15.88, 19.22 16.81 C19.29 17.74, 18.93 18.79, 18.14 19.55 C17.35 20.32, 16.14 20.79, 14.87 20.68 C13.61 20.57, 12.30 19.88, 11.44 18.71 C10.59 17.55, 10.21 15.92, 10.55 14.34 C10.90 12.76, 11.98 11.25, 13.54 10.37 C15.11 9.49, 17.14 9.28, 19.00 9.92 C20.86 10.56, 22.51 12.07, 23.34 14.04 C24.17 16.02, 24.15 18.44, 23.15 20.53 C22.16 22.62, 20.20 24.35, 17.81 25.06 C15.43 25.77, 12.65 25.44, 10.37 24.05 C8.10 22.65, 6.38 20.21, 5.86 17.42 C5.34 14.63, 6.04 11.53, 7.87 9.13 C9.70 6.74, 12.64 5.09, 15.82 4.83 C19.00 4.57, 22.37 5.71, 24.82 8.02';

      const ribbonPath =
        'M16.04 14.04 C16.65 13.71, 17.58 13.65, 18.44 14.11 C19.29 14.56, 20.04 15.53, 20.22 16.74 C20.39 17.95, 19.98 19.37, 18.98 20.41 C17.97 21.46, 16.39 22.08, 14.77 21.94 C13.14 21.80, 11.49 20.91, 10.43 19.46 C9.36 18.00, 8.90 16.00, 9.32 14.07 C9.75 12.14, 11.05 10.32, 12.93 9.27 C14.80 8.22, 17.22 7.97, 19.41 8.73 C21.61 9.49, 23.60 11.23, 24.50 13.56 C25.39 15.89, 25.27 18.65, 24.09 20.97 C22.91 23.30, 20.67 25.14, 18.05 25.85 C15.42 26.55, 12.44 26.11, 10.05 24.58 C7.66 23.04, 5.91 20.42, 5.43 17.50 C4.95 14.58, 5.74 11.39, 7.66 8.97 C9.58 6.55, 12.60 4.94, 15.81 4.72 C19.02 4.51, 22.37 5.71, 24.82 8.02 C22.36 5.72, 18.97 4.64, 15.83 4.94 C12.68 5.25, 9.82 6.92, 8.08 9.29 C6.33 11.66, 5.72 14.68, 6.28 17.34 C6.84 20.00, 8.54 22.27, 10.70 23.52 C12.86 24.76, 15.43 24.98, 17.58 24.27 C19.73 23.56, 21.42 21.95, 22.22 20.09 C23.03 18.23, 22.95 16.15, 22.19 14.52 C21.43 12.90, 20.12 11.64, 18.59 11.11 C17.06 10.58, 15.41 10.77, 14.16 11.47 C12.90 12.17, 12.06 13.37, 11.79 14.61 C11.52 15.84, 11.81 17.09, 12.46 17.97 C13.10 18.85, 14.07 19.35, 14.98 19.43 C15.89 19.51, 16.73 19.19, 17.30 18.69 C17.87 18.20, 18.18 17.53, 18.23 16.88 C18.28 16.24, 18.05 15.63, 17.67 15.20 C17.28 14.78, 16.73 14.55, 16.21 14.57 Q15.80 14.40 16.04 14.04 Z';

      const highlightPath =
        'M13.54 10.37 C15.11 9.49, 17.14 9.28, 19.00 9.92 C20.86 10.56, 22.51 12.07, 23.34 14.04 C24.17 16.02, 24.15 18.44, 23.15 20.53 C22.16 22.62, 20.20 24.35, 17.81 25.06 C15.43 25.77, 12.65 25.44, 10.37 24.05 C8.10 22.65, 6.38 20.21, 5.86 17.42 C5.34 14.63, 6.04 11.53, 7.87 9.13';

      const outerWispPath =
        'M28.18 15.53 C28.26 16.87, 28.12 18.23, 27.77 19.52 C27.41 20.81, 26.84 22.05, 26.09 23.16 C25.34 24.27, 24.40 25.25, 23.33 26.06 C22.25 26.86, 21.05 27.49, 19.77 27.90';

      if (isOutline) {
        return `${badge}<g transform="translate(-0.4 0)" stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${centerlinePath}" />
          <path d="${outerWispPath}" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g transform="translate(-0.4 0)" stroke-linecap="round" stroke-linejoin="round">
          <path d="${ribbonPath}" fill="${c.primary}" />
          <path d="${outerWispPath}" fill="none" stroke="${c.primary}" stroke-width="1.35" />
        </g>`;
      }

      const deepStroke = isDuotone ? c.stroke : '#0369A1';

      return `${badge}<g transform="translate(-0.4 0)" stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <radialGradient id="wimoji-cyclone-aura" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stop-color="${isDuotone ? c.secondary : '#E0F2FE'}" stop-opacity="0" />
            <stop offset="22%" stop-color="${isDuotone ? c.secondary : '#BAE6FD'}" stop-opacity="0.32" />
            <stop offset="75%" stop-color="${isDuotone ? c.primary : '#7DD3FC'}" stop-opacity="0.16" />
            <stop offset="100%" stop-color="${isDuotone ? c.primary : '#38BDF8'}" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="wimoji-cyclone-grad" x1="0.15" y1="0.1" x2="0.85" y2="0.9">
            <stop offset="0%" stop-color="${isDuotone ? c.secondary : '#38BDF8'}" />
            <stop offset="55%" stop-color="${isDuotone ? c.primary : '#0EA5E9'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.primary : '#0284C7'}" />
          </linearGradient>
        </defs>

        <!-- Soft Swirling Vortex Aura (Keeps Center Eye Open) -->
        <circle cx="16.0" cy="16.3" r="12.0" fill="url(#wimoji-cyclone-aura)" />

        <!-- Outer Wind Gust Wisp -->
        <path d="${outerWispPath}" fill="none" stroke="${isDuotone ? c.secondary : '#38BDF8'}" stroke-width="1.4" opacity="0.85" />

        <!-- Main Tapered Cyclone Spiral Ribbon -->
        <path d="${ribbonPath}" fill="url(#wimoji-cyclone-grad)" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${deepStroke}" stroke-width="0.7" />

        <!-- Inner Crisp Wind-Crest Highlight -->
        <path d="${highlightPath}" fill="none" stroke="${c.accent}" stroke-width="0.75" opacity="0.75" />
      </g>`;
    },
  },
  {
    id: 'foggy',
    char: '🌁',
    name: 'Foggy',
    unicodeHex: 'U+1F301',
    category: 'weather',
    tags: ['foggy', 'bridge', 'fog', 'mist', 'haze', 'golden gate', 'weather', '🌁'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#CBD5E1',
        fillSecondary: '#DC2626',
        fillAccent: '#E2E8F0',
        stroke: '#475569',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const fogBankFront = 'M3.5 21.8 Q7.2 19.6 11.2 21.2 Q15.4 18.8 19.8 20.6 Q24.2 18.8 28.5 21.0 V28.5 H3.5 Z';

      if (isOutline) {
        const fine = Math.max(0.75, sw * 0.62);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <clipPath id="wimoji-foggy-outline-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <mask id="wimoji-foggy-outline-mask" maskUnits="userSpaceOnUse" x="4" y="4" width="24" height="24">
            <rect x="4" y="4" width="24" height="24" fill="#FFFFFF" />
            <path d="${fogBankFront}" fill="#000000" />
          </mask>
          <g clip-path="url(#wimoji-foggy-outline-clip)">
            <!-- Bridge Masked Behind Lower Fog Bank -->
            <g mask="url(#wimoji-foggy-outline-mask)">
              <!-- Left & Right Towers -->
              <path d="M9.6 22.0 V8.4 M11.0 22.0 V8.4 M9.6 11.0 H11.0 M9.6 14.4 H11.0" />
              <path d="M21.2 22.0 V9.8 M22.4 22.0 V9.8 M21.2 12.2 H22.4 M21.2 15.2 H22.4" />
              <!-- Suspension Cables & Deck -->
              <path d="M4.0 13.8 Q7.6 13.4 10.3 8.4 Q16.0 16.2 21.8 9.8 Q24.6 13.8 28.0 14.6" stroke-width="${fine}" />
              <path d="M4.0 17.8 H28.0" stroke-width="${fine}" />
            </g>
            <!-- Rolling Fog Layers -->
            <path d="M4.0 21.6 Q7.4 19.6 11.2 21.2 Q15.4 18.8 19.8 20.6 Q24.2 18.8 28.0 21.0" />
            <path d="M6.2 24.4 H17.0 M20.2 24.4 H26.2 M5.4 26.4 H12.4 M15.6 26.4 H25.4" stroke-width="${fine}" />
          </g>
          <rect x="4" y="4" width="24" height="24" rx="4" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <clipPath id="wimoji-foggy-sil-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />
          <g clip-path="url(#wimoji-foggy-sil-clip)">
            <g stroke="#FFFFFF" fill="none">
              <path d="M9.7 21.0 V8.4 M10.9 21.0 V8.4 M9.7 11.2 H10.9 M9.7 14.4 H10.9" stroke-width="1.2" />
              <path d="M21.2 21.0 V9.8 M22.3 21.0 V9.8 M21.2 12.2 H22.3 M21.2 15.2 H22.3" stroke-width="1.15" />
              <path d="M4.0 13.8 Q7.6 13.4 10.3 8.4 Q16.0 16.2 21.8 9.8 Q24.6 13.8 28.0 14.6" stroke-width="0.9" />
              <path d="M4.0 17.8 H28.0" stroke-width="1.0" />
            </g>
            <path d="${fogBankFront}" fill="#FFFFFF" opacity="0.88" />
            <path d="M6.2 24.4 H17.2 M20.0 24.4 H26.2" stroke="${c.primary}" stroke-width="1.1" />
          </g>
        </g>`;
      }

      const towerCol = isDuotone ? c.secondary : '#DC2626';
      const towerShade = isDuotone ? c.stroke : '#991B1B';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-foggy-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <linearGradient id="wimoji-foggy-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${isDuotone ? c.stroke : '#94A3B8'}" />
            <stop offset="55%" stop-color="${isDuotone ? c.primary : '#CBD5E1'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.accent : '#F1F5F9'}" />
          </linearGradient>
          <linearGradient id="wimoji-foggy-mist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92" />
            <stop offset="55%" stop-color="${isDuotone ? c.accent : '#E2E8F0'}" stop-opacity="0.96" />
            <stop offset="100%" stop-color="${isDuotone ? c.primary : '#CBD5E1'}" />
          </linearGradient>
        </defs>

        <g clip-path="url(#wimoji-foggy-clip)">
          <!-- Hazy Overcast Sky -->
          <rect x="4" y="4" width="24" height="24" fill="url(#wimoji-foggy-sky)" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />

          <!-- Pale Diffused Sun Behind Mist -->
          <circle cx="17.8" cy="9.2" r="3.4" fill="#FFFFFF" opacity="0.26" />
          <circle cx="17.8" cy="9.2" r="1.8" fill="#F8FAFC" opacity="0.45" />

          <!-- Distant Soft Fog Bank Behind Bridge -->
          <path d="M3.5 19.0 Q8.5 16.5 14.0 18.0 Q20.5 15.8 28.5 18.2 V28.5 H3.5 Z" fill="#F1F5F9" opacity="0.48" />

          <!-- Bridge Suspender Verticals -->
          <g stroke="${towerCol}" stroke-width="0.55" opacity="0.55">
            <line x1="6.4" y1="13.2" x2="6.4" y2="17.8" />
            <line x1="8.4" y1="11.4" x2="8.4" y2="17.8" />
            <line x1="13.2" y1="11.8" x2="13.2" y2="17.8" />
            <line x1="16.0" y1="13.4" x2="16.0" y2="17.8" />
            <line x1="18.8" y1="12.2" x2="18.8" y2="17.8" />
            <line x1="24.8" y1="12.6" x2="24.8" y2="17.8" />
          </g>

          <!-- Main Catenary Suspension Cables & Bridge Deck -->
          <path d="M3.5 14.0 Q7.6 13.4 10.3 8.4 Q16.0 16.2 21.8 9.8 Q24.8 13.8 28.5 14.8" stroke="${towerShade}" stroke-width="0.95" fill="none" opacity="0.8" />
          <rect x="3.5" y="17.6" width="25.0" height="1.2" fill="${towerShade}" opacity="0.72" />

          <!-- Left Golden Gate Tower -->
          <path d="M9.3 21.5 V8.4 H10.0 V10.8 H10.6 V8.4 H11.3 V21.5 Z" fill="${towerCol}" />
          <rect x="9.5" y="11.0" width="1.6" height="0.9" fill="${towerShade}" />
          <rect x="9.4" y="14.4" width="1.8" height="1.0" fill="${towerShade}" />

          <!-- Right Golden Gate Tower (Receding Slightly into Mist) -->
          <path d="M20.9 21.5 V9.8 H21.5 V12.0 H22.1 V9.8 H22.7 V21.5 Z" fill="${towerCol}" opacity="0.82" />
          <rect x="21.0" y="12.2" width="1.5" height="0.85" fill="${towerShade}" opacity="0.8" />
          <rect x="21.0" y="15.2" width="1.6" height="0.9" fill="${towerShade}" opacity="0.8" />

          <!-- Midground Drifting Mist Ribbon -->
          <path d="M3.5 19.6 Q8.0 17.8 13.4 19.2 Q19.2 17.4 24.4 19.2 Q26.8 18.6 28.5 19.6 V28.5 H3.5 Z" fill="#FFFFFF" opacity="0.62" />

          <!-- Thick Rolling Foreground Fog Bank -->
          <path d="${fogBankFront}" fill="url(#wimoji-foggy-mist)" />

          <!-- Soft Horizontal Drift Streaks in Foreground Mist -->
          <path d="M5.6 23.8 H15.8 M19.2 23.6 H26.2 M7.2 26.0 H19.6 M22.0 26.2 H25.6" stroke="#FFFFFF" stroke-width="1.2" opacity="0.75" />
          <path d="M5.0 25.0 H12.4 M15.2 25.2 H23.6" stroke="${isDuotone ? c.stroke : '#94A3B8'}" stroke-width="0.8" opacity="0.32" />
        </g>
      </g>`;
    },
  },
  {
    id: 'closed-umbrella',
    char: '🌂',
    name: 'Closed Umbrella',
    unicodeHex: 'U+1F302',
    category: 'weather',
    tags: ['umbrella', 'closed', 'rain', 'weather', 'fold', 'purple'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#8B5CF6', fillSecondary: '#C4B5FD', stroke: '#6D28D9' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M6 26l16-16 2 2-16 16z" />
          <path d="M22 10l4-4" />
          <path d="M6 26c-2 2-4 2-5 0s0-4 2-5" />
        </g>`;
      }
      return `${badge}<g>
        <path d="M22 10l4-4" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" />
        <path d="M6 26L21 11l2 2L8 28z" fill="${c.primary}" />
        <path d="M6 26c-2 2-4 1.5-4-.5s1.5-2.5 3-3.5" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" fill="none" />
      </g>`;
    },
  },
  {
    id: 'night-with-stars',
    char: '🌃',
    name: 'Night with Stars',
    unicodeHex: 'U+1F303',
    category: 'weather',
    tags: ['night', 'stars', 'moon', 'city', 'skyline', 'evening', 'dark', 'urban', '🌃'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#0F172A',
        fillSecondary: '#FACC15',
        fillAccent: '#1E3A8A',
        stroke: '#0F172A',
      });
      const badge = getBadgeMarkup(opts);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const backSkyline = 'M4 28 V18.5 H8.0 V14.0 H12.2 V17.5 H15.2 V12.5 H19.5 V16.5 H23.2 V13.5 H28 V28 Z';
      const frontSkyline = 'M4 28 V20.5 H6.8 V15.5 H10.8 V19.5 H13.6 V11.8 L15.8 10.2 L18.0 11.8 V18.5 H20.8 V15.0 H25.0 V19.5 H28 V28 Z';

      if (isOutline) {
        const sw = opts.strokeWidth;
        const fine = Math.max(0.75, sw * 0.58);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <clipPath id="wimoji-night-outline-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <mask id="wimoji-night-front-mask" maskUnits="userSpaceOnUse" x="4" y="4" width="24" height="24">
            <rect x="4" y="4" width="24" height="24" fill="#FFFFFF" />
            <path d="${frontSkyline}" fill="#000000" />
          </mask>
          <g clip-path="url(#wimoji-night-outline-clip)">
            <!-- Crescent Moon & Stars -->
            <path d="M8.8 6.4 A2.1 2.1 0 1 0 10.5 9.6 A1.6 1.6 0 1 1 8.8 6.4 Z" stroke-width="${fine}" />
            <path d="M18.2 6.6 V8.6 M17.2 7.6 H19.2" stroke-width="${fine}" />
            <circle cx="23.5" cy="9.0" r="0.6" fill="${c.stroke}" stroke="none" />
            <circle cx="13.5" cy="8.2" r="0.55" fill="${c.stroke}" stroke="none" />
            <!-- Back Towers -->
            <g mask="url(#wimoji-night-front-mask)">
              <path d="M4 18.5 H8.0 V14.0 H12.2 V17.5 H15.2 V12.5 H19.5 V16.5 H23.2 V13.5 H28" stroke-width="${fine}" />
            </g>
            <!-- Foreground Skyline & Spire -->
            <line x1="15.8" y1="8.0" x2="15.8" y2="10.2" stroke-width="${fine}" />
            <path d="M4 20.5 H6.8 V15.5 H10.8 V19.5 H13.6 V11.8 L15.8 10.2 L18.0 11.8 V18.5 H20.8 V15.0 H25.0 V19.5 H28" />
            <!-- Lit Windows -->
            <path d="M8.0 17.6 H9.6 M8.0 20.0 H9.6 M15.0 13.8 H16.6 M15.0 16.2 H16.6 M15.0 18.6 H16.6 M22.1 17.0 H23.7 M22.1 19.4 H23.7" stroke-width="${fine}" />
          </g>
          <rect x="4" y="4" width="24" height="24" rx="4" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <clipPath id="wimoji-night-sil-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />
          <g clip-path="url(#wimoji-night-sil-clip)">
            <!-- Crescent Moon & Star Sparkles -->
            <circle cx="8.6" cy="8.0" r="1.9" fill="#FFFFFF" />
            <circle cx="9.5" cy="7.4" r="1.55" fill="${c.primary}" />
            <path d="M18.2 6.4 L18.6 7.4 L19.6 7.8 L18.6 8.2 L18.2 9.2 L17.8 8.2 L16.8 7.8 L17.8 7.4 Z" fill="#FFFFFF" />
            <circle cx="23.5" cy="9.2" r="0.7" fill="#FFFFFF" />
            <circle cx="13.5" cy="8.4" r="0.6" fill="#FFFFFF" />
            <!-- Skyline Cutout -->
            <line x1="15.8" y1="7.8" x2="15.8" y2="10.4" stroke="#FFFFFF" stroke-width="1.0" />
            <path d="${frontSkyline}" fill="#FFFFFF" />
            <path d="M8.0 17.4 H9.6 V18.8 H8.0 Z M8.0 20.0 H9.6 V21.4 H8.0 Z M15.0 13.6 H16.6 V15.0 H15.0 Z M15.0 16.2 H16.6 V17.6 H15.0 Z M15.0 18.8 H16.6 V20.2 H15.0 Z M22.1 16.8 H23.7 V18.2 H22.1 Z M22.1 19.4 H23.7 V20.8 H22.1 Z M4.8 22.0 H6.0 V23.4 H4.8 Z M26.0 21.4 H27.2 V22.8 H26.0 Z" fill="${c.primary}" />
          </g>
        </g>`;
      }

      const skyTop = isDuotone ? c.primary : '#020617';
      const skyBottom = isDuotone ? c.accent : '#1E3A8A';
      const backCity = isDuotone ? c.accent : '#1E293B';
      const frontCity = isDuotone ? c.stroke : '#0F172A';
      const starColor = c.secondary;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-night-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <linearGradient id="wimoji-night-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${skyTop}" />
            <stop offset="65%" stop-color="${isDuotone ? c.primary : '#0F172A'}" />
            <stop offset="100%" stop-color="${skyBottom}" />
          </linearGradient>
        </defs>

        <g clip-path="url(#wimoji-night-clip)">
          <!-- Midnight Sky Gradient -->
          <rect x="4" y="4" width="24" height="24" fill="url(#wimoji-night-sky)" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />

          <!-- Glowing Crescent Moon & Starry Sky -->
          <circle cx="8.6" cy="8.0" r="1.9" fill="${starColor}" />
          <circle cx="9.5" cy="7.4" r="1.55" fill="${skyTop}" />
          <path d="M18.2 6.3 L18.6 7.3 L19.6 7.7 L18.6 8.1 L18.2 9.1 L17.8 8.1 L16.8 7.7 L17.8 7.3 Z" fill="${starColor}" />
          <circle cx="23.8" cy="9.2" r="0.7" fill="#FEF08A" />
          <circle cx="13.4" cy="8.2" r="0.6" fill="#FEF08A" opacity="0.85" />
          <circle cx="25.6" cy="6.6" r="0.45" fill="#FFFFFF" opacity="0.75" />
          <circle cx="6.2" cy="12.2" r="0.45" fill="#FFFFFF" opacity="0.7" />
          <circle cx="21.0" cy="11.4" r="0.5" fill="#FEF08A" opacity="0.8" />

          <!-- Back-Layer Silhouette Towers -->
          <path d="${backSkyline}" fill="${backCity}" fill-opacity="${isDuotone ? '0.6' : '0.95'}" />

          <!-- Antenna Spire & Warning Beacon -->
          <line x1="15.8" y1="7.8" x2="15.8" y2="10.4" stroke="#94A3B8" stroke-width="0.95" />
          <circle cx="15.8" cy="7.6" r="0.55" fill="${isDuotone ? c.secondary : '#EF4444'}" />

          <!-- Foreground Dark Skyscrapers -->
          <path d="${frontSkyline}" fill="${frontCity}" />

          <!-- Warm Lit Windows -->
          <path d="M8.0 17.4 H9.6 V18.7 H8.0 Z M8.0 19.9 H9.6 V21.2 H8.0 Z M8.0 22.4 H9.6 V23.7 H8.0 Z M15.0 13.5 H16.6 V14.8 H15.0 Z M15.0 16.0 H16.6 V17.3 H15.0 Z M15.0 18.5 H16.6 V19.8 H15.0 Z M15.0 21.0 H16.6 V22.3 H15.0 Z M22.1 16.8 H23.7 V18.1 H22.1 Z M22.1 19.4 H23.7 V20.7 H22.1 Z M22.1 22.0 H23.7 V23.3 H22.1 Z M4.8 22.0 H6.0 V23.3 H4.8 Z M11.6 21.6 H12.6 V22.9 H11.6 Z M26.0 21.4 H27.2 V22.7 H26.0 Z" fill="${starColor}" />
        </g>
      </g>`;
    },
  },
  {
    id: 'sunrise-over-mountains',
    char: '🌄',
    name: 'Sunrise Over Mountains',
    unicodeHex: 'U+1F304',
    category: 'weather',
    tags: ['sunrise', 'mountains', 'morning', 'sun', 'dawn', 'nature', 'landscape', '🌄'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#FACC15',
        fillSecondary: '#475569',
        fillAccent: '#F97316',
        stroke: '#1E293B',
      });
      const badge = getBadgeMarkup(opts);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const mountainsPath = 'M3.5 22.5 L9.5 13.0 L16.0 18.5 L22.8 13.6 L28.5 22.2 V28.5 H3.5 Z';

      if (isOutline) {
        const sw = opts.strokeWidth;
        const fine = Math.max(0.75, sw * 0.6);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <clipPath id="wimoji-sunrise-mtns-outline-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <mask id="wimoji-sunrise-mtns-sun-mask" maskUnits="userSpaceOnUse" x="4" y="4" width="24" height="24">
            <rect x="4" y="4" width="24" height="24" fill="#FFFFFF" />
            <path d="${mountainsPath}" fill="#000000" />
          </mask>
          <g clip-path="url(#wimoji-sunrise-mtns-outline-clip)">
            <!-- Sun rising behind mountain valley -->
            <g mask="url(#wimoji-sunrise-mtns-sun-mask)">
              <circle cx="16.0" cy="16.2" r="4.2" />
            </g>
            <!-- Sun rays -->
            <path d="M16.0 9.0 V10.4 M11.5 10.9 L12.5 11.9 M20.5 10.9 L19.5 11.9" stroke-width="${fine}" />
            <!-- Mountain Peaks & Facet Ridges -->
            <path d="M4.0 21.7 L9.5 13.0 L16.0 18.5 L22.8 13.6 L28.0 21.4" />
            <path d="M9.5 13.0 L11.2 19.6 L8.6 27.6 M22.8 13.6 L21.0 20.2 L23.5 27.6 M16.0 18.5 L16.0 27.6" stroke-width="${fine}" />
          </g>
          <rect x="4" y="4" width="24" height="24" rx="4" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <clipPath id="wimoji-sunrise-mtns-sil-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />
          <g clip-path="url(#wimoji-sunrise-mtns-sil-clip)">
            <circle cx="16.0" cy="16.2" r="4.3" fill="#FFFFFF" />
            <path d="M16.0 9.0 V10.4 M11.5 10.9 L12.5 11.9 M20.5 10.9 L19.5 11.9" stroke="#FFFFFF" stroke-width="1.1" />
            <path d="${mountainsPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="1.15" />
          </g>
        </g>`;
      }

      const mtnShadow = isDuotone ? c.stroke : '#334155';
      const mtnMid = isDuotone ? c.secondary : '#475569';
      const mtnLit = isDuotone ? c.accent : '#64748B';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-sunrise-mtns-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <linearGradient id="wimoji-sunrise-mtns-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${isDuotone ? c.accent : '#FB7185'}" />
            <stop offset="52%" stop-color="${isDuotone ? c.primary : '#F97316'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.primary : '#FDE047'}" />
          </linearGradient>
        </defs>

        <g clip-path="url(#wimoji-sunrise-mtns-clip)">
          <!-- Sunrise Sky Background -->
          <rect x="4" y="4" width="24" height="24" fill="url(#wimoji-sunrise-mtns-sky)" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />

          <!-- Soft Dawn Cloud Bands -->
          <path d="M6.0 8.5 H11.5 M20.5 7.8 H25.8" stroke="#FFFBEB" stroke-width="1.0" opacity="0.32" />

          <!-- Sun Halo & Rising Sun in Mountain Saddle -->
          <circle cx="16.0" cy="16.2" r="6.9" fill="#FEF08A" opacity="${isDuotone ? '0.25' : '0.35'}" />
          <circle cx="16.0" cy="16.2" r="4.4" fill="${c.primary}" />

          <!-- Mountain Range (No Hills) -->
          <path d="${mountainsPath}" fill="${mtnShadow}" fill-opacity="${isDuotone ? '0.7' : '1'}" />
          <!-- Left Peak Sunlit Slope & Mid-tone Facet -->
          <path d="M9.5 13.0 L16.0 18.5 L16.0 28.5 L8.6 28.5 L11.2 19.6 Z" fill="${mtnMid}" fill-opacity="${isDuotone ? '0.55' : '1'}" />
          <path d="M9.5 13.0 L15.2 17.8 L11.2 19.6 Z" fill="${mtnLit}" opacity="${isDuotone ? '0.45' : '0.9'}" />
          <!-- Right Peak Sunlit Slope & Mid-tone Facet -->
          <path d="M22.8 13.6 L16.0 18.5 L16.0 28.5 L23.5 28.5 L21.0 20.2 Z" fill="${mtnMid}" fill-opacity="${isDuotone ? '0.55' : '1'}" />
          <path d="M22.8 13.6 L17.0 17.8 L21.0 20.2 Z" fill="${mtnLit}" opacity="${isDuotone ? '0.45' : '0.9'}" />
          <!-- Warm Dawn Rim Highlight on Mountain Saddle -->
          <path d="M9.5 13.0 L16.0 18.5 L22.8 13.6" fill="none" stroke="#FDBA74" stroke-width="0.7" opacity="0.65" />
        </g>
      </g>`;
    },
  },
  {
    id: 'sunrise',
    char: '🌅',
    name: 'Sunrise',
    unicodeHex: 'U+1F305',
    category: 'weather',
    tags: ['sunrise', 'morning', 'dawn', 'sun', 'horizon', 'sea', 'ocean', 'waves', '🌅'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#FACC15',
        fillSecondary: '#1D4ED8',
        fillAccent: '#F97316',
        stroke: '#1E293B',
      });
      const badge = getBadgeMarkup(opts);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      if (isOutline) {
        const sw = opts.strokeWidth;
        const fine = Math.max(0.75, sw * 0.6);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <clipPath id="wimoji-sunrise-outline-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <g clip-path="url(#wimoji-sunrise-outline-clip)">
            <!-- Rising Sun above Sea Horizon -->
            <path d="M10.8 18.5 A5.2 5.2 0 0 1 21.2 18.5" />
            <!-- Sun Rays -->
            <path d="M16.0 8.5 V10.6 M9.6 11.2 L11.1 12.7 M22.4 11.2 L20.9 12.7 M6.8 15.8 L8.7 16.4 M25.2 15.8 L23.3 16.4" stroke-width="${fine}" />
            <!-- Sea Horizon & Shimmering Waves -->
            <line x1="4" y1="18.5" x2="28" y2="18.5" />
            <path d="M9.5 21.4 H22.5 M11.5 23.8 H20.5 M13.5 26.2 H18.5" stroke-width="${fine}" />
          </g>
          <rect x="4" y="4" width="24" height="24" rx="4" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <clipPath id="wimoji-sunrise-sil-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />
          <g clip-path="url(#wimoji-sunrise-sil-clip)">
            <path d="M10.6 18.5 A5.4 5.4 0 0 1 21.4 18.5 Z" fill="#FFFFFF" />
            <path d="M16.0 8.4 V10.6 M9.5 11.1 L11.1 12.7 M22.5 11.1 L20.9 12.7 M6.6 15.6 L8.6 16.2 M25.4 15.6 L23.4 16.2" stroke="#FFFFFF" stroke-width="1.2" />
            <line x1="4" y1="18.5" x2="28" y2="18.5" stroke="#FFFFFF" stroke-width="1.2" />
            <path d="M10.5 21.2 H21.5 M12.2 23.6 H19.8 M13.8 26.0 H18.2" stroke="#FFFFFF" stroke-width="1.15" />
          </g>
        </g>`;
      }

      const seaColor = isDuotone ? c.secondary : '#1D4ED8';
      const seaDeep = isDuotone ? c.stroke : '#1E3A8A';
      const reflectColor = isDuotone ? c.primary : '#FDE047';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-sunrise-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <linearGradient id="wimoji-sunrise-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${isDuotone ? c.accent : '#FB7185'}" />
            <stop offset="55%" stop-color="${isDuotone ? c.primary : '#F97316'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.primary : '#FDE047'}" />
          </linearGradient>
          <linearGradient id="wimoji-sunrise-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${seaColor}" />
            <stop offset="100%" stop-color="${seaDeep}" />
          </linearGradient>
        </defs>

        <g clip-path="url(#wimoji-sunrise-clip)">
          <!-- Dawn Sky -->
          <rect x="4" y="4" width="24" height="15" fill="url(#wimoji-sunrise-sky)" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
          <!-- Sun Halo & Radiating Rays -->
          <circle cx="16.0" cy="18.5" r="7.8" fill="#FEF08A" opacity="${isDuotone ? '0.25' : '0.35'}" />
          <path d="M16.0 8.2 V10.5 M9.4 10.9 L11.1 12.6 M22.6 10.9 L20.9 12.6 M6.5 15.5 L8.6 16.2 M25.5 15.5 L23.4 16.2" stroke="${c.primary}" stroke-width="1.35" opacity="0.9" />
          <!-- Rising Sun -->
          <circle cx="16.0" cy="18.5" r="5.2" fill="${c.primary}" />

          <!-- Ocean Horizon -->
          <rect x="4" y="18.5" width="24" height="9.5" fill="url(#wimoji-sunrise-sea)" fill-opacity="${isDuotone ? '0.82' : '1'}" />
          <line x1="4" y1="18.5" x2="28" y2="18.5" stroke="#FDE68A" stroke-width="0.7" opacity="0.7" />

          <!-- Sun Reflection Path & Water Ripples -->
          <path d="M10.4 20.3 H21.6" stroke="${reflectColor}" stroke-width="1.2" opacity="0.9" />
          <path d="M11.8 22.3 H20.2" stroke="${reflectColor}" stroke-width="1.1" opacity="0.75" />
          <path d="M13.0 24.3 H19.0" stroke="${reflectColor}" stroke-width="1.0" opacity="0.6" />
          <path d="M14.2 26.2 H17.8" stroke="${reflectColor}" stroke-width="0.9" opacity="0.45" />
          <path d="M5.6 21.4 H8.4 M23.6 21.4 H26.4 M6.4 25.0 H10.2 M21.8 25.0 H25.6" stroke="#93C5FD" stroke-width="0.7" opacity="0.5" />
        </g>
      </g>`;
    },
  },
  {
    id: 'cityscape-at-dusk',
    char: '🌆',
    name: 'Cityscape at Dusk',
    unicodeHex: 'U+1F306',
    category: 'weather',
    tags: ['cityscape', 'dusk', 'evening', 'skyline', 'twilight', 'buildings', 'urban', 'orange', 'city lights', '🌆'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#7C3AED',
        fillSecondary: '#0F172A',
        fillAccent: '#FDE047',
        stroke: '#1E293B',
      });
      const badge = getBadgeMarkup(opts);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const backSkyline = 'M4 28 V16.5 H8.2 V11.0 H12.4 V15.0 H15.5 V9.5 H19.8 V14.5 H23.5 V12.0 H28 V28 Z';
      const frontSkyline = 'M4 28 V19.5 H7.2 V13.5 L9.8 11.5 L12.4 13.5 V20.0 H14.4 V10.0 H18.8 V17.5 H20.6 V14.0 H24.8 V18.5 H28 V28 Z';

      if (isOutline) {
        const sw = opts.strokeWidth;
        const fine = Math.max(0.75, sw * 0.58);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <clipPath id="wimoji-dusk-outline-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <mask id="wimoji-dusk-front-mask" maskUnits="userSpaceOnUse" x="4" y="4" width="24" height="24">
            <rect x="4" y="4" width="24" height="24" fill="#FFFFFF" />
            <path d="${frontSkyline}" fill="#000000" />
          </mask>
          <g clip-path="url(#wimoji-dusk-outline-clip)">
            <!-- Back Towers -->
            <g mask="url(#wimoji-dusk-front-mask)">
              <path d="M4 16.5 H8.2 V11.0 H12.4 V15.0 H15.5 V9.5 H19.8 V14.5 H23.5 V12.0 H28" stroke-width="${fine}" />
            </g>
            <!-- Foreground Skyline & Spire -->
            <line x1="16.6" y1="6.8" x2="16.6" y2="10.0" stroke-width="${fine}" />
            <path d="M4 19.5 H7.2 V13.5 L9.8 11.5 L12.4 13.5 V20.0 H14.4 V10.0 H18.8 V17.5 H20.6 V14.0 H24.8 V18.5 H28" />
            <!-- Lit Windows -->
            <path d="M9.0 15.2 H10.6 M9.0 17.6 H10.6 M15.8 12.2 H17.4 M15.8 14.6 H17.4 M15.8 17.0 H17.4 M22.0 16.2 H23.4 M22.0 18.6 H23.4" stroke-width="${fine}" />
          </g>
          <rect x="4" y="4" width="24" height="24" rx="4" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <clipPath id="wimoji-dusk-sil-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />
          <g clip-path="url(#wimoji-dusk-sil-clip)">
            <line x1="16.6" y1="6.8" x2="16.6" y2="10.2" stroke="#FFFFFF" stroke-width="1.0" />
            <path d="${frontSkyline}" fill="#FFFFFF" />
            <path d="M8.8 14.6 H10.8 V16.0 H8.8 Z M8.8 17.2 H10.8 V18.6 H8.8 Z M15.6 11.8 H17.6 V13.2 H15.6 Z M15.6 14.4 H17.6 V15.8 H15.6 Z M15.6 17.0 H17.6 V18.4 H15.6 Z M21.8 15.8 H23.6 V17.2 H21.8 Z M21.8 18.4 H23.6 V19.8 H21.8 Z M5.2 21.2 H6.4 V22.6 H5.2 Z M25.6 20.6 H26.8 V22.0 H25.6 Z" fill="${c.primary}" />
          </g>
        </g>`;
      }

      const backCityFill = isDuotone ? c.secondary : '#312E81';
      const frontCityFill = c.secondary;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-dusk-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <linearGradient id="wimoji-dusk-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${isDuotone ? c.primary : '#312E81'}" />
            <stop offset="48%" stop-color="${isDuotone ? c.primary : '#C026D3'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.accent : '#F97316'}" />
          </linearGradient>
        </defs>

        <g clip-path="url(#wimoji-dusk-clip)">
          <!-- Twilight Purple-to-Orange Dusk Sky -->
          <rect x="4" y="4" width="24" height="24" fill="url(#wimoji-dusk-sky)" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />

          <!-- Subtle Evening Stars -->
          <circle cx="7.0" cy="7.2" r="0.55" fill="#FFFBEB" opacity="0.85" />
          <circle cx="22.8" cy="6.8" r="0.6" fill="#FFFBEB" opacity="0.8" />
          <circle cx="12.6" cy="8.4" r="0.45" fill="#FFFBEB" opacity="0.65" />

          <!-- Back-Layer Silhouette Towers -->
          <path d="${backSkyline}" fill="${backCityFill}" fill-opacity="${isDuotone ? '0.55' : '0.88'}" />
          <line x1="16.6" y1="6.8" x2="16.6" y2="10.2" stroke="${frontCityFill}" stroke-width="1.0" />
          <circle cx="16.6" cy="6.6" r="0.55" fill="#EF4444" />

          <!-- Foreground Dark Skyscrapers -->
          <path d="${frontSkyline}" fill="${frontCityFill}" />

          <!-- Crisp Lit Window Grids -->
          <path d="M8.8 14.5 H10.8 V15.8 H8.8 Z M8.8 17.0 H10.8 V18.3 H8.8 Z M8.8 19.5 H10.8 V20.8 H8.8 Z M15.6 11.6 H17.6 V12.9 H15.6 Z M15.6 14.1 H17.6 V15.4 H15.6 Z M15.6 16.6 H17.6 V17.9 H15.6 Z M15.6 19.1 H17.6 V20.4 H15.6 Z M21.8 15.8 H23.6 V17.1 H21.8 Z M21.8 18.4 H23.6 V19.7 H21.8 Z M21.8 21.0 H23.6 V22.3 H21.8 Z M5.2 21.2 H6.4 V22.5 H5.2 Z M16.0 22.8 H17.2 V24.2 H16.0 Z M25.6 20.5 H26.8 V21.8 H25.6 Z" fill="${c.accent}" />
        </g>
      </g>`;
    },
  },
  {
    id: 'sunset',
    char: '🌇',
    name: 'Sunset',
    unicodeHex: 'U+1F307',
    category: 'weather',
    tags: ['sunset', 'sun setting', 'dusk', 'evening', 'buildings', 'city skyline', 'skyline', 'orange', 'city', '🌇'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#F97316',
        fillSecondary: '#1E293B',
        fillAccent: '#FDE047',
        stroke: '#C2410C',
      });
      const badge = getBadgeMarkup(opts);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Tall flanking towers framing a central urban canyon where the low setting sun glows
      const backTowers = 'M4 28 V17.0 H9.5 V12.5 H13.0 V20.5 H19.0 V13.0 H23.0 V16.5 H28 V28 Z';
      const frontTowers = 'M4 28 V19.5 H6.8 V12.0 H10.8 V17.5 H13.6 V22.0 H18.4 V16.5 H21.2 V11.0 L23.4 9.5 L25.6 11.0 V19.0 H28 V28 Z';

      if (isOutline) {
        const sw = opts.strokeWidth;
        const fine = Math.max(0.75, sw * 0.58);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <clipPath id="wimoji-sunset-outline-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <mask id="wimoji-sunset-sun-mask" maskUnits="userSpaceOnUse" x="4" y="4" width="24" height="24">
            <rect x="4" y="4" width="24" height="24" fill="#FFFFFF" />
            <path d="${frontTowers}" fill="#000000" />
          </mask>
          <g clip-path="url(#wimoji-sunset-outline-clip)">
            <!-- Low Setting Sun behind City Valley -->
            <g mask="url(#wimoji-sunset-sun-mask)">
              <circle cx="16.0" cy="18.2" r="5.6" />
            </g>
            <!-- Foreground Skyline -->
            <path d="M4 19.5 H6.8 V12.0 H10.8 V17.5 H13.6 V22.0 H18.4 V16.5 H21.2 V11.0 L23.4 9.5 L25.6 11.0 V19.0 H28" />
            <!-- Windows -->
            <path d="M8.0 14.5 H9.6 M8.0 17.0 H9.6 M22.6 13.5 H24.2 M22.6 16.0 H24.2" stroke-width="${fine}" />
          </g>
          <rect x="4" y="4" width="24" height="24" rx="4" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <clipPath id="wimoji-sunset-sil-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />
          <g clip-path="url(#wimoji-sunset-sil-clip)">
            <circle cx="16.0" cy="18.2" r="5.8" fill="#FFFFFF" />
            <path d="${frontTowers}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="1.05" />
            <path d="M8.0 14.2 H9.6 V15.6 H8.0 Z M8.0 16.8 H9.6 V18.2 H8.0 Z M22.6 13.2 H24.2 V14.6 H22.6 Z M22.6 15.8 H24.2 V17.2 H22.6 Z" fill="#FFFFFF" />
          </g>
        </g>`;
      }

      const backFill = isDuotone ? c.secondary : '#7C2D12';
      const frontFill = c.secondary;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-sunset-clip">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <linearGradient id="wimoji-sunset-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${isDuotone ? c.primary : '#DC2626'}" />
            <stop offset="50%" stop-color="${isDuotone ? c.primary : '#F97316'}" />
            <stop offset="100%" stop-color="${isDuotone ? c.accent : '#FDE047'}" />
          </linearGradient>
        </defs>

        <g clip-path="url(#wimoji-sunset-clip)">
          <!-- Fiery Sunset Sky -->
          <rect x="4" y="4" width="24" height="24" fill="url(#wimoji-sunset-sky)" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />

          <!-- Sun Glow Halo & Low Setting Sun -->
          <circle cx="16.0" cy="18.2" r="8.2" fill="#FEF08A" opacity="${isDuotone ? '0.25' : '0.35'}" />
          <circle cx="16.0" cy="18.2" r="5.8" fill="${c.accent}" />

          <!-- Mid-ground Warm-Tinted Towers -->
          <path d="${backTowers}" fill="${backFill}" fill-opacity="${isDuotone ? '0.55' : '0.85'}" />

          <!-- Foreground Dark Skyline -->
          <path d="${frontTowers}" fill="${frontFill}" />

          <!-- Warm Sunset Reflections on Windows -->
          <path d="M8.0 14.0 H9.6 V15.3 H8.0 Z M8.0 16.5 H9.6 V17.8 H8.0 Z M8.0 19.0 H9.6 V20.3 H8.0 Z M22.6 13.0 H24.2 V14.3 H22.6 Z M22.6 15.5 H24.2 V16.8 H22.6 Z M22.6 18.0 H24.2 V19.3 H22.6 Z M19.2 18.6 H20.4 V19.9 H19.2 Z M5.0 21.4 H6.2 V22.7 H5.0 Z" fill="${c.accent}" opacity="0.92" />
        </g>
      </g>`;
    },
  },

];
