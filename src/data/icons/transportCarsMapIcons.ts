import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const transportCarsMapIcons: WimojiIconDef[] = [
  {
    id: 'police-car',
    char: '🚓',
    name: 'Police Car',
    unicodeHex: 'U+1F693',
    category: 'sports-travel',
    tags: ['police car', 'cop', 'patrol', 'emergency', 'siren', 'law', 'officer', 'automobile', 'car', '🚓'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#1E293B', fillSecondary: '#3B82F6', fillAccent: '#EF4444', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-police-clip-${opts.style}`;

      // Side-profile patrol sedan facing left
      const carBody = 'M3.0 16.8 C3.0 15.0 3.8 14.0 5.4 13.7 L8.6 13.0 L11.6 8.6 C12.2 7.8 13.1 7.4 14.2 7.4 H20.8 C22.0 7.4 23.0 7.9 23.8 8.8 L26.2 12.8 L28.0 13.4 C28.8 13.8 29.2 14.6 29.2 15.6 V20.6 C29.2 21.2 28.7 21.6 28.0 21.6 H26.0 A3.1 3.1 0 0 0 20.0 21.6 H11.6 A3.1 3.1 0 0 0 5.6 21.6 H3.8 C3.2 21.6 3.0 21.2 3.0 20.6 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Roof Siren Lightbar -->
          <rect x="14.2" y="5.4" width="5.0" height="2.0" rx="0.6" stroke-width="${fine}" />
          <!-- Patrol Sedan Shell -->
          <path d="${carBody}" />
          <!-- Front & Rear Side Windows -->
          <path d="M10.4 13.0 L12.7 9.1 H16.6 V13.0 Z" stroke-width="${fine}" />
          <path d="M18.0 9.1 H22.1 L24.4 13.0 H18.0 Z" stroke-width="${fine}" />
          <!-- White Door Panel Outline & Badge -->
          <path d="M11.0 13.8 H22.6 V20.0 H11.0 Z" stroke-width="${fine}" />
          <circle cx="16.8" cy="16.8" r="1.2" stroke-width="${fine}" />
          <!-- Wheels -->
          <circle cx="8.6" cy="21.8" r="2.9" />
          <circle cx="8.6" cy="21.8" r="1.1" stroke-width="${fine}" />
          <circle cx="23.0" cy="21.8" r="2.9" />
          <circle cx="23.0" cy="21.8" r="1.1" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <rect x="14.2" y="5.4" width="5.0" height="2.1" rx="0.6" fill="${c.primary}" />
          <path d="${carBody}" fill="${c.primary}" />
          <path d="M10.4 13.0 L12.7 9.1 H16.6 V13.0 Z" fill="#FFFFFF" />
          <path d="M18.0 9.1 H22.1 L24.4 13.0 H18.0 Z" fill="#FFFFFF" />
          <rect x="11.4" y="14.2" width="10.8" height="5.4" rx="0.7" fill="#FFFFFF" />
          <circle cx="16.8" cy="16.9" r="1.3" fill="${c.primary}" />
          <circle cx="8.6" cy="21.8" r="2.9" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <circle cx="8.6" cy="21.8" r="1.1" fill="#FFFFFF" />
          <circle cx="23.0" cy="21.8" r="2.9" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <circle cx="23.0" cy="21.8" r="1.1" fill="#FFFFFF" />
        </g>`;
      }

      const patrolDark = c.primary;
      const doorWhite = isDuotone ? c.secondary : '#F8FAFC';
      const sirenRed = isDuotone ? c.secondary : c.accent;
      const sirenBlue = isDuotone ? c.stroke : c.secondary;
      const glassFill = isDuotone ? c.stroke : '#38BDF8';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${carBody}" />
          </clipPath>
        </defs>

        <!-- Dual Red & Blue Roof Lightbar -->
        <rect x="14.2" y="5.4" width="2.6" height="2.1" rx="0.5" fill="${sirenRed}" />
        <rect x="16.8" y="5.4" width="2.6" height="2.1" rx="0.5" fill="${sirenBlue}" />

        <!-- Patrol Cruiser Body -->
        <path d="${carBody}" fill="${patrolDark}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Classic White Patrol Side Door Panel -->
          <rect x="11.2" y="13.6" width="11.2" height="7.2" fill="${doorWhite}" />
          <line x1="17.2" y1="13.6" x2="17.2" y2="20.6" stroke="#CBD5E1" stroke-width="0.7" />
          <!-- Police Shield Star Emblem on Door -->
          <polygon points="15.2,15.2 15.7,16.2 16.8,16.3 16.0,17.0 16.2,18.1 15.2,17.5 14.2,18.1 14.4,17.0 13.6,16.3 14.7,16.2" fill="#FBBF24" stroke="#B45309" stroke-width="0.35" />
          <!-- Front & Rear Lights -->
          <rect x="2.9" y="15.0" width="1.7" height="2.0" rx="0.5" fill="#FEF08A" />
          <rect x="27.8" y="15.0" width="1.4" height="2.0" rx="0.4" fill="#EF4444" />
        </g>
        <path d="${carBody}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Sky-Blue Tinted Side Windows -->
        <path d="M10.4 13.0 L12.7 9.1 H16.6 V13.0 Z" fill="${glassFill}" stroke="${c.stroke}" stroke-width="0.55" />
        <path d="M18.0 9.1 H22.1 L24.4 13.0 H18.0 Z" fill="${glassFill}" stroke="${c.stroke}" stroke-width="0.55" />

        <!-- Tires & Chrome Hubs -->
        <circle cx="8.6" cy="21.8" r="2.9" fill="#0F172A" stroke="#475569" stroke-width="0.7" />
        <circle cx="8.6" cy="21.8" r="1.25" fill="#CBD5E1" />
        <circle cx="23.0" cy="21.8" r="2.9" fill="#0F172A" stroke="#475569" stroke-width="0.7" />
        <circle cx="23.0" cy="21.8" r="1.25" fill="#CBD5E1" />
      </g>`;
    },
  },
  {
    id: 'oncoming-police-car',
    char: '🚔',
    name: 'Oncoming Police Car',
    unicodeHex: 'U+1F694',
    category: 'sports-travel',
    tags: ['oncoming police car', 'police', 'cop', 'front', 'patrol', 'siren', 'emergency', 'law', 'officer', '🚔'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#1E293B', fillSecondary: '#3B82F6', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M6 21V13l3-6h14l3 6v8H6z" />
          <rect x="9" y="9" width="14" height="6" rx="1" />
          <circle cx="9" cy="18" r="1.5" />
          <circle cx="23" cy="18" r="1.5" />
          <rect x="13" y="4" width="6" height="2" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Flashing Beacon on Roof -->
        <rect x="12" y="3.5" width="4" height="2" rx="0.5" fill="#EF4444" />
        <rect x="16" y="3.5" width="4" height="2" rx="0.5" fill="${c.secondary}" />
        <!-- Front Tires -->
        <rect x="6.5" y="19" width="3" height="5" rx="1" fill="#0F172A" />
        <rect x="22.5" y="19" width="3" height="5" rx="1" fill="#0F172A" />
        <!-- Oncoming Police Cruiser Front -->
        <path d="M5.5 21v-8l3-6h15l3 6v8H5.5z" fill="${c.primary}" stroke="#0F172A" stroke-width="1.2" />
        <!-- Windshield -->
        <path d="M8.5 8h15l2 5h-19l2-5z" fill="#38BDF8" stroke="#0284C7" stroke-width="0.8" />
        <!-- Headlights -->
        <circle cx="9" cy="17.5" r="1.8" fill="#FEF08A" stroke="#CA8A04" stroke-width="0.6" />
        <circle cx="23" cy="17.5" r="1.8" fill="#FEF08A" stroke="#CA8A04" stroke-width="0.6" />
        <!-- Front Grille & Bull Bar -->
        <rect x="12" y="16.5" width="8" height="3.5" rx="0.5" fill="#64748B" />
      </g>`;
    },
  },
  {
    id: 'taxi',
    char: '🚕',
    name: 'Taxi',
    unicodeHex: 'U+1F695',
    category: 'sports-travel',
    tags: ['taxi', 'cab', 'yellow cab', 'uber', 'ride', 'commute', 'car', 'transport', 'wheels', 'fare', '🚕'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FBBF24', fillSecondary: '#0F172A', fillAccent: '#38BDF8', stroke: '#B45309' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-taxi-clip-${opts.style}`;

      // Side-profile taxi cab facing left
      const carBody = 'M3.0 16.8 C3.0 15.0 3.8 14.0 5.4 13.7 L8.6 13.0 L11.6 8.6 C12.2 7.8 13.1 7.4 14.2 7.4 H20.8 C22.0 7.4 23.0 7.9 23.8 8.8 L26.2 12.8 L28.0 13.4 C28.8 13.8 29.2 14.6 29.2 15.6 V20.6 C29.2 21.2 28.7 21.6 28.0 21.6 H26.0 A3.1 3.1 0 0 0 20.0 21.6 H11.6 A3.1 3.1 0 0 0 5.6 21.6 H3.8 C3.2 21.6 3.0 21.2 3.0 20.6 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Roof TAXI Topper -->
          <rect x="14.2" y="5.4" width="5.0" height="2.0" rx="0.6" stroke-width="${fine}" />
          <!-- Sedan Shell -->
          <path d="${carBody}" />
          <!-- Front & Rear Windows -->
          <path d="M10.4 13.0 L12.7 9.1 H16.6 V13.0 Z" stroke-width="${fine}" />
          <path d="M18.0 9.1 H22.1 L24.4 13.0 H18.0 Z" stroke-width="${fine}" />
          <!-- Checkered Side Stripe -->
          <line x1="8.8" y1="16.4" x2="25.2" y2="16.4" stroke-dasharray="1.8 1.8" stroke-width="${fine}" />
          <!-- Wheels -->
          <circle cx="8.6" cy="21.8" r="2.9" />
          <circle cx="8.6" cy="21.8" r="1.1" stroke-width="${fine}" />
          <circle cx="23.0" cy="21.8" r="2.9" />
          <circle cx="23.0" cy="21.8" r="1.1" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <rect x="14.2" y="5.4" width="5.0" height="2.1" rx="0.6" fill="${c.primary}" />
          <path d="${carBody}" fill="${c.primary}" />
          <path d="M10.4 13.0 L12.7 9.1 H16.6 V13.0 Z" fill="#FFFFFF" />
          <path d="M18.0 9.1 H22.1 L24.4 13.0 H18.0 Z" fill="#FFFFFF" />
          <line x1="9.0" y1="16.5" x2="25.2" y2="16.5" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="1.8 1.8" />
          <circle cx="8.6" cy="21.8" r="2.9" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <circle cx="8.6" cy="21.8" r="1.1" fill="#FFFFFF" />
          <circle cx="23.0" cy="21.8" r="2.9" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <circle cx="23.0" cy="21.8" r="1.1" fill="#FFFFFF" />
        </g>`;
      }

      const cabYellow = c.primary;
      const darkAccent = isDuotone ? c.stroke : c.secondary;
      const glassFill = isDuotone ? c.secondary : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${carBody}" />
          </clipPath>
        </defs>

        <!-- Illuminated Roof TAXI Sign -->
        <rect x="14.0" y="5.2" width="5.4" height="2.4" rx="0.6" fill="${darkAccent}" />
        <rect x="14.8" y="5.7" width="3.8" height="1.3" rx="0.3" fill="#FEF08A" />

        <!-- Yellow Taxi Cab Body -->
        <path d="${carBody}" fill="${cabYellow}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Checkered Black & White Taxi Side Band -->
          <rect x="3" y="15.8" width="26.5" height="2.0" fill="#FFFFFF" opacity="0.85" />
          <line x1="3.4" y1="16.8" x2="28.8" y2="16.8" stroke="${darkAccent}" stroke-width="1.7" stroke-dasharray="1.9 1.9" />
          <!-- Door Seam & Bumper Trim -->
          <line x1="17.2" y1="13.2" x2="17.2" y2="21.0" stroke="${c.stroke}" stroke-width="0.65" opacity="0.5" />
          <rect x="2.8" y="19.6" width="2.4" height="1.8" rx="0.4" fill="#334155" />
          <rect x="26.8" y="19.6" width="2.6" height="1.8" rx="0.4" fill="#334155" />
          <!-- Headlight & Taillight -->
          <rect x="2.9" y="14.6" width="1.7" height="2.0" rx="0.5" fill="#FEF08A" />
          <rect x="27.8" y="14.8" width="1.4" height="2.0" rx="0.4" fill="#EF4444" />
        </g>
        <path d="${carBody}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Sky-Blue Tinted Side Windows -->
        <path d="M10.4 13.0 L12.7 9.1 H16.6 V13.0 Z" fill="${glassFill}" stroke="${c.stroke}" stroke-width="0.55" />
        <path d="M18.0 9.1 H22.1 L24.4 13.0 H18.0 Z" fill="${glassFill}" stroke="${c.stroke}" stroke-width="0.55" />

        <!-- Tires & Alloy Rims -->
        <circle cx="8.6" cy="21.8" r="2.9" fill="#1E293B" stroke="#0F172A" stroke-width="0.7" />
        <circle cx="8.6" cy="21.8" r="1.25" fill="#CBD5E1" />
        <circle cx="23.0" cy="21.8" r="2.9" fill="#1E293B" stroke="#0F172A" stroke-width="0.7" />
        <circle cx="23.0" cy="21.8" r="1.25" fill="#CBD5E1" />
      </g>`;
    },
  },
  {
    id: 'oncoming-taxi',
    char: '🚖',
    name: 'Oncoming Taxi',
    unicodeHex: 'U+1F696',
    category: 'sports-travel',
    tags: ['oncoming taxi', 'taxi', 'cab', 'front', 'yellow cab', 'ride', 'fare', 'transport', 'car', '🚖'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FBBF24', fillSecondary: '#0F172A', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M6 21V13l3-6h14l3 6v8H6z" />
          <rect x="9" y="9" width="14" height="6" rx="1" />
          <circle cx="9" cy="18" r="1.5" />
          <circle cx="23" cy="18" r="1.5" />
          <rect x="13" y="4" width="6" height="2" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Roof Sign -->
        <rect x="12" y="3.5" width="8" height="2.5" rx="0.8" fill="#0F172A" />
        <rect x="13" y="4" width="6" height="1.5" rx="0.4" fill="#FEF08A" />
        <!-- Front Tires -->
        <rect x="6.5" y="19" width="3" height="5" rx="1" fill="${c.secondary}" />
        <rect x="22.5" y="19" width="3" height="5" rx="1" fill="${c.secondary}" />
        <!-- Oncoming Taxi Front (Yellow) -->
        <path d="M5.5 21v-8l3-6h15l3 6v8H5.5z" fill="${c.primary}" stroke="#B45309" stroke-width="1.2" />
        <!-- Windshield -->
        <path d="M8.5 8h15l2 5h-19l2-5z" fill="#38BDF8" stroke="#0284C7" stroke-width="0.8" />
        <!-- Headlights -->
        <circle cx="9" cy="17.5" r="1.8" fill="#FEF08A" stroke="#B45309" stroke-width="0.6" />
        <circle cx="23" cy="17.5" r="1.8" fill="#FEF08A" stroke="#B45309" stroke-width="0.6" />
        <!-- Front Grille -->
        <line x1="12" y1="18" x2="20" y2="18" stroke="#78350F" stroke-width="1.8" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'automobile',
    char: '🚗',
    name: 'Automobile',
    unicodeHex: 'U+1F697',
    category: 'sports-travel',
    tags: ['car', 'automobile', 'red car', 'vehicle', 'drive', 'trip', 'travel', 'sedan', 'wheels', '🚗'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#0F172A', fillAccent: '#38BDF8', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-car-clip-${opts.style}`;

      // Side-profile compact sedan facing left
      const carBody = 'M3.0 16.8 C3.0 15.0 3.8 14.0 5.4 13.7 L8.6 13.0 L11.6 8.6 C12.2 7.8 13.1 7.4 14.2 7.4 H20.8 C22.0 7.4 23.0 7.9 23.8 8.8 L26.2 12.8 L28.0 13.4 C28.8 13.8 29.2 14.6 29.2 15.6 V20.6 C29.2 21.2 28.7 21.6 28.0 21.6 H26.0 A3.1 3.1 0 0 0 20.0 21.6 H11.6 A3.1 3.1 0 0 0 5.6 21.6 H3.8 C3.2 21.6 3.0 21.2 3.0 20.6 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${carBody}" />
          <!-- Front & Rear Windows -->
          <path d="M10.4 13.0 L12.7 9.1 H16.6 V13.0 Z" stroke-width="${fine}" />
          <path d="M18.0 9.1 H22.1 L24.4 13.0 H18.0 Z" stroke-width="${fine}" />
          <!-- Door Seam & Handle -->
          <line x1="17.2" y1="13.2" x2="17.2" y2="21.0" stroke-width="${fine}" />
          <line x1="14.6" y1="14.8" x2="16.2" y2="14.8" stroke-width="${fine}" />
          <!-- Wheels -->
          <circle cx="8.6" cy="21.8" r="2.9" />
          <circle cx="8.6" cy="21.8" r="1.1" stroke-width="${fine}" />
          <circle cx="23.0" cy="21.8" r="2.9" />
          <circle cx="23.0" cy="21.8" r="1.1" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${carBody}" fill="${c.primary}" />
          <path d="M10.4 13.0 L12.7 9.1 H16.6 V13.0 Z" fill="#FFFFFF" />
          <path d="M18.0 9.1 H22.1 L24.4 13.0 H18.0 Z" fill="#FFFFFF" />
          <circle cx="8.6" cy="21.8" r="2.9" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <circle cx="8.6" cy="21.8" r="1.1" fill="#FFFFFF" />
          <circle cx="23.0" cy="21.8" r="2.9" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <circle cx="23.0" cy="21.8" r="1.1" fill="#FFFFFF" />
        </g>`;
      }

      const bodyRed = c.primary;
      const glassFill = isDuotone ? c.secondary : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${carBody}" />
          </clipPath>
        </defs>

        <!-- Red Sedan Body -->
        <path d="${carBody}" fill="${bodyRed}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Subtle Rocker Panel Shading & Door Line -->
          <rect x="2.5" y="19.0" width="27" height="3.0" fill="#7F1D1D" opacity="0.28" />
          <line x1="17.2" y1="13.2" x2="17.2" y2="21.0" stroke="${c.stroke}" stroke-width="0.65" opacity="0.55" />
          <line x1="14.6" y1="14.8" x2="16.2" y2="14.8" stroke="#0F172A" stroke-width="0.85" />
          <!-- Front & Rear Bumpers -->
          <rect x="2.8" y="19.5" width="2.4" height="1.8" rx="0.4" fill="#334155" />
          <rect x="26.8" y="19.5" width="2.6" height="1.8" rx="0.4" fill="#334155" />
          <!-- Headlight & Taillight -->
          <rect x="2.9" y="14.8" width="1.7" height="2.0" rx="0.5" fill="#FEF08A" />
          <rect x="27.8" y="14.8" width="1.4" height="2.0" rx="0.4" fill="#FCA5A5" />
        </g>
        <path d="${carBody}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Sky-Blue Tinted Side Windows -->
        <path d="M10.4 13.0 L12.7 9.1 H16.6 V13.0 Z" fill="${glassFill}" stroke="${c.stroke}" stroke-width="0.55" />
        <path d="M18.0 9.1 H22.1 L24.4 13.0 H18.0 Z" fill="${glassFill}" stroke="${c.stroke}" stroke-width="0.55" />

        <!-- Tires & Alloy Rims -->
        <circle cx="8.6" cy="21.8" r="2.9" fill="#1E293B" stroke="#0F172A" stroke-width="0.7" />
        <circle cx="8.6" cy="21.8" r="1.25" fill="#CBD5E1" />
        <circle cx="23.0" cy="21.8" r="2.9" fill="#1E293B" stroke="#0F172A" stroke-width="0.7" />
        <circle cx="23.0" cy="21.8" r="1.25" fill="#CBD5E1" />
      </g>`;
    },
  },
  {
    id: 'oncoming-automobile',
    char: '🚘',
    name: 'Oncoming Automobile',
    unicodeHex: 'U+1F698',
    category: 'sports-travel',
    tags: ['oncoming car', 'automobile', 'car', 'front', 'drive', 'vehicle', 'headlights', 'traffic', 'road', '🚘'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#0F172A', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M6 21V13l3-6h14l3 6v8H6z" />
          <path d="M8.5 8h15l2 5h-19l2-5z" />
          <circle cx="9" cy="18" r="1.5" />
          <circle cx="23" cy="18" r="1.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Front Tires -->
        <rect x="6.5" y="19" width="3" height="5" rx="1" fill="${c.secondary}" />
        <rect x="22.5" y="19" width="3" height="5" rx="1" fill="${c.secondary}" />
        <!-- Red Car Front Body -->
        <path d="M5.5 21v-8l3-6h15l3 6v8H5.5z" fill="${c.primary}" stroke="#991B1B" stroke-width="1.2" />
        <!-- Front Windshield -->
        <path d="M8.5 8h15l2 5h-19l2-5z" fill="#38BDF8" stroke="#0284C7" stroke-width="0.8" />
        <!-- Twin Headlights -->
        <circle cx="9" cy="17.5" r="1.8" fill="#FEF08A" stroke="#CA8A04" stroke-width="0.6" />
        <circle cx="23" cy="17.5" r="1.8" fill="#FEF08A" stroke="#CA8A04" stroke-width="0.6" />
        <!-- Front Grille -->
        <line x1="12" y1="18" x2="20" y2="18" stroke="#78350F" stroke-width="1.8" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'sport-utility-vehicle',
    char: '🚙',
    name: 'Sport Utility Vehicle',
    unicodeHex: 'U+1F699',
    category: 'sports-travel',
    tags: ['suv', 'sport utility vehicle', 'jeep', '4x4', 'offroad', 'blue car', 'recreational', 'adventure', '🚙'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#2563EB',
        fillSecondary: '#0F172A',
        fillAccent: '#38BDF8',
        stroke: '#1E40AF',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const bodyPath = 'M3.2 15.8 C3.2 14.0 4.0 13.0 5.4 12.6 L8.8 11.8 L11.4 7.6 C11.8 7.0 12.6 6.8 13.5 6.8 H24.5 C25.6 6.8 26.4 7.6 26.6 8.8 L27.2 19.6 H25.0 A3.3 3.3 0 0 0 18.6 19.6 H11.6 A3.3 3.3 0 0 0 5.2 19.6 H3.2 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Roof Rack -->
          <path d="M12.2 6.8 V5.4 H24.2 V6.8" stroke-width="${fine}" />
          <!-- SUV Body & Rear Spare Tire -->
          <path d="${bodyPath}" />
          <rect x="27.2" y="12.2" width="1.8" height="6.2" rx="0.8" stroke-width="${fine}" />
          <!-- Windows -->
          <path d="M10.4 11.8 L12.4 8.2 H17.2 V11.8 Z" stroke-width="${fine}" />
          <rect x="18.8" y="8.2" width="5.8" height="3.6" rx="0.5" stroke-width="${fine}" />
          <!-- Wheels -->
          <circle cx="8.4" cy="20.4" r="3.0" />
          <circle cx="8.4" cy="20.4" r="1.1" stroke-width="${fine}" />
          <circle cx="21.8" cy="20.4" r="3.0" />
          <circle cx="21.8" cy="20.4" r="1.1" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="M12.2 6.8 V5.4 H24.2 V6.8" fill="none" stroke="${c.primary}" stroke-width="1.2" />
          <path d="${bodyPath}" fill="${c.primary}" />
          <rect x="27.0" y="12.0" width="2.2" height="6.6" rx="0.9" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.5" />
          <path d="M10.4 11.8 L12.4 8.2 H17.2 V11.8 Z" fill="#FFFFFF" />
          <rect x="18.8" y="8.2" width="5.8" height="3.6" rx="0.5" fill="#FFFFFF" />
          <circle cx="8.4" cy="20.4" r="3.1" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.7" />
          <circle cx="8.4" cy="20.4" r="1.2" fill="#FFFFFF" />
          <circle cx="21.8" cy="20.4" r="3.1" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.7" />
          <circle cx="21.8" cy="20.4" r="1.2" fill="#FFFFFF" />
        </g>`;
      }

      const suvFill = c.primary;
      const suvStroke = isDuotone ? c.stroke : '#1E40AF';
      const glassFill = isDuotone ? c.secondary : '#7DD3FC';
      const tireFill = isDuotone ? c.stroke : '#1E293B';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Mounted Roof Rack -->
        <path d="M12.2 7.0 V5.2 H24.2 V7.0" fill="none" stroke="#64748B" stroke-width="1.2" />
        <!-- Rear Mounted Spare Tire Cover -->
        <rect x="26.8" y="11.8" width="2.4" height="6.8" rx="1.0" fill="${tireFill}" stroke="#475569" stroke-width="0.6" />
        <!-- Blue SUV Body -->
        <path d="${bodyPath}" fill="${suvFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${suvStroke}" stroke-width="0.95" />
        <!-- Side Door Trim & Bumpers -->
        <line x1="12.0" y1="15.2" x2="25.8" y2="15.2" stroke="${suvStroke}" stroke-width="0.75" opacity="0.6" />
        <rect x="2.8" y="18.0" width="2.4" height="1.6" rx="0.6" fill="#334155" />
        <rect x="25.0" y="18.0" width="2.4" height="1.6" rx="0.6" fill="#334155" />
        <!-- Sky-Blue Tinted Windows -->
        <path d="M10.4 11.8 L12.4 8.2 H17.2 V11.8 Z" fill="${glassFill}" stroke="${suvStroke}" stroke-width="0.55" />
        <rect x="18.8" y="8.2" width="5.8" height="3.6" rx="0.5" fill="${glassFill}" stroke="${suvStroke}" stroke-width="0.55" />
        <!-- Headlight & Taillight -->
        <rect x="3.2" y="13.8" width="1.6" height="2.2" rx="0.6" fill="#FEF08A" />
        <rect x="26.0" y="13.8" width="1.2" height="2.2" rx="0.4" fill="#EF4444" />
        <!-- Off-road Tires & Alloy Rims -->
        <circle cx="8.4" cy="20.4" r="3.1" fill="${tireFill}" stroke="#475569" stroke-width="0.7" />
        <circle cx="8.4" cy="20.4" r="1.35" fill="#CBD5E1" />
        <circle cx="21.8" cy="20.4" r="3.1" fill="${tireFill}" stroke="#475569" stroke-width="0.7" />
        <circle cx="21.8" cy="20.4" r="1.35" fill="#CBD5E1" />
      </g>`;
    },
  },
  {
    id: 'delivery-truck',
    char: '🚚',
    name: 'Delivery Truck',
    unicodeHex: 'U+1F69A',
    category: 'sports-travel',
    tags: ['delivery truck', 'truck', 'lorry', 'shipping', 'cargo', 'package', 'transport', 'freight', 'haul', '🚚'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#38BDF8', fillSecondary: '#0F172A', fillAccent: '#F8FAFC', stroke: '#0284C7' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="3" y="7" width="16" height="14" rx="1.5" />
          <path d="M19 13h5l4 4v4H19v-8z" />
          <circle cx="8" cy="24" r="2.5" />
          <circle cx="23" cy="24" r="2.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Cargo Container Box (White/Silver) -->
        <rect x="3" y="7" width="16" height="14" rx="1.5" fill="${c.accent}" stroke="#CBD5E1" stroke-width="1.2" />
        <line x1="11" y1="7" x2="11" y2="21" stroke="#E2E8F0" stroke-width="1" />
        <!-- Driver Cab (Sky Blue) -->
        <path d="M19 12h5l4 4.5v4.5H19V12z" fill="${c.primary}" stroke="#0284C7" stroke-width="1.2" />
        <!-- Cab Window -->
        <path d="M20 13.5h3.5l2.5 3h-6z" fill="#0F172A" />
        <!-- Wheels -->
        <circle cx="7" cy="23.5" r="2.8" fill="${c.secondary}" stroke="#94A3B8" stroke-width="1" />
        <circle cx="15" cy="23.5" r="2.8" fill="${c.secondary}" stroke="#94A3B8" stroke-width="1" />
        <circle cx="24" cy="23.5" r="2.8" fill="${c.secondary}" stroke="#94A3B8" stroke-width="1" />
      </g>`;
    },
  },
  {
    id: 'articulated-lorry',
    char: '🚛',
    name: 'Articulated Lorry',
    unicodeHex: 'U+1F69B',
    category: 'sports-travel',
    tags: ['articulated lorry', 'semi truck', '18 wheeler', 'freight', 'transport', 'shipping', 'big rig', 'highway', '🚛'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#94A3B8', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="3" y="7" width="17" height="14" rx="1" />
          <path d="M20 12h4l4 4v5h-8v-9z" />
          <circle cx="6" cy="24" r="2.2" />
          <circle cx="11" cy="24" r="2.2" />
          <circle cx="24" cy="24" r="2.2" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Big Trailer Cargo (Silver) -->
        <rect x="3" y="7" width="17" height="14" rx="1" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.2" />
        <!-- Tractor Cab Unit (Red) -->
        <path d="M20 11.5h4.5l4 4.5v5H20v-9.5z" fill="${c.primary}" stroke="#991B1B" stroke-width="1.2" />
        <path d="M21 13h3l2.5 3H21z" fill="#0F172A" />
        <!-- Exhaust Stack on Cab -->
        <line x1="20.5" y1="7" x2="20.5" y2="12" stroke="#64748B" stroke-width="1.8" />
        <!-- Wheels -->
        <circle cx="6" cy="23.5" r="2.6" fill="#0F172A" stroke="#94A3B8" stroke-width="1" />
        <circle cx="12" cy="23.5" r="2.6" fill="#0F172A" stroke="#94A3B8" stroke-width="1" />
        <circle cx="24" cy="23.5" r="2.6" fill="#0F172A" stroke="#94A3B8" stroke-width="1" />
      </g>`;
    },
  },
  {
    id: 'tractor',
    char: '🚜',
    name: 'Tractor',
    unicodeHex: 'U+1F69C',
    category: 'sports-travel',
    tags: ['tractor', 'farm', 'agriculture', 'field', 'harvest', 'crop', 'countryside', 'machinery', 'vehicle', '🚜'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#22C55E', fillSecondary: '#0F172A', stroke: '#15803D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="9" cy="21" r="5" />
          <circle cx="24" cy="23" r="3" />
          <path d="M9 16v-8h6v8h9v5h-7" />
          <line x1="20" y1="8" x2="20" y2="16" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Farm Tractor Body (Green) -->
        <rect x="14" y="15" width="10" height="6" rx="1" fill="${c.primary}" stroke="#15803D" stroke-width="1.2" />
        <rect x="8" y="8" width="7" height="9" rx="1" fill="${c.primary}" stroke="#15803D" stroke-width="1.2" />
        <rect x="9.5" y="9.5" width="4" height="4" rx="0.5" fill="#38BDF8" />
        <!-- Exhaust Pipe -->
        <line x1="21" y1="7" x2="21" y2="15" stroke="#475569" stroke-width="1.8" stroke-linecap="round" />
        <!-- Huge Rear Mud Wheel (Left) -->
        <circle cx="9" cy="21" r="5.5" fill="${c.secondary}" stroke="#94A3B8" stroke-width="1.5" />
        <circle cx="9" cy="21" r="2.8" fill="#FBBF24" />
        <!-- Smaller Front Wheel (Right) -->
        <circle cx="24" cy="23" r="3.5" fill="${c.secondary}" stroke="#94A3B8" stroke-width="1.2" />
        <circle cx="24" cy="23" r="1.5" fill="#FBBF24" />
      </g>`;
    },
  },
  {
    id: 'ship',
    char: '🚢',
    name: 'Ship',
    unicodeHex: 'U+1F6A2',
    category: 'sports-travel',
    tags: ['ship', 'cruise', 'vessel', 'boat', 'ocean', 'passenger', 'sea', 'voyage', 'travel', 'marine', '🚢'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#1E293B',
        fillSecondary: '#F8FAFC',
        fillAccent: '#EF4444',
        stroke: '#0F172A',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Classic left-facing side-profile ocean liner (not oncoming)
      const hullPath = 'M2.2 16.4 Q15.8 18.0 29.4 17.2 L28.0 24.4 H6.6 Z';
      const lowerDeckPath = 'M8.2 17.3 V13.5 H26.2 V17.4 Z';
      const upperDeckPath = 'M10.4 13.5 V10.2 H21.8 V13.5 Z';
      const stackFront = 'M12.4 10.2 L12.8 5.4 H15.8 L16.0 10.2 Z';
      const stackRear = 'M17.4 10.2 L17.8 5.4 H20.8 L21.0 10.2 Z';
      const wavePath = 'M2.0 24.6 Q5.8 23.0 9.6 24.4 Q13.4 25.8 17.2 24.4 Q21.0 23.0 24.8 24.4 Q27.6 25.4 30.0 24.4';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Smoke Wisps & Twin Upright Smokestacks -->
          <path d="M15.6 4.2 Q17.6 3.3 19.6 3.9 M20.6 4.2 Q22.8 3.2 25.2 3.9" stroke-width="${fine}" />
          <path d="${stackFront}" stroke-width="${fine}" />
          <path d="${stackRear}" stroke-width="${fine}" />
          <line x1="12.7" y1="6.9" x2="15.9" y2="6.9" stroke-width="${fine}" />
          <line x1="17.7" y1="6.9" x2="20.9" y2="6.9" stroke-width="${fine}" />
          <!-- Bow Mast -->
          <line x1="6.2" y1="16.9" x2="6.2" y2="11.6" stroke-width="${fine}" />
          <!-- Stepped Cabin Superstructure -->
          <path d="${upperDeckPath}" />
          <path d="${lowerDeckPath}" />
          <!-- Bridge & Deck Windows -->
          <path d="M11.6 11.8 H14.8 M16.6 11.8 H20.4" stroke-width="${fine}" />
          <circle cx="10.4" cy="15.4" r="0.65" stroke-width="${fine}" />
          <circle cx="13.6" cy="15.4" r="0.65" stroke-width="${fine}" />
          <circle cx="16.8" cy="15.4" r="0.65" stroke-width="${fine}" />
          <circle cx="20.0" cy="15.4" r="0.65" stroke-width="${fine}" />
          <circle cx="23.2" cy="15.4" r="0.65" stroke-width="${fine}" />
          <!-- Left-Facing Hull, Portholes & Waterline -->
          <path d="${hullPath}" />
          <circle cx="9.6" cy="19.6" r="0.7" stroke-width="${fine}" />
          <circle cx="14.0" cy="19.8" r="0.7" stroke-width="${fine}" />
          <circle cx="18.4" cy="19.8" r="0.7" stroke-width="${fine}" />
          <circle cx="22.8" cy="19.6" r="0.7" stroke-width="${fine}" />
          <line x1="5.4" y1="22.1" x2="28.4" y2="22.1" stroke-width="${fine}" />
          <!-- Ocean Waves -->
          <path d="${wavePath}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="M15.6 4.2 Q17.6 3.3 19.6 3.9 M20.6 4.2 Q22.8 3.2 25.2 3.9" stroke="${c.primary}" stroke-width="1.1" fill="none" />
          <path d="${stackFront}" fill="${c.primary}" />
          <path d="${stackRear}" fill="${c.primary}" />
          <line x1="6.2" y1="16.9" x2="6.2" y2="11.6" stroke="${c.primary}" stroke-width="1.2" />
          <path d="${upperDeckPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.65" />
          <path d="${lowerDeckPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.65" />
          <path d="M11.6 11.8 H15.0 M16.8 11.8 H20.4" stroke="#FFFFFF" stroke-width="1.2" />
          <circle cx="10.4" cy="15.4" r="0.7" fill="#FFFFFF" />
          <circle cx="13.6" cy="15.4" r="0.7" fill="#FFFFFF" />
          <circle cx="16.8" cy="15.4" r="0.7" fill="#FFFFFF" />
          <circle cx="20.0" cy="15.4" r="0.7" fill="#FFFFFF" />
          <circle cx="23.2" cy="15.4" r="0.7" fill="#FFFFFF" />
          <path d="${hullPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.75" />
          <circle cx="9.6" cy="19.6" r="0.75" fill="#FFFFFF" />
          <circle cx="14.0" cy="19.8" r="0.75" fill="#FFFFFF" />
          <circle cx="18.4" cy="19.8" r="0.75" fill="#FFFFFF" />
          <circle cx="22.8" cy="19.6" r="0.75" fill="#FFFFFF" />
          <line x1="5.6" y1="22.1" x2="28.3" y2="22.1" stroke="#FFFFFF" stroke-width="0.85" />
          <path d="${wavePath}" stroke="${c.primary}" stroke-width="1.8" fill="none" />
        </g>`;
      }

      const hullCol = c.primary;
      const deckCol = isDuotone ? '#FFFFFF' : c.secondary;
      const stackCol = isDuotone ? c.secondary : c.accent;
      const waveCol = isDuotone ? c.secondary : '#38BDF8';
      const deepWaterCol = isDuotone ? c.primary : '#0284C7';
      const portholeCol = isDuotone ? c.stroke : '#38BDF8';
      const clipId = `wimoji-ship-clip-${opts.style}`;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${hullPath}" />
          </clipPath>
        </defs>

        <!-- Smoke Trails & Foremast -->
        <path d="M15.4 4.2 Q17.6 3.1 20.0 3.9 M20.4 4.2 Q23.0 3.0 25.8 3.9" stroke="#CBD5E1" stroke-width="1.25" fill="none" />
        <line x1="6.2" y1="16.9" x2="6.2" y2="11.4" stroke="#64748B" stroke-width="1.1" />
        <path d="M6.2 11.6 L8.4 12.2 L6.2 12.9 Z" fill="${stackCol}" />

        <!-- Twin Upright Ocean Liner Smokestacks -->
        <path d="${stackFront}" fill="${stackCol}" stroke="#0F172A" stroke-width="0.65" />
        <path d="M12.7 6.9 H15.9 L15.8 5.4 H12.8 Z" fill="#0F172A" />
        <path d="${stackRear}" fill="${stackCol}" stroke="#0F172A" stroke-width="0.65" />
        <path d="M17.7 6.9 H20.9 L20.8 5.4 H17.8 Z" fill="#0F172A" />

        <!-- Upper Wheelhouse & Lower Cabin Decks -->
        <path d="${upperDeckPath}" fill="${deckCol}" stroke="#64748B" stroke-width="0.75" />
        <rect x="11.4" y="11.1" width="3.4" height="1.35" rx="0.3" fill="#0F172A" />
        <rect x="16.4" y="11.1" width="3.8" height="1.35" rx="0.3" fill="${portholeCol}" />

        <path d="${lowerDeckPath}" fill="${deckCol}" stroke="#64748B" stroke-width="0.75" />
        <circle cx="10.4" cy="15.3" r="0.7" fill="${portholeCol}" />
        <circle cx="13.6" cy="15.3" r="0.7" fill="${portholeCol}" />
        <circle cx="16.8" cy="15.3" r="0.7" fill="${portholeCol}" />
        <circle cx="20.0" cy="15.3" r="0.7" fill="${portholeCol}" />
        <circle cx="23.2" cy="15.3" r="0.7" fill="${portholeCol}" />

        <!-- Left-Facing Hull with Red Keel Stripe & Brass/Blue Portholes -->
        <path d="${hullPath}" fill="${hullCol}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <rect x="2.0" y="21.8" width="27.8" height="2.8" fill="${stackCol}" />
          <line x1="2.4" y1="17.8" x2="29.2" y2="18.2" stroke="#FFFFFF" stroke-width="0.6" opacity="0.35" />
        </g>
        <path d="${hullPath}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />
        <circle cx="9.6" cy="19.6" r="0.75" fill="${portholeCol}" />
        <circle cx="14.0" cy="19.8" r="0.75" fill="${portholeCol}" />
        <circle cx="18.4" cy="19.8" r="0.75" fill="${portholeCol}" />
        <circle cx="22.8" cy="19.6" r="0.75" fill="${portholeCol}" />

        <!-- Ocean Waterline & Waves -->
        <path d="M2.0 24.8 Q5.8 23.2 9.6 24.5 Q13.4 25.8 17.2 24.5 Q21.0 23.2 24.8 24.5 Q27.6 25.4 30.0 24.4 V28.5 H2.0 Z" fill="${waveCol}" opacity="0.26" />
        <path d="${wavePath}" stroke="${waveCol}" stroke-width="1.95" fill="none" />
        <path d="M4.8 27.1 Q10.6 25.9 16.4 27.1 Q22.4 28.2 28.4 27.0" stroke="${deepWaterCol}" stroke-width="1.3" fill="none" opacity="0.75" />
      </g>`;
    },
  },
  {
    id: 'speedboat',
    char: '🚤',
    name: 'Speedboat',
    unicodeHex: 'U+1F6A4',
    category: 'sports-travel',
    tags: ['speedboat', 'boat', 'speed', 'water', 'motorboat', 'lake', 'sea', 'fast', 'ocean', 'ride', '🚤'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#EF4444',
        fillSecondary: '#F8FAFC',
        fillAccent: '#38BDF8',
        stroke: '#991B1B',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Sleek left-facing planing runabout speedboat
      const hullPath = 'M2.6 18.2 L12.2 16.4 H27.2 L25.6 22.8 H8.2 C5.4 22.0 3.6 20.2 2.6 18.2 Z';
      const windshieldPath = 'M11.6 16.5 L15.2 12.2 H21.6 L20.0 16.4 Z';
      const wavePath = 'M2.5 23.8 Q6.2 22.2 10.0 23.6 Q14.0 25.0 18.0 23.6 Q22.0 22.2 26.0 23.6 Q28.2 24.4 29.8 23.6';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Open Cockpit Rim, Seat & Slanted Windshield -->
          <path d="${windshieldPath}" />
          <line x1="15.8" y1="12.2" x2="14.4" y2="16.4" stroke-width="${fine}" />
          <path d="M21.4 14.2 H24.4 L25.4 16.4" stroke-width="${fine}" />
          <!-- Bow Deck & Planing Hull -->
          <path d="${hullPath}" />
          <path d="M5.4 19.8 H26.2" stroke-width="${fine}" />
          <!-- Stern Wake Spray & Waves -->
          <path d="M27.6 19.6 Q29.4 18.2 30.0 17.0" stroke-width="${fine}" />
          <path d="${wavePath}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${windshieldPath}" fill="${c.primary}" />
          <path d="M12.8 15.8 L15.4 12.8 H19.2 L17.6 15.8 Z" fill="#FFFFFF" />
          <path d="M21.4 14.0 H24.2 L25.4 16.4 H21.4 Z" fill="${c.primary}" opacity="0.7" />
          <path d="${hullPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <path d="M5.6 19.6 H26.2" stroke="#FFFFFF" stroke-width="1.15" fill="none" />
          <path d="${wavePath}" stroke="${c.primary}" stroke-width="1.8" fill="none" />
          <path d="M27.6 19.6 Q29.4 18.2 30.0 17.0" stroke="${c.primary}" stroke-width="1.3" fill="none" />
        </g>`;
      }

      const hullRed = c.primary;
      const deckWhite = isDuotone ? '#FFFFFF' : c.secondary;
      const waterBlue = isDuotone ? c.secondary : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-speedboat-clip-${opts.style}">
            <path d="${hullPath}" />
          </clipPath>
        </defs>

        <!-- Cockpit Seat Back & Roll Bar -->
        <path d="M21.2 13.8 H24.2 L25.4 16.4 H20.8 Z" fill="#334155" stroke="#0F172A" stroke-width="0.6" />
        <!-- Wraparound Tinted Windshield -->
        <path d="${windshieldPath}" fill="#0F172A" stroke="#475569" stroke-width="0.75" />
        <path d="M12.6 16.0 L15.4 12.7 H18.2 L16.2 16.0 Z" fill="${waterBlue}" opacity="0.72" />

        <!-- Sleek Sporty Hull (White Upper Deck + Red Planing Lower Hull) -->
        <path d="${hullPath}" fill="${deckWhite}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#wimoji-speedboat-clip-${opts.style})">
          <rect x="2.0" y="19.1" width="26.5" height="4.5" fill="${hullRed}" />
          <line x1="3.4" y1="18.2" x2="27.2" y2="18.2" stroke="${hullRed}" stroke-width="0.8" />
        </g>
        <path d="${hullPath}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Water Surface & Stern Rooster-Tail Spray -->
        <path d="M2.2 24.4 Q6.0 22.8 10.0 24.2 Q14.0 25.4 18.0 24.2 Q22.0 22.8 26.0 24.2 Q28.2 24.8 30.0 24.0 V28.5 H2.2 Z" fill="${waterBlue}" opacity="0.28" />
        <path d="M26.6 21.8 Q28.8 20.0 29.8 17.6" stroke="#FFFFFF" stroke-width="1.35" fill="none" />
        <path d="${wavePath}" stroke="${waterBlue}" stroke-width="1.95" fill="none" />
        <path d="M6.2 26.6 Q12.0 25.4 18.0 26.6 Q23.5 27.6 28.5 26.4" stroke="${isDuotone ? c.primary : '#0284C7'}" stroke-width="1.35" fill="none" opacity="0.75" />
      </g>`;
    },
  },
  {
    id: 'horizontal-traffic-light',
    char: '🚥',
    name: 'Horizontal Traffic Light',
    unicodeHex: 'U+1F6A5',
    category: 'warnings',
    tags: ['horizontal traffic light', 'traffic light', 'stop', 'go', 'signal', 'intersection', 'red', 'yellow', 'green', 'road', '🚥'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#1E293B', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="3" y="10" width="26" height="12" rx="6" />
          <circle cx="8" cy="16" r="3" />
          <circle cx="16" cy="16" r="3" />
          <circle cx="24" cy="16" r="3" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Horizontal Housing Shell -->
        <rect x="3" y="10" width="26" height="12" rx="6" fill="${c.primary}" stroke="#0F172A" stroke-width="1.2" />
        <!-- Red Light (Left) -->
        <circle cx="8" cy="16" r="3.2" fill="#EF4444" stroke="#991B1B" stroke-width="0.8" />
        <!-- Amber Light (Center) -->
        <circle cx="16" cy="16" r="3.2" fill="#FBBF24" stroke="#D97706" stroke-width="0.8" />
        <!-- Green Light (Right) -->
        <circle cx="24" cy="16" r="3.2" fill="#22C55E" stroke="#15803D" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'vertical-traffic-light',
    char: '🚦',
    name: 'Vertical Traffic Light',
    unicodeHex: 'U+1F6A6',
    category: 'warnings',
    tags: ['traffic light', 'vertical traffic light', 'stop', 'go', 'signal', 'intersection', 'red', 'yellow', 'green', 'traffic', '🚦'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#1E293B', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="10" y="3" width="12" height="26" rx="6" />
          <circle cx="16" cy="8" r="3" />
          <circle cx="16" cy="16" r="3" />
          <circle cx="16" cy="24" r="3" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Vertical Housing Shell -->
        <rect x="10" y="3" width="12" height="26" rx="6" fill="${c.primary}" stroke="#0F172A" stroke-width="1.2" />
        <!-- Red Light (Top) -->
        <circle cx="16" cy="8" r="3.2" fill="#EF4444" stroke="#991B1B" stroke-width="0.8" />
        <!-- Amber Light (Middle) -->
        <circle cx="16" cy="16" r="3.2" fill="#FBBF24" stroke="#D97706" stroke-width="0.8" />
        <!-- Green Light (Bottom) -->
        <circle cx="16" cy="24" r="3.2" fill="#22C55E" stroke="#15803D" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'construction',
    char: '🚧',
    name: 'Construction Sign',
    unicodeHex: 'U+1F6A7',
    category: 'warnings',
    tags: ['construction', 'barrier', 'roadwork', 'warning', 'hazard', 'work', 'caution', 'block', 'traffic', '🚧'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#FBBF24',
        fillSecondary: '#0F172A',
        fillAccent: '#F97316',
        stroke: '#B45309',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.65);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const hazardStripes = `
        <polygon points="-2,9 2,9 6,21 2,21" />
        <polygon points="5.5,9 9.5,9 13.5,21 9.5,21" />
        <polygon points="13.5,9 17.5,9 21.5,21 17.5,21" />
        <polygon points="21.5,9 25.5,9 29.5,21 25.5,21" />
        <polygon points="29.0,9 33.0,9 37.0,21 33.0,21" />
      `;

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <defs>
            <clipPath id="wimoji-construction-clip-outline">
              <rect x="3" y="9" width="26" height="12" rx="1.5" />
            </clipPath>
          </defs>
          <path d="M8 21 L6 28.5 M24 21 L26 28.5 M4.5 28.5 H8.0 M24.0 28.5 H27.5" />
          <g clip-path="url(#wimoji-construction-clip-outline)" stroke-width="${fine}">
            <line x1="2" y1="9" x2="6" y2="21" />
            <line x1="6" y1="9" x2="10" y2="21" />
            <line x1="10" y1="9" x2="14" y2="21" />
            <line x1="14" y1="9" x2="18" y2="21" />
            <line x1="18" y1="9" x2="22" y2="21" />
            <line x1="22" y1="9" x2="26" y2="21" />
            <line x1="26" y1="9" x2="30" y2="21" />
          </g>
          <rect x="3" y="9" width="26" height="12" rx="1.5" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <defs>
            <clipPath id="wimoji-construction-clip-silhouette">
              <rect x="3" y="9" width="26" height="12" rx="1.5" />
            </clipPath>
          </defs>
          <path d="M8 21 L6 28.5 M24 21 L26 28.5 M4.5 28.5 H8.0 M24.0 28.5 H27.5" stroke="${c.primary}" stroke-width="2.2" fill="none" />
          <rect x="3" y="9" width="26" height="12" rx="1.5" fill="${c.primary}" />
          <g clip-path="url(#wimoji-construction-clip-silhouette)" fill="#FFFFFF">
            ${hazardStripes}
          </g>
        </g>`;
      }

      const boardFill = c.primary;
      const stripeFill = isDuotone ? c.stroke : '#0F172A';
      const legStroke = isDuotone ? c.stroke : '#64748B';
      const boardBorder = isDuotone ? c.stroke : '#B45309';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-construction-clip-${opts.style}">
            <rect x="3" y="9" width="26" height="12" rx="1.5" />
          </clipPath>
        </defs>
        <!-- Support Legs & Feet -->
        <line x1="8" y1="21" x2="6" y2="28.5" stroke="${legStroke}" stroke-width="2.3" />
        <line x1="24" y1="21" x2="26" y2="28.5" stroke="${legStroke}" stroke-width="2.3" />
        <path d="M4.2 28.5 H8.0 M24.0 28.5 H27.8" stroke="#334155" stroke-width="2.0" />
        <!-- Barrier Board with Evenly Spaced Clipped Hazard Stripes -->
        <rect x="3" y="9" width="26" height="12" rx="1.5" fill="${boardFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#wimoji-construction-clip-${opts.style})" fill="${stripeFill}">
          ${hazardStripes}
        </g>
        <rect x="3" y="9" width="26" height="12" rx="1.5" fill="none" stroke="${boardBorder}" stroke-width="1.0" />
      </g>`;
    },
  },
  {
    id: 'police-car-light',
    char: '🚨',
    name: 'Police Car Light',
    unicodeHex: 'U+1F6A8',
    category: 'warnings',
    tags: ['siren', 'police car light', 'emergency', 'beacon', 'flashing', 'alarm', 'alert', 'red light', 'warning', '🚨'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#334155', fillAccent: '#FEF08A', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M9 22h14v-8c0-4-3-7-7-7s-7 3-7 7v8z" />
          <rect x="6" y="22" width="20" height="5" rx="1" />
          <line x1="16" y1="2" x2="16" y2="5" />
          <line x1="5" y1="9" x2="8" y2="11" />
          <line x1="27" y1="9" x2="24" y2="11" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Light Flash Rays -->
        <line x1="16" y1="1.5" x2="16" y2="4.5" stroke="${c.accent}" stroke-width="2" stroke-linecap="round" />
        <line x1="4.5" y1="8" x2="7.5" y2="10.5" stroke="${c.accent}" stroke-width="2" stroke-linecap="round" />
        <line x1="27.5" y1="8" x2="24.5" y2="10.5" stroke="${c.accent}" stroke-width="2" stroke-linecap="round" />
        <!-- Red Flashing Siren Dome -->
        <path d="M8.5 22h15v-8c0-4.5-3.5-7.5-7.5-7.5s-7.5 3-7.5 7.5v8z" fill="${c.primary}" stroke="#991B1B" stroke-width="1.2" />
        <!-- Light Reflection Highlight -->
        <path d="M12 9c2-1.5 6-1.5 8 0" stroke="#FCA5A5" stroke-width="1.5" stroke-linecap="round" fill="none" />
        <!-- Chrome/Dark Metal Mounting Base -->
        <rect x="6" y="22" width="20" height="5" rx="1.5" fill="${c.secondary}" stroke="#0F172A" stroke-width="1.2" />
      </g>`;
    },
  },
  {
    id: 'triangular-flag',
    char: '🚩',
    name: 'Triangular Flag',
    unicodeHex: 'U+1F6A9',
    category: 'objects-places',
    tags: ['triangular flag', 'flag', 'red flag', 'post', 'pennant', 'pin', 'marker', 'golf', 'map', 'point', '🚩'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#64748B', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <line x1="7" y1="4" x2="7" y2="29" />
          <polygon points="7,5 26,12 7,19" />
          <line x1="4" y1="29" x2="10" y2="29" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Steel Pole & Base -->
        <line x1="7" y1="4" x2="7" y2="29" stroke="${c.secondary}" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="7" cy="4" r="1.5" fill="#FBBF24" />
        <line x1="3.5" y1="29" x2="10.5" y2="29" stroke="#334155" stroke-width="2.5" stroke-linecap="round" />
        <!-- Red Triangular Pennant Flag -->
        <polygon points="7,5 27,12 7,19" fill="${c.primary}" stroke="#991B1B" stroke-width="1.2" />
      </g>`;
    },
  },
  {
    id: 'door',
    char: '🚪',
    name: 'Door',
    unicodeHex: 'U+1F6AA',
    category: 'objects-places',
    tags: ['door', 'entrance', 'exit', 'entry', 'room', 'home', 'knob', 'wood', 'doorway', 'open', '🚪'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#B45309', fillSecondary: '#78350F', fillAccent: '#FBBF24', stroke: '#78350F' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="7" y="3" width="18" height="26" rx="1.5" />
          <circle cx="21" cy="17" r="1.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Door Frame (Dark Wood) -->
        <rect x="6" y="2.5" width="20" height="27" rx="1.8" fill="${c.secondary}" stroke="#451A03" stroke-width="1" />
        <!-- Wooden Door Panel -->
        <rect x="7.5" y="4" width="17" height="24" rx="1" fill="${c.primary}" stroke="#451A03" stroke-width="0.8" />
        <!-- Recessed Door Molding Panels -->
        <rect x="9.5" y="6" width="13" height="8" rx="0.5" fill="#92400E" />
        <rect x="9.5" y="16.5" width="13" height="9.5" rx="0.5" fill="#92400E" />
        <!-- Golden Door Knob -->
        <circle cx="21" cy="17" r="1.6" fill="${c.accent}" stroke="#D97706" stroke-width="0.6" />
      </g>`;
    },
  },
];
