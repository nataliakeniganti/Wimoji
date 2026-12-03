import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const transportVehiclesIcons: WimojiIconDef[] = [
  {
    id: 'rocket',
    char: '🚀',
    name: 'Rocket',
    unicodeHex: 'U+1F680',
    category: 'sports-travel',
    tags: ['rocket', 'space', 'launch', 'blastoff', 'orbit', 'nasa', 'speed', 'fly', 'ship', '🚀'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#F8FAFC', fillAccent: '#FBBF24', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none" transform="rotate(-45 16 16)">
          <!-- Fuselage -->
          <path d="M16 3c-4 5-5 13-5 18h10c0-5-1-13-5-18z" />
          <circle cx="16" cy="12" r="2.5" />
          <!-- Fins -->
          <path d="M11 16l-5 4v3l5-2" />
          <path d="M21 16l5 4v3l-5-2" />
          <!-- Flame exhaust -->
          <path d="M13 23l3 6 3-6" />
        </g>`;
      }
      return `${badge}<g transform="rotate(-45 16 16)">
        <!-- Fire Exhaust Flame -->
        <polygon points="13,22 16,30 19,22" fill="${c.accent}" stroke="#D97706" stroke-width="0.8" />
        <polygon points="14.5,22 16,26.5 17.5,22" fill="#EF4444" />
        <!-- Left & Right Wing Fins -->
        <polygon points="11,15 5.5,19.5 5.5,22.5 11,21" fill="${c.primary}" stroke="#991B1B" stroke-width="1" />
        <polygon points="21,15 26.5,19.5 26.5,22.5 21,21" fill="${c.primary}" stroke="#991B1B" stroke-width="1" />
        <!-- Main Rocket Hull Body -->
        <path d="M16 2.5C12 7.5 11 16 11 21.5h10C21 16 20 7.5 16 2.5z" fill="${c.secondary}" stroke="#94A3B8" stroke-width="1.2" />
        <!-- Red Nose Cone Tip -->
        <path d="M16 2.5C14 5.5 13.5 8 13 10h6c-0.5-2-1-4.5-3-7.5z" fill="${c.primary}" />
        <!-- Porthole Window -->
        <circle cx="16" cy="13.5" r="2.8" fill="#38BDF8" stroke="#0284C7" stroke-width="1" />
        <circle cx="15.2" cy="12.7" r="0.8" fill="#FFFFFF" />
      </g>`;
    },
  },
  {
    id: 'helicopter',
    char: '🚁',
    name: 'Helicopter',
    unicodeHex: 'U+1F681',
    category: 'sports-travel',
    tags: ['helicopter', 'chopper', 'copters', 'rotor', 'aviation', 'fly', 'aircraft', 'pilot', 'sky', '🚁'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#0F172A', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Main rotor blades -->
          <line x1="3" y1="6" x2="29" y2="6" />
          <line x1="16" y1="6" x2="16" y2="10" />
          <!-- Cabin -->
          <path d="M7 17c0-4 4-7 9-7h4c2 0 4 3 4 7s-2 6-6 6H12c-3 0-5-2-5-6z" />
          <line x1="16" y1="10" x2="16" y2="17" />
          <!-- Tail boom and rotor -->
          <line x1="7" y1="16" x2="2" y2="14" />
          <line x1="2" y1="11" x2="2" y2="17" />
          <!-- Landing skids -->
          <line x1="7" y1="27" x2="25" y2="27" />
          <line x1="11" y1="23" x2="11" y2="27" />
          <line x1="20" y1="23" x2="20" y2="27" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Main Top Rotor Blade -->
        <line x1="3" y1="5.5" x2="29" y2="5.5" stroke="#475569" stroke-width="2" stroke-linecap="round" />
        <line x1="16" y1="5.5" x2="16" y2="9.5" stroke="#0F172A" stroke-width="2.5" />
        <!-- Tail Boom & Tail Rotor -->
        <path d="M8 16.5l-6-2.5v-3" stroke="${c.secondary}" stroke-width="2" stroke-linecap="round" fill="none" />
        <line x1="2" y1="10" x2="2" y2="16" stroke="#EF4444" stroke-width="2" stroke-linecap="round" />
        <!-- Landing Gear Skids -->
        <line x1="7" y1="27" x2="25" y2="27" stroke="#334155" stroke-width="2" stroke-linecap="round" />
        <line x1="11" y1="23" x2="11" y2="27" stroke="#334155" stroke-width="1.8" />
        <line x1="20" y1="23" x2="20" y2="27" stroke="#334155" stroke-width="1.8" />
        <!-- Cockpit & Cabin (Blue) -->
        <path d="M7 17.5c0-4.5 4-8 9-8h4.5c2.5 0 4.5 3 4.5 7s-2 6.5-6 6.5H12c-3 0-5-2-5-5.5z" fill="${c.primary}" stroke="#1E40AF" stroke-width="1.2" />
        <!-- Curved Glass Windshield -->
        <path d="M17 10.5h3.5c2 0 3.5 2 3.5 5.5h-7v-5.5z" fill="#38BDF8" opacity="0.85" />
      </g>`;
    },
  },
  {
    id: 'steam-locomotive',
    char: '🚂',
    name: 'Steam Locomotive',
    unicodeHex: 'U+1F682',
    category: 'sports-travel',
    tags: ['steam locomotive', 'train', 'steam', 'engine', 'railway', 'tracks', 'choo choo', 'vintage', 'rail', '🚂'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#1E293B', fillSecondary: '#EF4444', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Boiler and Cab -->
          <rect x="3" y="11" width="16" height="10" rx="2" />
          <rect x="18" y="7" width="10" height="14" rx="1.5" />
          <!-- Chimney / Smokestack -->
          <polygon points="5,11 5,6 9,6 9,11" />
          <circle cx="7" cy="24" r="3" />
          <circle cx="14" cy="24" r="3" />
          <circle cx="22" cy="24" r="3" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Steam Puffs -->
        <circle cx="7" cy="3" r="1.8" fill="#CBD5E1" opacity="0.7" />
        <circle cx="10" cy="2" r="1.5" fill="#CBD5E1" opacity="0.5" />
        <!-- Smokestack Funnel -->
        <polygon points="5.5,11 5,6 9.5,6 9,11" fill="${c.secondary}" stroke="#991B1B" stroke-width="0.8" />
        <!-- Main Horizontal Boiler Barrel -->
        <rect x="3" y="11" width="16" height="10" rx="2" fill="${c.primary}" stroke="#0F172A" stroke-width="1.2" />
        <!-- Cowcatcher Pilot Grill on Front -->
        <polygon points="3,21 0.5,24 3,24" fill="#64748B" />
        <!-- Cab Driver Chamber -->
        <rect x="18" y="7" width="10.5" height="14" rx="1.5" fill="${c.secondary}" stroke="#991B1B" stroke-width="1.2" />
        <rect x="20" y="9" width="6" height="4.5" rx="0.5" fill="#38BDF8" />
        <!-- Drive Wheels -->
        <circle cx="7" cy="24" r="3.2" fill="#0F172A" stroke="#FBBF24" stroke-width="1" />
        <circle cx="14" cy="24" r="3.2" fill="#0F172A" stroke="#FBBF24" stroke-width="1" />
        <circle cx="23" cy="24" r="3.5" fill="#0F172A" stroke="#FBBF24" stroke-width="1.2" />
        <line x1="7" y1="24" x2="23" y2="24" stroke="#94A3B8" stroke-width="1.2" />
      </g>`;
    },
  },
  {
    id: 'railway-car',
    char: '🚃',
    name: 'Railway Car',
    unicodeHex: 'U+1F683',
    category: 'sports-travel',
    tags: ['railway car', 'train', 'carriage', 'coach', 'transit', 'commute', 'tram', 'rail', 'passenger', '🚃'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#22C55E', fillSecondary: '#F8FAFC', stroke: '#15803D' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="3" y="9" width="26" height="14" rx="2" />
          <rect x="6" y="12" width="4" height="4" rx="0.5" />
          <rect x="14" y="12" width="4" height="4" rx="0.5" />
          <rect x="22" y="12" width="4" height="4" rx="0.5" />
          <!-- Wheels -->
          <circle cx="8" cy="25" r="2.5" />
          <circle cx="24" cy="25" r="2.5" />
          <!-- Pantograph on top -->
          <path d="M12 9l4-4 4 4" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Top Pantograph Electric Link -->
        <path d="M11 9l5-4.5 5 4.5" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" fill="none" />
        <!-- Carriage Body -->
        <rect x="3" y="9" width="26" height="14" rx="2.5" fill="${c.primary}" stroke="#15803D" stroke-width="1.2" />
        <!-- Windows Row -->
        <rect x="6" y="12" width="4.5" height="4.5" rx="0.8" fill="${c.secondary}" />
        <rect x="13.7" y="12" width="4.5" height="4.5" rx="0.8" fill="${c.secondary}" />
        <rect x="21.5" y="12" width="4.5" height="4.5" rx="0.8" fill="${c.secondary}" />
        <!-- Accent stripe along bottom -->
        <line x1="3" y1="19.5" x2="29" y2="19.5" stroke="#FBBF24" stroke-width="1.5" />
        <!-- Steel Track Wheels -->
        <circle cx="8" cy="25" r="2.5" fill="#0F172A" stroke="#94A3B8" stroke-width="1" />
        <circle cx="24" cy="25" r="2.5" fill="#0F172A" stroke="#94A3B8" stroke-width="1" />
      </g>`;
    },
  },
  {
    id: 'high-speed-train',
    char: '🚄',
    name: 'High-Speed Train',
    unicodeHex: 'U+1F684',
    category: 'sports-travel',
    tags: ['high-speed train', 'shinkansen', 'bullet train', 'rail', 'fast', 'express', 'speed', 'transit', 'travel', '🚄'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F8FAFC', fillSecondary: '#2563EB', fillAccent: '#38BDF8', stroke: '#475569' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-hs-train-clip-${opts.style}`;

      const bodyPath = 'M3.2 11.2 C3.2 9.4 4.6 8.2 6.6 8.2 H16.8 C21.2 8.2 25.4 10.6 28.4 15.2 C29.5 16.9 29.8 18.6 29.0 19.8 C28.4 20.6 27.2 21.0 25.8 21.0 H3.2 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${bodyPath}" />
          <path d="M19.2 9.2 L23.5 10.6 L26.2 14.0 H20.2 C19.4 14.0 19.0 13.4 19.0 12.6 V9.2 Z" stroke-width="${fine}" />
          <path d="M3.4 16.4 H29.1" stroke-width="${fine}" />
          <rect x="5.4" y="11.2" width="4.2" height="2.8" rx="0.6" stroke-width="${fine}" />
          <rect x="11.4" y="11.2" width="4.8" height="2.8" rx="0.6" stroke-width="${fine}" />
          <circle cx="8.2" cy="23.2" r="2.0" />
          <circle cx="21.4" cy="23.2" r="2.0" />
          <line x1="2.2" y1="25.5" x2="29.8" y2="25.5" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <defs>
            <clipPath id="${clipId}">
              <path d="${bodyPath}" />
            </clipPath>
          </defs>
          <path d="${bodyPath}" fill="${c.primary}" />
          <g clip-path="url(#${clipId})">
            <path d="M19.0 9.4 L24.5 10.8 L26.6 14.0 H19.2 Z" fill="#FFFFFF" />
            <rect x="5.4" y="11.2" width="4.2" height="2.8" rx="0.6" fill="#FFFFFF" />
            <rect x="11.4" y="11.2" width="4.8" height="2.8" rx="0.6" fill="#FFFFFF" />
            <line x1="3.0" y1="17.0" x2="29.5" y2="17.0" stroke="#FFFFFF" stroke-width="1.3" />
          </g>
          <circle cx="8.2" cy="23.2" r="2.0" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.7" />
          <circle cx="21.4" cy="23.2" r="2.0" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.7" />
          <line x1="2.2" y1="25.5" x2="29.8" y2="25.5" stroke="${c.primary}" stroke-width="1.6" />
        </g>`;
      }

      const noseFill = isDuotone ? c.primary : c.primary;
      const stripeFill = isDuotone ? c.stroke : c.secondary;
      const winFill = isDuotone ? c.secondary : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${bodyPath}" />
          </clipPath>
        </defs>

        <!-- Rail Track Bed & Wheel Bogies -->
        <line x1="2.0" y1="25.5" x2="30.0" y2="25.5" stroke="#64748B" stroke-width="1.8" />
        <rect x="5.2" y="20.4" width="6.2" height="3.2" rx="1.0" fill="#334155" />
        <rect x="18.2" y="20.4" width="6.2" height="3.2" rx="1.0" fill="#334155" />
        <circle cx="8.2" cy="23.2" r="2.0" fill="#0F172A" stroke="#94A3B8" stroke-width="0.75" />
        <circle cx="21.4" cy="23.2" r="2.0" fill="#0F172A" stroke="#94A3B8" stroke-width="0.75" />

        <!-- Streamlined Shinkansen Train Shell -->
        <path d="${bodyPath}" fill="${noseFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Lower Aero Belly Shadow -->
          <rect x="3" y="19.2" width="27" height="2.2" fill="#CBD5E1" opacity="0.65" />
          <!-- Signature Blue Speed Streak -->
          <path d="M3.0 15.8 H29.5 V18.5 H3.0 Z" fill="${stripeFill}" />
          <!-- Wrap-around Dark Cockpit Glass & Side Passenger Windows -->
          <path d="M19.0 9.4 L24.6 10.6 L26.6 14.0 H19.2 C18.8 14.0 18.6 13.6 18.6 13.0 Z" fill="#0F172A" />
          <path d="M19.6 10.4 L23.4 11.2 L24.8 13.2 H19.6 Z" fill="${winFill}" opacity="0.55" />
          <rect x="5.4" y="11.2" width="4.2" height="2.8" rx="0.6" fill="${winFill}" stroke="#0284C7" stroke-width="0.5" />
          <rect x="11.4" y="11.2" width="4.8" height="2.8" rx="0.6" fill="${winFill}" stroke="#0284C7" stroke-width="0.5" />
          <!-- Nose Headlight -->
          <ellipse cx="27.8" cy="17.1" rx="1.1" ry="0.75" fill="#FEF08A" />
        </g>
        <path d="${bodyPath}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />
      </g>`;
    },
  },
  {
    id: 'bullet-train',
    char: '🚅',
    name: 'Bullet Train',
    unicodeHex: 'U+1F685',
    category: 'sports-travel',
    tags: ['bullet train', 'shinkansen', 'japan', 'speed', 'express', 'fast', 'railway', 'nose', 'transit', '🚅'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F8FAFC', fillSecondary: '#1D4ED8', fillAccent: '#38BDF8', stroke: '#475569' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-bullet-clip-${opts.style}`;

      // Side-profile Shinkansen long duck-bill bullet nose facing left
      const bodyPath = 'M29.0 9.6 H16.2 C13.2 9.6 10.8 11.2 8.2 13.8 C5.6 16.4 3.0 17.8 2.6 19.6 C2.3 20.8 3.2 21.8 4.8 21.8 H29.0 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${bodyPath}" />
          <!-- Wrap-around Cockpit & Passenger Windows -->
          <path d="M13.2 10.6 L8.6 14.0 H14.0 C14.6 14.0 15.0 13.5 15.0 12.8 V10.6 Z" stroke-width="${fine}" />
          <rect x="17.2" y="11.6" width="4.4" height="2.8" rx="0.6" stroke-width="${fine}" />
          <rect x="23.2" y="11.6" width="4.4" height="2.8" rx="0.6" stroke-width="${fine}" />
          <!-- Speed Stripe -->
          <path d="M3.2 18.2 H29.0" stroke-width="${fine}" />
          <!-- Wheels & Rail Track -->
          <circle cx="12.2" cy="23.4" r="1.8" />
          <circle cx="24.2" cy="23.4" r="1.8" />
          <line x1="2.0" y1="25.4" x2="30.0" y2="25.4" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <defs>
            <clipPath id="${clipId}">
              <path d="${bodyPath}" />
            </clipPath>
          </defs>
          <path d="${bodyPath}" fill="${c.primary}" />
          <g clip-path="url(#${clipId})">
            <path d="M13.2 10.6 L8.4 14.0 H14.2 V10.6 Z" fill="#FFFFFF" />
            <rect x="17.2" y="11.6" width="4.4" height="2.8" rx="0.6" fill="#FFFFFF" />
            <rect x="23.2" y="11.6" width="4.4" height="2.8" rx="0.6" fill="#FFFFFF" />
            <line x1="2.4" y1="18.2" x2="29.4" y2="18.2" stroke="#FFFFFF" stroke-width="1.3" />
          </g>
          <circle cx="12.2" cy="23.4" r="1.8" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.65" />
          <circle cx="24.2" cy="23.4" r="1.8" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.65" />
          <line x1="2.0" y1="25.4" x2="30.0" y2="25.4" stroke="${c.primary}" stroke-width="1.6" />
        </g>`;
      }

      const trainWhite = c.primary;
      const stripeBlue = isDuotone ? c.stroke : c.secondary;
      const winBlue = isDuotone ? c.secondary : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${bodyPath}" />
          </clipPath>
        </defs>

        <!-- Rail Track & Recessed Bogie Wheels -->
        <line x1="1.8" y1="25.4" x2="30.2" y2="25.4" stroke="#64748B" stroke-width="1.8" />
        <rect x="9.6" y="21.0" width="5.2" height="2.6" rx="0.8" fill="#334155" />
        <rect x="21.6" y="21.0" width="5.2" height="2.6" rx="0.8" fill="#334155" />
        <circle cx="12.2" cy="23.4" r="1.8" fill="#0F172A" stroke="#94A3B8" stroke-width="0.7" />
        <circle cx="24.2" cy="23.4" r="1.8" fill="#0F172A" stroke="#94A3B8" stroke-width="0.7" />

        <!-- Aerodynamic Shinkansen Bullet Nose Body -->
        <path d="${bodyPath}" fill="${trainWhite}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Royal Blue Lower Speed Band & Aero Belly -->
          <rect x="2" y="16.8" width="27.5" height="2.4" fill="${stripeBlue}" />
          <rect x="2" y="19.2" width="27.5" height="2.8" fill="#CBD5E1" opacity="0.65" />
          <!-- Sloped Cockpit Glass & Passenger Windows -->
          <path d="M13.6 10.6 L8.4 14.0 H14.4 C14.9 14.0 15.2 13.6 15.2 13.0 V10.6 Z" fill="#0F172A" />
          <path d="M13.2 11.4 L10.0 13.4 H14.4 V11.4 Z" fill="${winBlue}" opacity="0.55" />
          <rect x="17.2" y="11.6" width="4.4" height="2.8" rx="0.6" fill="${winBlue}" stroke="#0284C7" stroke-width="0.5" />
          <rect x="23.2" y="11.6" width="4.4" height="2.8" rx="0.6" fill="${winBlue}" stroke="#0284C7" stroke-width="0.5" />
          <!-- Nose Headlight -->
          <ellipse cx="4.8" cy="18.0" rx="1.1" ry="0.75" fill="#FEF08A" />
        </g>
        <path d="${bodyPath}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />
      </g>`;
    },
  },
  {
    id: 'train',
    char: '🚆',
    name: 'Train',
    unicodeHex: 'U+1F686',
    category: 'sports-travel',
    tags: ['train', 'oncoming train', 'locomotive', 'rail', 'subway', 'front', 'transit', 'commuter', 'tracks', '🚆'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#F8FAFC', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M7 6c0-2 2-3 9-3s9 1 9 3v17c0 2-2 3-3 3H10c-2 0-3-1-3-3V6z" />
          <rect x="9" y="7" width="14" height="7" rx="1" />
          <circle cx="11" cy="20" r="1.5" />
          <circle cx="21" cy="20" r="1.5" />
          <line x1="5" y1="29" x2="27" y2="29" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Oncoming Front Train Cab Body -->
        <path d="M7 6c0-2 2-3 9-3s9 1 9 3v17c0 2-2 3-3 3H10c-2 0-3-1-3-3V6z" fill="${c.primary}" stroke="#1E40AF" stroke-width="1.2" />
        <!-- Front Big Windshield Glass Window -->
        <rect x="9" y="7" width="14" height="7.5" rx="1.5" fill="#38BDF8" stroke="#0284C7" stroke-width="0.8" />
        <!-- Dual Twin Headlights -->
        <circle cx="11" cy="20" r="1.8" fill="#FBBF24" stroke="#D97706" stroke-width="0.6" />
        <circle cx="21" cy="20" r="1.8" fill="#FBBF24" stroke="#D97706" stroke-width="0.6" />
        <!-- Front Bumper Plate -->
        <rect x="10" y="24" width="12" height="2" rx="0.5" fill="#0F172A" />
        <!-- Track Rails in Perspective -->
        <line x1="8" y1="26" x2="4" y2="30" stroke="#64748B" stroke-width="2" stroke-linecap="round" />
        <line x1="24" y1="26" x2="28" y2="30" stroke="#64748B" stroke-width="2" stroke-linecap="round" />
        <line x1="6" y1="29" x2="26" y2="29" stroke="#94A3B8" stroke-width="1.5" />
      </g>`;
    },
  },
  {
    id: 'metro',
    char: '🚇',
    name: 'Metro',
    unicodeHex: 'U+1F687',
    category: 'sports-travel',
    tags: ['metro', 'subway', 'underground', 'tube', 'transit', 'station', 'train', 'commute', 'urban', 'tunnel', '🚇'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#EF4444',
        fillSecondary: '#F8FAFC',
        fillAccent: '#FACC15',
        stroke: '#0F172A',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const trainBody = 'M9.2 10.6 C9.2 8.2 11.4 7.2 16.0 7.2 C20.6 7.2 22.8 8.2 22.8 10.6 V21.2 C22.8 22.3 21.8 23.2 20.6 23.2 H11.4 C10.2 23.2 9.2 22.3 9.2 21.2 Z';

      if (isOutline) {
        const fine = Math.max(0.75, sw * 0.62);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <clipPath id="wimoji-metro-outline-clip">
            <circle cx="16" cy="16" r="13" />
          </clipPath>
          <g clip-path="url(#wimoji-metro-outline-clip)">
            <path d="${trainBody}" />
            <rect x="11.0" y="11.2" width="10.0" height="5.0" rx="1.1" stroke-width="${fine}" />
            <line x1="12.6" y1="9.2" x2="19.4" y2="9.2" stroke-width="${fine}" />
            <circle cx="11.8" cy="19.8" r="1.2" stroke-width="${fine}" />
            <circle cx="20.2" cy="19.8" r="1.2" stroke-width="${fine}" />
            <path d="M11.6 23.2 L8.2 29.0 M20.4 23.2 L23.8 29.0" stroke-width="${fine}" />
            <path d="M9.6 25.4 H22.4 M8.4 27.6 H23.6" stroke-width="${fine}" />
          </g>
          <circle cx="16" cy="16" r="13" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <clipPath id="wimoji-metro-sil-clip">
            <circle cx="16" cy="16" r="13" />
          </clipPath>
          <circle cx="16" cy="16" r="13" fill="${c.primary}" />
          <g clip-path="url(#wimoji-metro-sil-clip)">
            <path d="${trainBody}" fill="#FFFFFF" />
            <rect x="11.0" y="11.2" width="10.0" height="5.0" rx="1.1" fill="${c.primary}" />
            <rect x="12.6" y="8.5" width="6.8" height="1.5" rx="0.5" fill="${c.primary}" />
            <circle cx="11.8" cy="19.8" r="1.3" fill="${c.primary}" />
            <circle cx="20.2" cy="19.8" r="1.3" fill="${c.primary}" />
            <path d="M11.6 23.2 L8.2 29.0 M20.4 23.2 L23.8 29.0 M9.6 25.6 H22.4 M8.4 27.8 H23.6" stroke="#FFFFFF" stroke-width="1.1" fill="none" />
          </g>
        </g>`;
      }

      const tunnelBlack = isDuotone ? c.stroke : '#0F172A';
      const tunnelRim = isDuotone ? c.stroke : '#334155';
      const cabColor = c.primary;
      const cabAccent = isDuotone ? c.secondary : '#F8FAFC';
      const lightColor = isDuotone ? c.secondary : '#FACC15';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-metro-clip">
            <circle cx="16" cy="16" r="13" />
          </clipPath>
        </defs>

        <!-- Outer Black Tunnel Circle -->
        <circle cx="16" cy="16" r="13" fill="${tunnelBlack}" fill-opacity="${isDuotone ? '0.92' : '1'}" />

        <g clip-path="url(#wimoji-metro-clip)">
          <!-- Subtle Tunnel Arch Depth Shading -->
          <circle cx="16" cy="16" r="12.3" fill="none" stroke="${tunnelRim}" stroke-width="1.3" opacity="0.65" />
          <path d="M5.5 23.5 C5.5 11.5 9.5 5.2 16.0 5.2 C22.5 5.2 26.5 11.5 26.5 23.5" fill="none" stroke="#1E293B" stroke-width="1.4" opacity="0.8" />

          <!-- Track Bed & Perspective Rails inside Black Circle -->
          <path d="M9.6 25.4 H22.4 M8.2 27.6 H23.8" stroke="#475569" stroke-width="1.1" />
          <path d="M11.6 23.2 L8.2 29.0 M20.4 23.2 L23.8 29.0" stroke="#94A3B8" stroke-width="1.35" />

          <!-- Oncoming Metro Train Cab -->
          <path d="${trainBody}" fill="${cabColor}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="#991B1B" stroke-width="0.9" />
          <!-- Upper Metallic Trim Band -->
          <path d="M9.5 17.6 H22.5 V20.8 C22.5 22.0 21.7 22.8 20.5 22.8 H11.5 C10.3 22.8 9.5 22.0 9.5 20.8 Z" fill="${cabAccent}" opacity="${isDuotone ? '0.85' : '0.95'}" />

          <!-- Destination Indicator Strip -->
          <rect x="12.4" y="8.4" width="7.2" height="1.7" rx="0.5" fill="#0F172A" />
          <rect x="13.4" y="8.9" width="5.2" height="0.7" rx="0.3" fill="${lightColor}" />

          <!-- Front Windshield Glass -->
          <rect x="10.8" y="11.0" width="10.4" height="5.2" rx="1.1" fill="#1E293B" stroke="#0F172A" stroke-width="0.7" />
          <path d="M11.6 15.2 L14.4 11.6 H16.4 L13.6 15.2 Z" fill="#38BDF8" opacity="0.35" />

          <!-- Twin Glowing Headlights & Center Grille -->
          <circle cx="11.8" cy="19.9" r="1.4" fill="${lightColor}" stroke="#D97706" stroke-width="0.55" />
          <circle cx="20.2" cy="19.9" r="1.4" fill="${lightColor}" stroke="#D97706" stroke-width="0.55" />
          <rect x="14.2" y="19.0" width="3.6" height="1.9" rx="0.4" fill="#334155" />
        </g>
      </g>`;
    },
  },
  {
    id: 'light-rail',
    char: '🚈',
    name: 'Light Rail',
    unicodeHex: 'U+1F688',
    category: 'sports-travel',
    tags: ['light rail', 'tram', 'train', 'transit', 'commuter', 'railway', 'green', 'urban', 'electric', '🚈'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#10B981', fillSecondary: '#F8FAFC', fillAccent: '#38BDF8', stroke: '#047857' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-lightrail-clip-${opts.style}`;

      // Side-profile light rail coach facing left (no longer oncoming) with sloped cab & roof pantograph
      const bodyPath = 'M29.0 9.6 H10.2 C8.4 9.6 7.0 10.6 5.8 12.6 L3.4 16.8 C3.0 17.6 2.8 18.4 2.8 19.4 V21.4 C2.8 22.0 3.3 22.4 4.0 22.4 H29.0 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Overhead Power Wire & Diamond Pantograph -->
          <line x1="2.0" y1="4.8" x2="30.0" y2="4.8" stroke-width="${fine}" />
          <path d="M15.8 9.6 L19.4 7.2 L16.2 4.8 L21.4 4.8 L18.0 7.2 L21.4 9.6" stroke-width="${fine}" />
          <!-- Side-Profile Coach Shell -->
          <path d="${bodyPath}" />
          <!-- Sloped Windshield, Doors & Windows -->
          <path d="M9.6 11.4 L6.4 16.2 H10.4 V11.4 Z" stroke-width="${fine}" />
          <rect x="12.2" y="11.6" width="4.4" height="4.4" rx="0.6" stroke-width="${fine}" />
          <rect x="18.2" y="11.6" width="3.8" height="9.4" rx="0.5" stroke-width="${fine}" />
          <rect x="23.6" y="11.6" width="4.0" height="4.4" rx="0.6" stroke-width="${fine}" />
          <!-- Bogie Wheels & Steel Rail -->
          <circle cx="9.6" cy="23.6" r="1.8" />
          <circle cx="24.2" cy="23.6" r="1.8" />
          <line x1="2.0" y1="25.6" x2="30.0" y2="25.6" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <defs>
            <clipPath id="${clipId}">
              <path d="${bodyPath}" />
            </clipPath>
          </defs>
          <line x1="2.0" y1="4.8" x2="30.0" y2="4.8" stroke="${c.primary}" stroke-width="1.2" />
          <path d="M16.2 9.6 L19.6 7.2 L16.4 4.8 M21.2 9.6 L17.8 7.2 L21.0 4.8" fill="none" stroke="${c.primary}" stroke-width="1.15" />
          <path d="${bodyPath}" fill="${c.primary}" />
          <g clip-path="url(#${clipId})">
            <path d="M9.6 11.4 L6.2 16.2 H10.4 V11.4 Z" fill="#FFFFFF" />
            <rect x="12.2" y="11.6" width="4.4" height="4.4" rx="0.6" fill="#FFFFFF" />
            <rect x="18.2" y="11.6" width="3.8" height="8.2" rx="0.5" fill="#FFFFFF" />
            <rect x="23.6" y="11.6" width="4.0" height="4.4" rx="0.6" fill="#FFFFFF" />
          </g>
          <circle cx="9.6" cy="23.6" r="1.8" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.65" />
          <circle cx="24.2" cy="23.6" r="1.8" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.65" />
          <line x1="2.0" y1="25.6" x2="30.0" y2="25.6" stroke="${c.primary}" stroke-width="1.6" />
        </g>`;
      }

      const greenSkirt = c.primary;
      const upperWhite = isDuotone ? c.secondary : c.secondary;
      const glassFill = isDuotone ? c.stroke : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${bodyPath}" />
          </clipPath>
        </defs>

        <!-- Overhead Catenary Wire & Roof Pantograph -->
        <line x1="2.0" y1="4.8" x2="30.0" y2="4.8" stroke="#64748B" stroke-width="1.2" />
        <path d="M16.0 9.6 L19.6 7.2 L16.4 4.8 H21.0 L17.8 7.2 L21.2 9.6" fill="none" stroke="#475569" stroke-width="1.15" />

        <!-- Steel Rail Track & Bogie Wheels -->
        <line x1="1.8" y1="25.6" x2="30.2" y2="25.6" stroke="#64748B" stroke-width="1.8" />
        <rect x="7.0" y="21.4" width="5.2" height="2.6" rx="0.8" fill="#334155" />
        <rect x="21.6" y="21.4" width="5.2" height="2.6" rx="0.8" fill="#334155" />
        <circle cx="9.6" cy="23.6" r="1.8" fill="#0F172A" stroke="#94A3B8" stroke-width="0.7" />
        <circle cx="24.2" cy="23.6" r="1.8" fill="#0F172A" stroke="#94A3B8" stroke-width="0.7" />

        <!-- Side-Profile Light Rail Coach Body -->
        <path d="${bodyPath}" fill="${greenSkirt}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Crisp White Upper Body Band -->
          <rect x="2" y="9.6" width="27.5" height="7.6" fill="${upperWhite}" />
          <!-- Sloped Cab Windshield & Panoramic Windows -->
          <path d="M9.8 11.4 L6.0 16.2 H10.4 V11.4 Z" fill="#0F172A" />
          <path d="M9.4 12.2 L6.9 15.4 H9.8 V12.2 Z" fill="${glassFill}" opacity="0.65" />
          <rect x="12.2" y="11.6" width="4.4" height="4.4" rx="0.6" fill="${glassFill}" stroke="#0284C7" stroke-width="0.5" />
          <rect x="23.6" y="11.6" width="4.0" height="4.4" rx="0.6" fill="${glassFill}" stroke="#0284C7" stroke-width="0.5" />
          <!-- Full-Height Boarding Door -->
          <rect x="18.2" y="11.4" width="3.8" height="10.4" rx="0.5" fill="#E2E8F0" stroke="#64748B" stroke-width="0.6" />
          <rect x="19.0" y="12.2" width="2.2" height="3.8" rx="0.3" fill="${glassFill}" />
          <!-- Nose Headlight -->
          <ellipse cx="4.2" cy="18.8" rx="1.1" ry="0.75" fill="#FEF08A" />
        </g>
        <path d="${bodyPath}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />
      </g>`;
    },
  },
  {
    id: 'station',
    char: '🚉',
    name: 'Station',
    unicodeHex: 'U+1F689',
    category: 'objects-places',
    tags: ['station', 'train station', 'platform', 'railway', 'terminal', 'commute', 'transit', 'stop', 'track', '🚉'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#94A3B8', fillAccent: '#FBBF24', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.56);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Oncoming train base (matching 🚆) docked on the left track beside the station platform
      const cabPath = 'M4.2 12.2 C4.2 10.4 5.8 9.6 10.0 9.6 C14.2 9.6 15.8 10.4 15.8 12.2 V22.4 C15.8 23.6 14.9 24.4 13.7 24.4 H6.3 C5.1 24.4 4.2 23.6 4.2 22.4 Z';
      const canopyPath = 'M14.2 7.2 L28.8 4.4 L29.6 6.8 L14.8 9.0 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Station Canopy Roof & Hanging Clock/Sign -->
          <path d="${canopyPath}" />
          <line x1="19.2" y1="8.4" x2="19.2" y2="10.4" stroke-width="${fine}" />
          <circle cx="19.2" cy="11.8" r="1.4" stroke-width="${fine}" />
          <!-- Station Terminal Pillar & Platform Edge -->
          <path d="M23.5 7.9 V24.4 M28.2 7.1 V24.4" />
          <rect x="25.0" y="10.6" width="2.2" height="3.2" rx="0.3" stroke-width="${fine}" />
          <path d="M16.2 24.4 H29.5 V28.8 H16.2 Z" />
          <!-- Oncoming Train Cab (🚆 base) & Tracks -->
          <path d="${cabPath}" />
          <rect x="5.8" y="12.2" width="8.4" height="4.4" rx="0.9" stroke-width="${fine}" />
          <circle cx="6.8" cy="20.4" r="1.1" stroke-width="${fine}" />
          <circle cx="13.2" cy="20.4" r="1.1" stroke-width="${fine}" />
          <line x1="6.4" y1="24.4" x2="3.6" y2="29" stroke-width="${fine}" />
          <line x1="13.6" y1="24.4" x2="16.4" y2="29" stroke-width="${fine}" />
          <line x1="4.8" y1="27.2" x2="15.2" y2="27.2" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <!-- Station Canopy, Pillar & Raised Platform -->
          <path d="${canopyPath}" fill="${c.primary}" />
          <line x1="19.2" y1="8.2" x2="19.2" y2="10.4" stroke="${c.primary}" stroke-width="1.0" />
          <circle cx="19.2" cy="11.8" r="1.5" fill="${c.primary}" />
          <circle cx="19.2" cy="11.8" r="0.7" fill="#FFFFFF" />
          <rect x="23.2" y="7.5" width="5.8" height="17.0" fill="${c.primary}" />
          <rect x="24.8" y="10.4" width="2.6" height="3.6" rx="0.4" fill="#FFFFFF" />
          <rect x="16.2" y="24.4" width="13.4" height="4.4" rx="0.6" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.7" />
          <!-- Oncoming Train Cab (🚆 base) -->
          <path d="${cabPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.7" />
          <rect x="5.8" y="12.2" width="8.4" height="4.4" rx="0.9" fill="#FFFFFF" />
          <circle cx="6.8" cy="20.4" r="1.15" fill="#FFFFFF" />
          <circle cx="13.2" cy="20.4" r="1.15" fill="#FFFFFF" />
          <line x1="6.4" y1="24.4" x2="3.6" y2="29" stroke="${c.primary}" stroke-width="1.6" />
          <line x1="13.6" y1="24.4" x2="16.4" y2="29" stroke="${c.primary}" stroke-width="1.6" />
          <line x1="4.8" y1="27.2" x2="15.2" y2="27.2" stroke="${c.primary}" stroke-width="1.2" />
        </g>`;
      }

      const cabFill = c.primary;
      const cabStroke = isDuotone ? c.stroke : '#1E40AF';
      const terminalFill = isDuotone ? c.secondary : '#475569';
      const canopyFill = isDuotone ? c.stroke : '#0F766E';
      const platformFill = isDuotone ? c.secondary : '#CBD5E1';
      const safetyCol = isDuotone ? c.primary : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Station Terminal Building & Support Pillar -->
        <rect x="23.0" y="7.4" width="6.2" height="17.2" fill="${terminalFill}" stroke="#1E293B" stroke-width="0.75" />
        <rect x="24.6" y="10.2" width="3.0" height="4.0" rx="0.4" fill="#FEF08A" />
        <rect x="24.6" y="16.8" width="3.0" height="7.4" fill="#0F172A" />
        <line x1="20.4" y1="8.2" x2="20.4" y2="24.4" stroke="#64748B" stroke-width="1.4" />

        <!-- Hanging Station Clock -->
        <line x1="18.2" y1="8.4" x2="18.2" y2="10.4" stroke="#334155" stroke-width="0.9" />
        <circle cx="18.2" cy="11.8" r="1.5" fill="#FFFFFF" stroke="#334155" stroke-width="0.75" />
        <path d="M18.2 11.0 V11.9 L18.8 12.2" fill="none" stroke="#0F172A" stroke-width="0.6" />

        <!-- Slanted Station Canopy Roof -->
        <path d="${canopyPath}" fill="${canopyFill}" stroke="#0F172A" stroke-width="0.7" />

        <!-- Raised Concrete Platform & Yellow Safety Strip -->
        <rect x="16.0" y="24.4" width="13.6" height="4.4" rx="0.6" fill="${platformFill}" stroke="#64748B" stroke-width="0.75" />
        <rect x="16.2" y="24.5" width="13.2" height="1.2" fill="${safetyCol}" />

        <!-- Perspective Railway Track -->
        <line x1="6.4" y1="24.4" x2="3.4" y2="29.0" stroke="#64748B" stroke-width="1.7" />
        <line x1="13.6" y1="24.4" x2="16.6" y2="29.0" stroke="#64748B" stroke-width="1.7" />
        <line x1="5.0" y1="26.4" x2="15.0" y2="26.4" stroke="#94A3B8" stroke-width="1.1" />
        <line x1="4.0" y1="28.2" x2="16.0" y2="28.2" stroke="#94A3B8" stroke-width="1.2" />

        <!-- Oncoming Train Cab (🚆 Base) -->
        <path d="${cabPath}" fill="${cabFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${cabStroke}" stroke-width="0.95" />
        <rect x="5.8" y="12.0" width="8.4" height="4.6" rx="1.0" fill="#38BDF8" stroke="#0284C7" stroke-width="0.65" />
        <circle cx="6.8" cy="20.2" r="1.25" fill="${c.accent}" stroke="#D97706" stroke-width="0.5" />
        <circle cx="13.2" cy="20.2" r="1.25" fill="${c.accent}" stroke="#D97706" stroke-width="0.5" />
        <rect x="6.8" y="22.8" width="6.4" height="1.5" rx="0.4" fill="#0F172A" />
      </g>`;
    },
  },
  {
    id: 'tram',
    char: '🚊',
    name: 'Tram',
    unicodeHex: 'U+1F68A',
    category: 'sports-travel',
    tags: ['tram', 'streetcar', 'trolley', 'cable car', 'rail', 'transit', 'yellow', 'city', 'commute', '🚊'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#0F172A', stroke: '#B45309' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="7" y="5" width="18" height="20" rx="3" />
          <rect x="9" y="8" width="14" height="7" rx="1" />
          <circle cx="11" cy="19" r="1.5" />
          <circle cx="21" cy="19" r="1.5" />
          <path d="M13 5l3-3 3 3" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Overhead Trolley Pole -->
        <path d="M12 5l4-3 4 3" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" fill="none" />
        <!-- Yellow Tram Front -->
        <rect x="7" y="5" width="18" height="20" rx="3.5" fill="${c.primary}" stroke="#B45309" stroke-width="1.2" />
        <!-- Front Large Glass -->
        <rect x="9.5" y="8" width="13" height="7.5" rx="1.5" fill="#38BDF8" stroke="#0284C7" stroke-width="0.8" />
        <!-- Headlights -->
        <circle cx="11.5" cy="19" r="1.8" fill="#FEF08A" stroke="#B45309" stroke-width="0.6" />
        <circle cx="20.5" cy="19" r="1.8" fill="#FEF08A" stroke="#B45309" stroke-width="0.6" />
        <!-- Front Grille -->
        <line x1="14" y1="19" x2="18" y2="19" stroke="#78350F" stroke-width="1.5" stroke-linecap="round" />
        <!-- Street Tracks -->
        <line x1="5" y1="28" x2="27" y2="28" stroke="#64748B" stroke-width="2" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'tram-car',
    char: '🚋',
    name: 'Tram Car',
    unicodeHex: 'U+1F68B',
    category: 'sports-travel',
    tags: ['tram car', 'streetcar', 'trolley', 'carriage', 'city', 'transport', 'vintage', 'rail', '🚋'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#FEF08A', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="3" y="8" width="26" height="15" rx="2" />
          <rect x="6" y="11" width="5" height="5" rx="1" />
          <rect x="13.5" y="11" width="5" height="5" rx="1" />
          <rect x="21" y="11" width="5" height="5" rx="1" />
          <circle cx="8" cy="25" r="2.5" />
          <circle cx="24" cy="25" r="2.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Overhead Pole -->
        <line x1="16" y1="8" x2="20" y2="3" stroke="#64748B" stroke-width="2" stroke-linecap="round" />
        <!-- Vintage Tram Body (Red & Cream) -->
        <rect x="3" y="8" width="26" height="15" rx="2.5" fill="${c.primary}" stroke="#991B1B" stroke-width="1.2" />
        <rect x="3" y="17" width="26" height="6" fill="#F8FAFC" />
        <!-- Windows -->
        <rect x="6" y="10.5" width="5" height="5" rx="1" fill="#38BDF8" />
        <rect x="13.5" y="10.5" width="5" height="5" rx="1" fill="#38BDF8" />
        <rect x="21" y="10.5" width="5" height="5" rx="1" fill="#38BDF8" />
        <!-- Wheels -->
        <circle cx="8" cy="25" r="2.5" fill="#0F172A" />
        <circle cx="24" cy="25" r="2.5" fill="#0F172A" />
      </g>`;
    },
  },
  {
    id: 'bus',
    char: '🚌',
    name: 'Bus',
    unicodeHex: 'U+1F68C',
    category: 'sports-travel',
    tags: ['bus', 'city bus', 'public transit', 'commute', 'coach', 'passengers', 'stop', 'road', 'wheels', '🚌'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#EAB308',
        fillSecondary: '#0F172A',
        fillAccent: '#38BDF8',
        stroke: '#A16207',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-bus-clip-${opts.style}`;

      // Left-facing modern touring coach bus
      const coachBody =
        'M3.2 15.8 L4.4 10.6 C4.7 9.4 5.8 8.6 7.2 8.6 H26.6 C28.1 8.6 29.0 9.6 29.0 11.2 V21.8 C29.0 22.6 28.4 23.0 27.6 23.0 H26.3 A2.9 2.9 0 0 0 20.5 23.0 H11.5 A2.9 2.9 0 0 0 5.7 23.0 H4.2 C3.4 23.0 3.0 22.4 3.0 21.4 V17.4 C3.0 16.8 3.1 16.2 3.2 15.8 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Roof AC Pod -->
          <rect x="12.2" y="6.8" width="9.2" height="1.8" rx="0.7" stroke-width="${fine}" />
          <!-- Coach Shell -->
          <path d="${coachBody}" />
          <!-- Panoramic Front Windshield & Coach Windows Band -->
          <path d="M4.0 15.2 L5.1 10.4 H8.0 V15.2 Z" stroke-width="${fine}" />
          <rect x="9.6" y="10.4" width="3.8" height="4.8" rx="0.5" stroke-width="${fine}" />
          <rect x="14.4" y="10.4" width="4.0" height="4.8" rx="0.5" stroke-width="${fine}" />
          <rect x="19.4" y="10.4" width="4.0" height="4.8" rx="0.5" stroke-width="${fine}" />
          <rect x="24.4" y="10.4" width="3.4" height="4.8" rx="0.5" stroke-width="${fine}" />
          <!-- Underfloor Luggage Bay & Stripe -->
          <line x1="3.4" y1="17.5" x2="28.6" y2="17.5" stroke-width="${fine}" />
          <rect x="12.4" y="18.6" width="6.8" height="3.2" rx="0.4" stroke-width="${fine}" />
          <!-- Wheels -->
          <circle cx="8.6" cy="23.2" r="2.7" />
          <circle cx="8.6" cy="23.2" r="1.0" stroke-width="${fine}" />
          <circle cx="23.4" cy="23.2" r="2.7" />
          <circle cx="23.4" cy="23.2" r="1.0" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <rect x="12.2" y="6.8" width="9.2" height="1.8" rx="0.7" fill="${c.primary}" />
          <path d="${coachBody}" fill="${c.primary}" />
          <path d="M4.0 15.2 L5.1 10.4 H8.0 V15.2 Z" fill="#FFFFFF" />
          <rect x="9.6" y="10.4" width="18.2" height="4.8" rx="0.6" fill="#FFFFFF" />
          <line x1="13.8" y1="10.2" x2="13.8" y2="15.4" stroke="${c.primary}" stroke-width="1.0" />
          <line x1="18.8" y1="10.2" x2="18.8" y2="15.4" stroke="${c.primary}" stroke-width="1.0" />
          <line x1="23.8" y1="10.2" x2="23.8" y2="15.4" stroke="${c.primary}" stroke-width="1.0" />
          <line x1="3.4" y1="17.6" x2="28.6" y2="17.6" stroke="#FFFFFF" stroke-width="1.0" />
          <circle cx="8.6" cy="23.2" r="2.7" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <circle cx="8.6" cy="23.2" r="1.05" fill="#FFFFFF" />
          <circle cx="23.4" cy="23.2" r="2.7" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <circle cx="23.4" cy="23.2" r="1.05" fill="#FFFFFF" />
        </g>`;
      }

      const bodyCol = c.primary;
      const winCol = isDuotone ? c.secondary : c.accent;
      const stripeCol = isDuotone ? c.stroke : '#DC2626';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${coachBody}" />
          </clipPath>
        </defs>

        <!-- Roof AC Climate Unit -->
        <rect x="12.2" y="6.8" width="9.2" height="2.0" rx="0.7" fill="#E2E8F0" stroke="#64748B" stroke-width="0.7" />

        <!-- Coach Bus Body -->
        <path d="${coachBody}" fill="${bodyCol}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Continuous Dark Glass Window Strip Backing -->
          <rect x="9.0" y="10.0" width="19.6" height="5.6" rx="0.6" fill="#0F172A" />
          <!-- Lower Coach Livery Stripe & Rocker Skirt -->
          <rect x="2.8" y="16.8" width="26.5" height="1.4" fill="${stripeCol}" />
          <rect x="2.8" y="21.0" width="26.5" height="2.4" fill="#B45309" opacity="0.28" />
          <!-- Underfloor Luggage Bay Doors -->
          <rect x="12.2" y="18.7" width="3.5" height="2.6" fill="none" stroke="${c.stroke}" stroke-width="0.6" opacity="0.65" />
          <rect x="16.1" y="18.7" width="3.5" height="2.6" fill="none" stroke="${c.stroke}" stroke-width="0.6" opacity="0.65" />
          <!-- Headlight & Taillight -->
          <rect x="2.9" y="18.6" width="1.6" height="1.8" rx="0.4" fill="#FEF08A" />
          <rect x="27.6" y="18.6" width="1.4" height="1.8" rx="0.4" fill="#EF4444" />
        </g>
        <path d="${coachBody}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Panoramic Front Windshield & Tinted Passenger Windows -->
        <path d="M4.0 15.2 L5.1 10.4 H8.0 V15.2 Z" fill="${winCol}" stroke="#0F172A" stroke-width="0.7" />
        <rect x="9.5" y="10.4" width="3.8" height="4.8" rx="0.45" fill="${winCol}" />
        <rect x="14.3" y="10.4" width="4.0" height="4.8" rx="0.45" fill="${winCol}" />
        <rect x="19.3" y="10.4" width="4.0" height="4.8" rx="0.45" fill="${winCol}" />
        <rect x="24.3" y="10.4" width="3.4" height="4.8" rx="0.45" fill="${winCol}" />
        <!-- Front Mirror -->
        <rect x="2.2" y="11.4" width="1.2" height="2.6" rx="0.4" fill="#1E293B" />

        <!-- Tires & Alloy Wheels -->
        <circle cx="8.6" cy="23.2" r="2.7" fill="#1E293B" stroke="#0F172A" stroke-width="0.7" />
        <circle cx="8.6" cy="23.2" r="1.2" fill="#CBD5E1" />
        <circle cx="23.4" cy="23.2" r="2.7" fill="#1E293B" stroke="#0F172A" stroke-width="0.7" />
        <circle cx="23.4" cy="23.2" r="1.2" fill="#CBD5E1" />
      </g>`;
    },
  },
  {
    id: 'oncoming-bus',
    char: '🚍',
    name: 'Oncoming Bus',
    unicodeHex: 'U+1F68D',
    category: 'sports-travel',
    tags: ['oncoming bus', 'bus', 'front', 'coach', 'public transit', 'commute', 'headlights', 'windshield', 'road', 'transit', '🚍'],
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
      const clipId = `wimoji-onbus-clip-${opts.style}`;

      const coachFront = 'M6.0 9.0 C6.0 6.4 7.4 5.0 10.2 5.0 H21.8 C24.6 5.0 26.0 6.4 26.0 9.0 V22.4 C26.0 23.4 25.2 24.0 24.2 24.0 H7.8 C6.8 24.0 6.0 23.4 6.0 22.4 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Roof AC Pod -->
          <rect x="11.6" y="3.3" width="8.8" height="1.7" rx="0.6" stroke-width="${fine}" />
          <!-- Side Mirrors -->
          <path d="M5.8 9.2 H3.8 V13.6 H5.4" stroke-width="${fine}" />
          <path d="M26.2 9.2 H28.2 V13.6 H26.6" stroke-width="${fine}" />
          <!-- Coach Front Body -->
          <path d="${coachFront}" />
          <!-- Destination Header & Tall Coach Windshield -->
          <rect x="10.2" y="6.4" width="11.6" height="1.6" rx="0.4" stroke-width="${fine}" />
          <rect x="7.8" y="9.0" width="16.4" height="7.6" rx="1.2" stroke-width="${fine}" />
          <!-- Headlights, Grille & License Plate -->
          <circle cx="9.2" cy="19.6" r="1.35" stroke-width="${fine}" />
          <circle cx="22.8" cy="19.6" r="1.35" stroke-width="${fine}" />
          <path d="M12.4 19.2 H19.6 M12.4 20.8 H19.6" stroke-width="${fine}" />
          <!-- Tires -->
          <rect x="7.4" y="24.0" width="3.2" height="3.2" rx="0.8" />
          <rect x="21.4" y="24.0" width="3.2" height="3.2" rx="0.8" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <rect x="11.6" y="3.3" width="8.8" height="1.7" rx="0.6" fill="${c.primary}" />
          <rect x="3.5" y="9.0" width="2.2" height="4.5" rx="0.6" fill="${c.primary}" />
          <rect x="26.3" y="9.0" width="2.2" height="4.5" rx="0.6" fill="${c.primary}" />
          <rect x="7.4" y="23.4" width="3.4" height="4.0" rx="0.9" fill="${c.primary}" />
          <rect x="21.2" y="23.4" width="3.4" height="4.0" rx="0.9" fill="${c.primary}" />
          <path d="${coachFront}" fill="${c.primary}" />
          <rect x="10.2" y="6.4" width="11.6" height="1.5" rx="0.4" fill="#FFFFFF" />
          <rect x="7.8" y="8.9" width="16.4" height="7.7" rx="1.2" fill="#FFFFFF" />
          <circle cx="9.2" cy="19.6" r="1.4" fill="#FFFFFF" />
          <circle cx="22.8" cy="19.6" r="1.4" fill="#FFFFFF" />
          <rect x="13.2" y="21.4" width="5.6" height="1.6" rx="0.4" fill="#FFFFFF" />
        </g>`;
      }

      const coachBlue = c.primary;
      const winCol = isDuotone ? c.secondary : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${coachFront}" />
          </clipPath>
        </defs>

        <!-- Front Tires Underneath -->
        <rect x="7.2" y="22.8" width="3.6" height="4.6" rx="1.0" fill="#0F172A" />
        <rect x="21.2" y="22.8" width="3.6" height="4.6" rx="1.0" fill="#0F172A" />

        <!-- Coach Side Mirrors & Roof AC Pod -->
        <rect x="11.6" y="3.3" width="8.8" height="1.9" rx="0.6" fill="#E2E8F0" stroke="#64748B" stroke-width="0.7" />
        <path d="M5.8 9.2 H3.8 V13.6 H5.6" fill="none" stroke="#1E293B" stroke-width="1.2" />
        <path d="M26.2 9.2 H28.2 V13.6 H26.4" fill="none" stroke="#1E293B" stroke-width="1.2" />
        <rect x="3.2" y="9.8" width="1.6" height="3.6" rx="0.5" fill="#1E293B" />
        <rect x="27.2" y="9.8" width="1.6" height="3.6" rx="0.5" fill="#1E293B" />

        <!-- Coach Front Chassis -->
        <path d="${coachFront}" fill="${coachBlue}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Lower Bumper Trim -->
          <rect x="5.5" y="22.2" width="21" height="2.2" fill="#1E293B" opacity="0.88" />
          <!-- Coach Grille Slats -->
          <rect x="12.2" y="18.6" width="7.6" height="2.2" rx="0.5" fill="#1E293B" opacity="0.6" />
          <line x1="12.8" y1="19.3" x2="19.2" y2="19.3" stroke="#94A3B8" stroke-width="0.5" />
          <line x1="12.8" y1="20.1" x2="19.2" y2="20.1" stroke="#94A3B8" stroke-width="0.5" />
        </g>
        <path d="${coachFront}" fill="none" stroke="${c.stroke}" stroke-width="1.0" />

        <!-- LED Destination Banner -->
        <rect x="10.0" y="6.3" width="12.0" height="1.7" rx="0.4" fill="#0F172A" />
        <line x1="11.4" y1="7.15" x2="20.6" y2="7.15" stroke="#FBBF24" stroke-width="0.8" stroke-dasharray="2.4 1.2" />

        <!-- Panoramic Coach Windshield & Wipers -->
        <rect x="7.8" y="8.8" width="16.4" height="7.8" rx="1.2" fill="${winCol}" stroke="#0F172A" stroke-width="0.8" />
        <path d="M9.4 15.6 L13.8 9.8 H16.6 L12.2 15.6 Z" fill="#FFFFFF" opacity="0.32" />
        <path d="M10.4 16.4 L14.0 14.5 M16.4 16.4 L20.0 14.5" stroke="#0F172A" stroke-width="0.7" />

        <!-- Dual Headlights & License Plate -->
        <circle cx="9.1" cy="19.5" r="1.45" fill="#FEF08A" stroke="#D97706" stroke-width="0.6" />
        <circle cx="22.9" cy="19.5" r="1.45" fill="#FEF08A" stroke="#D97706" stroke-width="0.6" />
        <rect x="13.4" y="21.4" width="5.2" height="1.7" rx="0.4" fill="#F8FAFC" stroke="#475569" stroke-width="0.45" />
      </g>`;
    },
  },
  {
    id: 'trolleybus',
    char: '🚎',
    name: 'Trolleybus',
    unicodeHex: 'U+1F68E',
    category: 'sports-travel',
    tags: ['trolleybus', 'bus', 'electric', 'trolley', 'overhead wires', 'transit', 'green', 'city', 'commute', '🚎'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#10B981', fillSecondary: '#F8FAFC', fillAccent: '#38BDF8', stroke: '#047857' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-trolley-clip-${opts.style}`;

      const busBody = 'M3.5 11.2 C3.5 9.8 4.6 8.8 6.0 8.8 H25.0 C26.6 8.8 27.8 9.8 28.2 11.4 L29.0 16.5 V22.4 C29.0 23.2 28.4 23.6 27.6 23.6 H26.2 C25.9 21.8 24.8 20.8 23.4 20.8 C22.0 20.8 20.9 21.8 20.6 23.6 H11.4 C11.1 21.8 10.0 20.8 8.6 20.8 C7.2 20.8 6.1 21.8 5.8 23.6 H4.6 C3.9 23.6 3.5 23.2 3.5 22.4 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Overhead Catenary Wire & Trolley Poles -->
          <line x1="2" y1="2.8" x2="30" y2="2.8" stroke-width="${fine}" />
          <line x1="12.2" y1="7.2" x2="17.8" y2="2.8" stroke-width="${fine}" />
          <line x1="15.0" y1="7.2" x2="20.6" y2="2.8" stroke-width="${fine}" />
          <rect x="10.2" y="7.0" width="7.2" height="1.8" rx="0.5" stroke-width="${fine}" />
          <!-- Electric Bus Shell -->
          <path d="${busBody}" />
          <!-- Windows -->
          <rect x="5.4" y="10.8" width="5.2" height="4.6" rx="0.7" stroke-width="${fine}" />
          <rect x="12.0" y="10.8" width="5.2" height="4.6" rx="0.7" stroke-width="${fine}" />
          <rect x="18.6" y="10.8" width="4.4" height="4.6" rx="0.7" stroke-width="${fine}" />
          <path d="M24.2 10.8 H26.8 L27.6 15.4 H24.2 Z" stroke-width="${fine}" />
          <!-- Tires -->
          <circle cx="8.6" cy="23.8" r="2.7" />
          <circle cx="23.4" cy="23.8" r="2.7" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <line x1="2" y1="2.8" x2="30" y2="2.8" stroke="${c.primary}" stroke-width="1.3" />
          <line x1="12.2" y1="7.2" x2="17.8" y2="2.8" stroke="${c.primary}" stroke-width="1.2" />
          <line x1="15.0" y1="7.2" x2="20.6" y2="2.8" stroke="${c.primary}" stroke-width="1.2" />
          <rect x="10.2" y="7.0" width="7.2" height="1.8" rx="0.5" fill="${c.primary}" />
          <path d="${busBody}" fill="${c.primary}" />
          <rect x="5.4" y="10.8" width="5.2" height="4.6" rx="0.7" fill="#FFFFFF" />
          <rect x="12.0" y="10.8" width="5.2" height="4.6" rx="0.7" fill="#FFFFFF" />
          <rect x="18.6" y="10.8" width="4.4" height="4.6" rx="0.7" fill="#FFFFFF" />
          <path d="M24.2 10.8 H26.8 L27.6 15.4 H24.2 Z" fill="#FFFFFF" />
          <circle cx="8.6" cy="23.8" r="2.7" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <circle cx="23.4" cy="23.8" r="2.7" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.8" />
          <circle cx="8.6" cy="23.8" r="1.0" fill="#FFFFFF" />
          <circle cx="23.4" cy="23.8" r="1.0" fill="#FFFFFF" />
        </g>`;
      }

      const greenBody = c.primary;
      const roofWhite = isDuotone ? c.secondary : c.secondary;
      const glassFill = isDuotone ? c.stroke : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${busBody}" />
          </clipPath>
        </defs>

        <!-- Overhead Power Wire & Dual Collector Poles -->
        <line x1="2" y1="2.8" x2="30" y2="2.8" stroke="#64748B" stroke-width="1.3" />
        <line x1="12.2" y1="7.2" x2="17.8" y2="2.8" stroke="#475569" stroke-width="1.35" />
        <line x1="15.0" y1="7.2" x2="20.6" y2="2.8" stroke="#475569" stroke-width="1.35" />
        <rect x="10.2" y="7.0" width="7.2" height="1.9" rx="0.5" fill="#475569" />

        <!-- Trolleybus Chassis -->
        <path d="${busBody}" fill="${greenBody}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Clean White Upper Window Band -->
          <rect x="3" y="8.8" width="26.5" height="7.6" fill="${roofWhite}" />
          <!-- Tinted Passenger Windows & Sloped Front Windshield -->
          <rect x="5.4" y="10.6" width="5.2" height="4.6" rx="0.7" fill="${glassFill}" stroke="#0284C7" stroke-width="0.5" />
          <rect x="12.0" y="10.6" width="5.2" height="4.6" rx="0.7" fill="${glassFill}" stroke="#0284C7" stroke-width="0.5" />
          <rect x="18.6" y="10.6" width="4.4" height="4.6" rx="0.7" fill="${glassFill}" stroke="#0284C7" stroke-width="0.5" />
          <path d="M24.2 10.6 H27.2 L28.2 15.2 H24.2 Z" fill="${glassFill}" stroke="#0284C7" stroke-width="0.5" />
          <!-- Front Headlight & Rear Taillight -->
          <rect x="27.4" y="18.8" width="1.8" height="1.8" rx="0.4" fill="#FEF08A" />
          <rect x="3.2" y="19.0" width="1.2" height="2.0" rx="0.3" fill="#EF4444" />
        </g>
        <path d="${busBody}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Tires & Alloy Rims -->
        <circle cx="8.6" cy="23.8" r="2.7" fill="#1E293B" stroke="#0F172A" stroke-width="0.7" />
        <circle cx="8.6" cy="23.8" r="1.15" fill="#CBD5E1" />
        <circle cx="23.4" cy="23.8" r="2.7" fill="#1E293B" stroke="#0F172A" stroke-width="0.7" />
        <circle cx="23.4" cy="23.8" r="1.15" fill="#CBD5E1" />
      </g>`;
    },
  },
  {
    id: 'bus-stop',
    char: '🚏',
    name: 'Bus Stop',
    unicodeHex: 'U+1F68F',
    category: 'objects-places',
    tags: ['bus stop', 'sign', 'platform', 'transit', 'station', 'schedule', 'post', 'public transit', 'map', '🚏'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#EF4444', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <line x1="16" y1="12" x2="16" y2="29" />
          <circle cx="16" cy="9" r="6" />
          <rect x="12" y="16" width="8" height="5" rx="1" />
          <line x1="10" y1="29" x2="22" y2="29" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Steel Pole & Base -->
        <line x1="16" y1="12" x2="16" y2="29" stroke="#64748B" stroke-width="2.5" stroke-linecap="round" />
        <line x1="11" y1="29" x2="21" y2="29" stroke="#334155" stroke-width="2.5" stroke-linecap="round" />
        <!-- Round Bus Sign Disc (Blue) -->
        <circle cx="16" cy="9" r="6.5" fill="${c.primary}" stroke="#1E40AF" stroke-width="1.2" />
        <!-- Little Bus Pictogram on Sign -->
        <rect x="13.5" y="7" width="5" height="4" rx="0.8" fill="#FFFFFF" />
        <circle cx="14.5" cy="11.5" r="0.8" fill="#0F172A" />
        <circle cx="17.5" cy="11.5" r="0.8" fill="#0F172A" />
        <!-- Schedule Timetable Board on Pole -->
        <rect x="12" y="16" width="8" height="5.5" rx="1" fill="#FFFFFF" stroke="#94A3B8" stroke-width="0.8" />
        <line x1="13.5" y1="18" x2="18.5" y2="18" stroke="#0F172A" stroke-width="0.8" />
        <line x1="13.5" y1="20" x2="17" y2="20" stroke="#0F172A" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'minibus',
    char: '🚐',
    name: 'Minibus',
    unicodeHex: 'U+1F690',
    category: 'sports-travel',
    tags: ['minibus', 'van', 'shuttle', 'transit', 'commute', 'passenger', 'tour', 'bus', 'wheels', '🚐'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0284C7', fillSecondary: '#F8FAFC', fillAccent: '#BAE6FD', stroke: '#0369A1' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-minibus-clip-${opts.style}`;

      const vanBody = 'M3.6 10.6 C3.6 8.6 5.0 7.4 7.2 7.4 H20.2 C21.8 7.4 23.0 8.2 24.0 9.8 L26.2 13.4 L28.0 14.4 C28.8 14.8 29.2 15.6 29.2 16.6 V21.4 C29.2 22.0 28.6 22.4 27.8 22.4 H26.2 C25.9 20.6 24.8 19.6 23.2 19.6 C21.6 19.6 20.5 20.6 20.2 22.4 H11.8 C11.5 20.6 10.4 19.6 8.8 19.6 C7.2 19.6 6.1 20.6 5.8 22.4 H4.4 C3.9 22.4 3.6 22.0 3.6 21.4 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${vanBody}" />
          <!-- Windows -->
          <rect x="6.2" y="9.4" width="4.8" height="4.2" rx="0.6" stroke-width="${fine}" />
          <rect x="12.4" y="9.4" width="5.2" height="4.2" rx="0.6" stroke-width="${fine}" />
          <path d="M19.0 9.4 H22.0 L24.2 13.6 H19.0 Z" stroke-width="${fine}" />
          <!-- Sliding Door Seam -->
          <line x1="18.2" y1="14.2" x2="18.2" y2="22.0" stroke-width="${fine}" />
          <!-- Tires -->
          <circle cx="8.8" cy="22.6" r="2.8" />
          <circle cx="23.2" cy="22.6" r="2.8" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${vanBody}" fill="${c.primary}" />
          <rect x="6.2" y="9.4" width="4.8" height="4.2" rx="0.6" fill="#FFFFFF" />
          <rect x="12.4" y="9.4" width="5.2" height="4.2" rx="0.6" fill="#FFFFFF" />
          <path d="M19.0 9.4 H22.0 L24.2 13.6 H19.0 Z" fill="#FFFFFF" />
          <circle cx="8.8" cy="22.6" r="2.8" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.85" />
          <circle cx="23.2" cy="22.6" r="2.8" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.85" />
          <circle cx="8.8" cy="22.6" r="1.05" fill="#FFFFFF" />
          <circle cx="23.2" cy="22.6" r="1.05" fill="#FFFFFF" />
        </g>`;
      }

      const lowerBlue = c.primary;
      const upperWhite = isDuotone ? c.secondary : c.secondary;
      const glassFill = isDuotone ? c.stroke : '#38BDF8';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${vanBody}" />
          </clipPath>
        </defs>

        <!-- Van Body -->
        <path d="${vanBody}" fill="${lowerBlue}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- White Upper Body & Dark Window Belt -->
          <rect x="3" y="7.4" width="27" height="7.4" fill="${upperWhite}" />
          <line x1="18.2" y1="14.6" x2="18.2" y2="22.2" stroke="${c.stroke}" stroke-width="0.7" opacity="0.45" />
          <!-- Panoramic Tinted Windows -->
          <rect x="6.2" y="9.4" width="4.8" height="4.2" rx="0.6" fill="${glassFill}" stroke="#0F172A" stroke-width="0.6" />
          <rect x="12.4" y="9.4" width="5.2" height="4.2" rx="0.6" fill="${glassFill}" stroke="#0F172A" stroke-width="0.6" />
          <path d="M19.0 9.4 H22.4 L24.8 13.6 H19.0 Z" fill="${glassFill}" stroke="#0F172A" stroke-width="0.6" />
          <!-- Headlight, Taillight & Bumper Trim -->
          <rect x="27.2" y="17.2" width="2.0" height="1.8" rx="0.4" fill="#FEF08A" />
          <rect x="3.4" y="17.2" width="1.2" height="2.2" rx="0.3" fill="#EF4444" />
        </g>
        <path d="${vanBody}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Tires & Alloy Rims -->
        <circle cx="8.8" cy="22.6" r="2.8" fill="#1E293B" stroke="#0F172A" stroke-width="0.7" />
        <circle cx="8.8" cy="22.6" r="1.2" fill="#CBD5E1" />
        <circle cx="23.2" cy="22.6" r="2.8" fill="#1E293B" stroke="#0F172A" stroke-width="0.7" />
        <circle cx="23.2" cy="22.6" r="1.2" fill="#CBD5E1" />
      </g>`;
    },
  },
  {
    id: 'ambulance',
    char: '🚑',
    name: 'Ambulance',
    unicodeHex: 'U+1F691',
    category: 'sports-travel',
    tags: ['ambulance', 'emergency', 'medical', 'hospital', 'paramedic', 'siren', 'first aid', 'rescue', 'doctor', '🚑'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F8FAFC', fillSecondary: '#EF4444', fillAccent: '#38BDF8', stroke: '#475569' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-ambulance-clip-${opts.style}`;

      const ambBody = 'M3.6 9.8 C3.6 8.4 4.6 7.6 6.0 7.6 H19.4 C21.2 7.6 22.4 8.2 23.6 9.8 L26.0 13.4 L28.0 14.4 C28.8 14.8 29.2 15.6 29.2 16.6 V21.4 C29.2 22.0 28.6 22.4 27.8 22.4 H26.2 C25.9 20.6 24.8 19.6 23.2 19.6 C21.6 19.6 20.5 20.6 20.2 22.4 H11.8 C11.5 20.6 10.4 19.6 8.8 19.6 C7.2 19.6 6.1 20.6 5.8 22.4 H4.4 C3.9 22.4 3.6 22.0 3.6 21.4 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Flush Roof Siren Lightbar -->
          <rect x="13.6" y="5.6" width="4.4" height="2.0" rx="0.6" stroke-width="${fine}" />
          <!-- Body Shell -->
          <path d="${ambBody}" />
          <!-- Cab Windshield & Star of Life -->
          <path d="M19.8 9.6 H22.6 L24.6 13.6 H19.8 Z" stroke-width="${fine}" />
          <g stroke-width="${Math.max(1.1, sw * 0.72)}">
            <line x1="11.0" y1="10.0" x2="11.0" y2="15.6" />
            <line x1="8.58" y1="11.4" x2="13.42" y2="14.2" />
            <line x1="8.58" y1="14.2" x2="13.42" y2="11.4" />
          </g>
          <line x1="3.8" y1="17.8" x2="29.0" y2="17.8" stroke-width="${fine}" />
          <!-- Tires -->
          <circle cx="8.8" cy="22.6" r="2.8" />
          <circle cx="23.2" cy="22.6" r="2.8" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <rect x="13.6" y="5.6" width="4.4" height="2.2" rx="0.6" fill="${c.primary}" />
          <path d="${ambBody}" fill="${c.primary}" />
          <path d="M19.8 9.6 H22.6 L24.6 13.6 H19.8 Z" fill="#FFFFFF" />
          <!-- Star of Life Cutout -->
          <g fill="#FFFFFF">
            <rect x="10.25" y="9.8" width="1.5" height="6.0" rx="0.25" />
            <rect x="10.25" y="9.8" width="1.5" height="6.0" rx="0.25" transform="rotate(60 11.0 12.8)" />
            <rect x="10.25" y="9.8" width="1.5" height="6.0" rx="0.25" transform="rotate(-60 11.0 12.8)" />
          </g>
          <circle cx="8.8" cy="22.6" r="2.8" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.85" />
          <circle cx="23.2" cy="22.6" r="2.8" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.85" />
          <circle cx="8.8" cy="22.6" r="1.05" fill="#FFFFFF" />
          <circle cx="23.2" cy="22.6" r="1.05" fill="#FFFFFF" />
        </g>`;
      }

      const bodyWhite = c.primary;
      const stripeRed = c.secondary;
      const beaconBlue = isDuotone ? c.stroke : '#2563EB';
      const starCol = isDuotone ? c.secondary : '#2563EB';
      const glassFill = isDuotone ? c.stroke : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${ambBody}" />
          </clipPath>
        </defs>

        <!-- Flush Dual-Tone Roof Emergency Lightbar -->
        <rect x="13.4" y="5.5" width="2.4" height="2.2" rx="0.5" fill="${stripeRed}" />
        <rect x="15.8" y="5.5" width="2.4" height="2.2" rx="0.5" fill="${beaconBlue}" />

        <!-- White Ambulance Van Body -->
        <path d="${ambBody}" fill="${bodyWhite}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Red Side Hazard Stripe & Lights -->
          <rect x="3" y="17.6" width="27" height="2.0" fill="${stripeRed}" />
          <line x1="18.4" y1="7.6" x2="18.4" y2="22.4" stroke="#CBD5E1" stroke-width="0.8" />
          <!-- Windshield & Lights -->
          <path d="M19.8 9.6 H22.8 L25.0 13.6 H19.8 Z" fill="${glassFill}" stroke="#0284C7" stroke-width="0.5" />
          <rect x="27.2" y="17.2" width="2.0" height="1.8" rx="0.4" fill="#FEF08A" />
          <rect x="3.4" y="17.4" width="1.2" height="2.0" rx="0.3" fill="${stripeRed}" />
        </g>
        <path d="${ambBody}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Six-Point Star of Life with Staff of Asclepius -->
        <g fill="${starCol}">
          <rect x="10.25" y="9.8" width="1.5" height="6.0" rx="0.25" />
          <rect x="10.25" y="9.8" width="1.5" height="6.0" rx="0.25" transform="rotate(60 11.0 12.8)" />
          <rect x="10.25" y="9.8" width="1.5" height="6.0" rx="0.25" transform="rotate(-60 11.0 12.8)" />
        </g>
        <line x1="11.0" y1="10.7" x2="11.0" y2="14.9" stroke="#FFFFFF" stroke-width="0.55" />
        <path d="M10.5 11.6 Q11.5 12.2 10.6 12.8 Q11.5 13.4 10.7 14.0" fill="none" stroke="#FFFFFF" stroke-width="0.45" />

        <!-- Tires & Alloy Rims -->
        <circle cx="8.8" cy="22.6" r="2.8" fill="#1E293B" stroke="#0F172A" stroke-width="0.7" />
        <circle cx="8.8" cy="22.6" r="1.2" fill="#CBD5E1" />
        <circle cx="23.2" cy="22.6" r="2.8" fill="#1E293B" stroke="#0F172A" stroke-width="0.7" />
        <circle cx="23.2" cy="22.6" r="1.2" fill="#CBD5E1" />
      </g>`;
    },
  },
  {
    id: 'fire-engine',
    char: '🚒',
    name: 'Fire Engine',
    unicodeHex: 'U+1F692',
    category: 'sports-travel',
    tags: ['fire engine', 'fire truck', 'emergency', 'firefighter', 'ladder', 'hose', 'siren', 'rescue', 'hero', '🚒'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#94A3B8', fillAccent: '#FACC15', stroke: '#991B1B' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';
      const clipId = `wimoji-fire-clip-${opts.style}`;

      const truckBody = 'M3.2 9.4 C3.2 8.4 4.0 7.8 5.0 7.8 H22.8 C24.4 7.8 25.8 8.6 26.6 10.2 L28.2 13.8 C28.9 14.4 29.2 15.2 29.2 16.2 V21.8 C29.2 22.4 28.6 22.8 27.8 22.8 H26.2 C25.9 21.0 24.8 20.0 23.2 20.0 C21.6 20.0 20.5 21.0 20.2 22.8 H11.8 C11.5 21.0 10.4 20.0 8.8 20.0 C7.2 20.0 6.1 21.0 5.8 22.8 H4.2 C3.6 22.8 3.2 22.4 3.2 21.8 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Roof Extension Ladder & Beacon -->
          <line x1="4.8" y1="5.6" x2="20.4" y2="5.6" />
          <path d="M7.0 5.6 V7.8 M18.2 5.6 V7.8 M10.6 5.6 V6.6 M14.4 5.6 V6.6" stroke-width="${fine}" />
          <rect x="21.6" y="5.8" width="2.4" height="2.0" rx="0.5" stroke-width="${fine}" />
          <!-- Fire Truck Body -->
          <path d="${truckBody}" />
          <!-- Equipment Roll-Up Bay & Cab Windshield -->
          <rect x="5.4" y="10.8" width="9.2" height="7.0" rx="0.6" stroke-width="${fine}" />
          <path d="M6.4 13.0 H13.6 M6.4 15.4 H13.6" stroke-width="${fine}" />
          <path d="M18.6 9.8 H24.2 L26.0 13.8 H18.6 Z" stroke-width="${fine}" />
          <!-- Heavy Wheels -->
          <circle cx="8.8" cy="22.8" r="2.9" />
          <circle cx="23.2" cy="22.8" r="2.9" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <line x1="4.8" y1="5.4" x2="20.4" y2="5.4" stroke="${c.primary}" stroke-width="1.6" />
          <path d="M7.0 5.4 V8.0 M18.2 5.4 V8.0" stroke="${c.primary}" stroke-width="1.1" />
          <rect x="21.6" y="5.8" width="2.4" height="2.0" rx="0.5" fill="${c.primary}" />
          <path d="${truckBody}" fill="${c.primary}" />
          <rect x="5.4" y="10.8" width="9.2" height="7.0" rx="0.6" fill="#FFFFFF" />
          <path d="M6.4 13.0 H13.6 M6.4 15.4 H13.6" stroke="${c.primary}" stroke-width="0.9" />
          <path d="M18.6 9.8 H24.2 L26.0 13.8 H18.6 Z" fill="#FFFFFF" />
          <circle cx="8.8" cy="22.8" r="2.9" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.85" />
          <circle cx="23.2" cy="22.8" r="2.9" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.85" />
          <circle cx="8.8" cy="22.8" r="1.1" fill="#FFFFFF" />
          <circle cx="23.2" cy="22.8" r="1.1" fill="#FFFFFF" />
        </g>`;
      }

      const bodyRed = c.primary;
      const metalFill = isDuotone ? c.secondary : '#E2E8F0';
      const stripeCol = isDuotone ? c.secondary : c.accent;
      const glassFill = isDuotone ? c.stroke : '#38BDF8';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="${clipId}">
            <path d="${truckBody}" />
          </clipPath>
        </defs>

        <!-- Bracketed Roof Extension Ladder & Emergency Beacon -->
        <line x1="6.8" y1="5.4" x2="6.8" y2="8.0" stroke="#475569" stroke-width="1.2" />
        <line x1="18.0" y1="5.4" x2="18.0" y2="8.0" stroke="#475569" stroke-width="1.2" />
        <rect x="4.4" y="4.5" width="16.2" height="1.9" rx="0.6" fill="${metalFill}" stroke="#475569" stroke-width="0.65" />
        <path d="M7.6 4.6 V6.3 M10.6 4.6 V6.3 M13.6 4.6 V6.3 M16.6 4.6 V6.3" stroke="#334155" stroke-width="0.7" />
        <rect x="21.6" y="5.8" width="2.4" height="2.2" rx="0.5" fill="#2563EB" />

        <!-- Fire Truck Body -->
        <path d="${truckBody}" fill="${bodyRed}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <g clip-path="url(#${clipId})">
          <!-- Gold Reflector Trim Stripe & Cab Seam -->
          <rect x="3" y="18.8" width="26.5" height="1.6" fill="${stripeCol}" />
          <line x1="16.8" y1="7.8" x2="16.8" y2="22.8" stroke="${c.stroke}" stroke-width="0.75" opacity="0.6" />
          <!-- Ribbed Metallic Roll-Up Equipment Bay -->
          <rect x="5.4" y="10.4" width="9.4" height="7.2" rx="0.6" fill="${metalFill}" stroke="#64748B" stroke-width="0.65" />
          <path d="M6.0 12.6 H14.2 M6.0 14.6 H14.2 M6.0 16.4 H14.2" stroke="#94A3B8" stroke-width="0.7" />
          <!-- Sky-Blue Windshield, Chrome Front Grill & Headlight -->
          <path d="M18.6 9.8 H24.4 L26.4 13.8 H18.6 Z" fill="${glassFill}" stroke="#0284C7" stroke-width="0.5" />
          <rect x="27.2" y="16.6" width="2.0" height="1.8" rx="0.4" fill="#FEF08A" />
          <rect x="27.4" y="20.4" width="2.0" height="1.8" rx="0.4" fill="${metalFill}" />
        </g>
        <path d="${truckBody}" fill="none" stroke="${c.stroke}" stroke-width="0.95" />

        <!-- Heavy Duty Wheels & Alloy Rims -->
        <circle cx="8.8" cy="22.8" r="2.9" fill="#1E293B" stroke="#0F172A" stroke-width="0.75" />
        <circle cx="8.8" cy="22.8" r="1.25" fill="#CBD5E1" />
        <circle cx="23.2" cy="22.8" r="2.9" fill="#1E293B" stroke="#0F172A" stroke-width="0.75" />
        <circle cx="23.2" cy="22.8" r="1.25" fill="#CBD5E1" />
      </g>`;
    },
  },
  {
    id: 'small-airplane',
    char: '🛩',
    name: 'Small Airplane',
    unicodeHex: 'U+1F6E9',
    category: 'sports-travel',
    tags: ['small airplane', 'plane', 'airplane', 'flight', 'cessna', 'propeller', 'aviation', 'travel', 'pilot', 'monoplane', 'light aircraft', 'northeast', '🛩'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#E11D48', fillSecondary: '#F8FAFC', stroke: '#9F1239' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const fuselagePath = 'M16 5.2 C14.9 5.2 14.3 6.3 14.3 7.8 L14.4 12.2 L14.9 23.8 L15.5 27.6 H16.5 L17.1 23.8 L17.6 12.2 L17.7 7.8 C17.7 6.3 17.1 5.2 16 5.2 Z';
      const wingPath = 'M3.0 11.8 C3.0 11.1 3.6 10.6 4.4 10.6 L14.4 10.2 H17.6 L27.6 10.6 C28.4 10.6 29.0 11.1 29.0 11.8 V13.2 C29.0 13.8 28.4 14.2 27.6 14.3 L17.5 14.9 H14.5 L4.4 14.3 C3.6 14.2 3.0 13.8 3.0 13.2 Z';
      const tailPath = 'M10.4 24.4 L15.0 23.3 H17.0 L21.6 24.4 V25.7 L16.8 25.4 H15.2 L10.4 25.7 Z';
      const glassPath = 'M14.6 8.2 Q16 7.4 17.4 8.2 L17.2 10.4 H14.8 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <g transform="rotate(45 16 16)">
            <line x1="10.2" y1="3.8" x2="21.8" y2="3.8" />
            <path d="M15.1 5.2 C15.1 4.1 15.5 3.3 16 3.3 C16.5 3.3 16.9 4.1 16.9 5.2" stroke-width="${fine}" />
            <path d="${fuselagePath}" />
            <path d="${wingPath}" />
            <path d="${tailPath}" />
            <path d="${glassPath}" stroke-width="${fine}" />
            <path d="M5.4 10.6 V14.2 M26.6 10.6 V14.2" stroke-width="${fine}" />
            <line x1="16" y1="23.2" x2="16" y2="27.2" stroke-width="${fine}" />
          </g>
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round" transform="rotate(45 16 16)">
          <line x1="10.2" y1="3.8" x2="21.8" y2="3.8" stroke="${c.primary}" stroke-width="1.6" />
          <ellipse cx="16" cy="4.4" rx="1.1" ry="1.2" fill="${c.primary}" />
          <path d="${tailPath}" fill="${c.primary}" />
          <path d="${fuselagePath}" fill="${c.primary}" />
          <path d="${wingPath}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.65" />
          <path d="${glassPath}" fill="#FFFFFF" />
          <path d="M5.4 10.8 V14.1 M26.6 10.8 V14.1" stroke="#FFFFFF" stroke-width="0.85" />
          <line x1="16" y1="23.2" x2="16" y2="27.2" stroke="#FFFFFF" stroke-width="0.8" />
        </g>`;
      }

      const bodyFill = isDuotone ? c.primary : c.secondary;
      const accentFill = isDuotone ? c.secondary : c.primary;
      const borderStroke = isDuotone ? c.stroke : '#94A3B8';
      const propStroke = isDuotone ? c.stroke : '#475569';
      const glassFill = isDuotone ? c.stroke : '#38BDF8';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round" transform="rotate(45 16 16)">
        <!-- Spinning Propeller Disc & Blades -->
        <ellipse cx="16" cy="3.8" rx="6.2" ry="0.9" fill="#CBD5E1" opacity="0.35" />
        <line x1="10.0" y1="3.8" x2="22.0" y2="3.8" stroke="${propStroke}" stroke-width="1.6" />
        <path d="M15.0 5.3 C15.0 4.0 15.5 3.2 16 3.2 C16.5 3.2 17.0 4.0 17.0 5.3 Z" fill="${accentFill}" />

        <!-- Tail Stabilizer -->
        <path d="${tailPath}" fill="${bodyFill}" stroke="${borderStroke}" stroke-width="0.75" />
        <path d="M10.4 24.4 L12.0 24.0 V25.6 L10.4 25.7 Z M21.6 24.4 L20.0 24.0 V25.6 L21.6 25.7 Z" fill="${accentFill}" />

        <!-- Sleek Fuselage Body -->
        <path d="${fuselagePath}" fill="${bodyFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${borderStroke}" stroke-width="0.8" />
        <path d="M14.4 7.4 C14.5 5.9 15.0 5.2 16 5.2 C17.0 5.2 17.5 5.9 17.6 7.4 H14.4 Z" fill="${accentFill}" />
        <line x1="16" y1="15.0" x2="16" y2="23.2" stroke="${accentFill}" stroke-width="0.9" opacity="0.85" />

        <!-- High Monoplane Tapered Wing with Livery Texture -->
        <path d="${wingPath}" fill="${bodyFill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${borderStroke}" stroke-width="0.8" />
        <path d="M3.2 13.3 L14.5 14.1 H17.5 L28.8 13.3 V13.8 L17.5 14.8 H14.5 L3.2 13.8 Z" fill="#CBD5E1" opacity="0.55" />
        <path d="M3.0 11.8 C3.0 11.1 3.6 10.6 4.4 10.6 L5.4 10.55 V14.35 L4.4 14.3 C3.6 14.2 3.0 13.8 3.0 13.2 Z" fill="${accentFill}" />
        <path d="M29.0 11.8 C29.0 11.1 28.4 10.6 27.6 10.6 L26.6 10.55 V14.35 L27.6 14.3 C28.4 14.2 29.0 13.8 29.0 13.2 Z" fill="${accentFill}" />
        <path d="M7.2 12.2 H13.8 M18.2 12.2 H24.8" stroke="${accentFill}" stroke-width="0.8" opacity="0.7" />

        <!-- Wrap-Around Cockpit Glass & Vertical Tail Fin -->
        <path d="${glassPath}" fill="${glassFill}" />
        <line x1="16" y1="23.2" x2="16" y2="27.4" stroke="${accentFill}" stroke-width="1.1" />
      </g>`;
    },
  },
];
