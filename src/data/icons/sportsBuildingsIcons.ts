import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const sportsBuildingsIcons: WimojiIconDef[] = [
  {
    id: 'volleyball',
    char: '🏐',
    name: 'Volleyball',
    unicodeHex: 'U+1F3D0',
    category: 'sports-travel',
    tags: ['volleyball', 'ball', 'sport', 'beach', 'court', 'serve', 'spike', 'game', 'olympics', '🏐'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#2563EB', fillSecondary: '#FBBF24', fillAccent: '#F8FAFC', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const o = opts.style === 'outline';
      const s = opts.style === 'silhouette';
      const sw = opts.strokeWidth ?? 2;
      const R = 11;
      // One curved panel strip (arched), repeated three times around the ball
      const topEdge = 'M2 12 C9 6.4 23 6.4 30 12';
      const botEdge = 'M30 17 C23 11.4 9 11.4 2 17';
      const band = `${topEdge} L30 17 C23 11.4 9 11.4 2 17 Z`;
      const rots = [0, 120, 240];
      const clip = '<clipPath id="volleyball-clip"><circle cx="16" cy="16" r="11" /></clipPath>';
      const ring = `<circle cx="16" cy="16" r="${R}"`;
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          ${ring} />
          ${clip}
          <g clip-path="url(#volleyball-clip)" stroke-width="${Math.max(1.2, sw * 0.75)}">
            ${rots.map((r) => `<g transform="rotate(${r} 16 16)"><path d="${topEdge}" /><path d="${botEdge}" /></g>`).join('\n            ')}
          </g>
        </g>`;
      }
      if (s) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          ${ring} fill="${c.primary}" />
          ${clip}
          <g clip-path="url(#volleyball-clip)" fill="none" stroke="#FFFFFF" stroke-width="1.2">
            ${rots.map((r) => `<g transform="rotate(${r} 16 16)"><path d="${topEdge}" /><path d="${botEdge}" /></g>`).join('\n            ')}
          </g>
        </g>`;
      }
      const fills = [c.primary, c.secondary, c.primary];
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        ${ring} fill="${c.accent}" />
        ${clip}
        <g clip-path="url(#volleyball-clip)" stroke="${c.stroke}" stroke-width="1">
          ${rots.map((r, i) => `<path d="${band}" fill="${fills[i]}" transform="rotate(${r} 16 16)" />`).join('\n          ')}
        </g>
        ${ring} fill="none" stroke="${c.stroke}" stroke-width="1.4" />
      </g>`;
    },
  },
  {
    id: 'field-hockey',
    char: '🏑',
    name: 'Field Hockey',
    unicodeHex: 'U+1F3D1',
    category: 'sports-travel',
    tags: ['field hockey', 'hockey', 'stick', 'ball', 'turf', 'grass', 'sport', 'athlete', '🏑'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#D97706', fillSecondary: '#F8FAFC', stroke: '#78350F' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Curved Stick -->
          <path d="M9 5l11 15c1 1.5 1 3.5-0.5 4.5S16 25 15 23.5L14 22" />
          <!-- Dimpled Ball -->
          <circle cx="23" cy="14" r="3.5" />
          <circle cx="23" cy="14" r="1" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Hockey Ball with Dimple Texture -->
        <circle cx="23" cy="14" r="3.8" fill="${c.secondary}" stroke="#94A3B8" stroke-width="1.2" />
        <circle cx="23" cy="14" r="1.2" fill="#CBD5E1" stroke="none" />
        <!-- Wooden Field Hockey Stick with Curved Toe -->
        <path d="M8.5 5l11 15c1.2 1.6 0.8 3.8-0.8 4.8s-3.8 0.8-4.8-0.8l-1.2-2" stroke="${c.primary}" stroke-width="3.2" fill="none" />
        <!-- White Grip Tape Wrap on Shaft Handle -->
        <path d="M8.5 5l4 5.5" stroke="#F8FAFC" stroke-width="3.6" fill="none" />
        <line x1="9.5" y1="6.5" x2="11.5" y2="7.5" stroke="#94A3B8" stroke-width="0.8" />
        <line x1="11.5" y1="9" x2="13.5" y2="10" stroke="#94A3B8" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'ice-hockey',
    char: '🏒',
    name: 'Ice Hockey',
    unicodeHex: 'U+1F3D2',
    category: 'sports-travel',
    tags: ['ice hockey', 'hockey', 'puck', 'stick', 'rink', 'skate', 'nhl', 'winter', 'ice', '🏒'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#2563EB', fillSecondary: '#1E293B', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Hockey Stick -->
          <path d="M7 5l12 16 8 4" />
          <!-- Black Puck -->
          <ellipse cx="12" cy="24" rx="4.5" ry="2.2" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Black Hockey Puck with 3D Depth -->
        <ellipse cx="12" cy="24" rx="4.8" ry="2.4" fill="${c.secondary}" stroke="#0F172A" stroke-width="1" />
        <path d="M7.2 24v1.5c0 1.3 2.1 2.4 4.8 2.4s4.8-1.1 4.8-2.4V24" fill="${c.secondary}" stroke="#0F172A" stroke-width="1" />
        <!-- Composite Hockey Stick Shaft -->
        <line x1="7" y1="5" x2="19.5" y2="21.5" stroke="${c.primary}" stroke-width="3" />
        <!-- Grip Tape on Top -->
        <line x1="7" y1="5" x2="11" y2="10.5" stroke="#F8FAFC" stroke-width="3.2" />
        <!-- Angled Composite Blade with Tape -->
        <path d="M19.5 21.5l8 3.8c0.6 0.3 0.8 1 0.4 1.6-0.3 0.6-1 0.8-1.6 0.4l-7.5-3.5" fill="#1E293B" stroke="#0F172A" stroke-width="1" />
      </g>`;
    },
  },
  {
    id: 'ping-pong',
    char: '🏓',
    name: 'Ping Pong',
    unicodeHex: 'U+1F3D3',
    category: 'sports-travel',
    tags: ['ping pong', 'table tennis', 'paddle', 'racket', 'ball', 'spin', 'match', 'athlete', '🏓'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#D97706', fillAccent: '#F8FAFC', stroke: '#991B1B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Paddle Blade -->
          <circle cx="15" cy="13" r="8" />
          <!-- Wooden Handle -->
          <path d="M18 19l6 7c0.8 0.8 2 0.8 2.8 0s0.8-2 0-2.8l-7-6" />
          <!-- Ball -->
          <circle cx="7" cy="23" r="3" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- White Celluloid Ball -->
        <circle cx="7" cy="23" r="3.2" fill="${c.accent}" stroke="#CBD5E1" stroke-width="1" />
        <!-- Flared Wooden Handle -->
        <path d="M18.5 18.5l6.5 7c0.8 0.8 2.2 0.8 3 0s0.8-2.2 0-3l-7-6.5" fill="${c.secondary}" stroke="#B45309" stroke-width="1" />
        <!-- Red Rubber Paddle Blade Head -->
        <circle cx="14.5" cy="13" r="8.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <circle cx="14.5" cy="13" r="7.5" fill="none" stroke="#DC2626" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'snow-capped-mountain',
    char: '🏔',
    name: 'Snow-Capped Mountain',
    unicodeHex: 'U+1F3D4',
    category: 'sports-travel',
    tags: ['snow capped mountain', 'mountain', 'alpine', 'peak', 'snow', 'glacier', 'hiking', 'nature', 'climb', '🏔'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#64748B',
        fillSecondary: '#F8FAFC',
        fillAccent: '#475569',
        stroke: '#1E293B',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.6);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const mountainMassif = 'M2.5 27.5 L8.6 15.2 L10.8 16.4 L16.2 4.8 L22.0 16.2 L24.2 14.8 L29.5 27.5 Z';
      const ridgeLine = 'M16.2 4.8 L15.2 12.2 L16.8 18.0 L15.4 27.5';
      const snowCap = 'M16.2 4.8 L11.4 15.0 L13.8 16.2 L15.4 14.0 L17.0 16.4 L19.0 14.4 L21.4 15.8 Z';
      const snowShadow = 'M16.2 4.8 L15.4 14.0 L17.0 16.4 L19.0 14.4 L21.4 15.8 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${mountainMassif}" />
          <path d="M11.6 14.8 L13.8 16.2 L15.4 14.0 L17.0 16.4 L19.0 14.4 L21.2 15.6" stroke-width="${fine}" />
          <path d="M15.4 14.0 L16.8 18.0 L15.4 27.5" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${mountainMassif}" fill="${c.primary}" />
          <path d="M16.2 4.8 L12.0 14.6 L13.8 15.6 L15.4 13.6 L17.0 15.8 L18.8 14.0 L20.8 15.2 Z" fill="#FFFFFF" />
          <path d="M15.4 13.6 L16.8 18.0 L15.4 27.5" fill="none" stroke="#FFFFFF" stroke-width="0.9" opacity="0.85" />
        </g>`;
      }

      const rockLight = isDuotone ? c.primary : '#64748B';
      const rockDark = isDuotone ? c.accent : '#334155';
      const snowLight = '#FFFFFF';
      const snowCool = isDuotone ? c.secondary : '#DBEAFE';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Main Sunlit West Slope -->
        <path d="${mountainMassif}" fill="${rockLight}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <!-- Shadowed East Facet -->
        <path d="M16.2 4.8 L15.2 12.2 L16.8 18.0 L15.4 27.5 H29.5 L24.2 14.8 L22.0 16.2 Z" fill="${rockDark}" fill-opacity="${isDuotone ? '0.65' : '1'}" />
        <!-- Secondary Ridge Shading -->
        <path d="M8.6 15.2 L10.8 16.4 L11.5 27.5 H2.5 Z" fill="${rockDark}" opacity="0.28" />
        <!-- Glacial Snow Cap & Shaded Snow Ridge -->
        <path d="${snowCap}" fill="${snowLight}" />
        <path d="${snowShadow}" fill="${snowCool}" opacity="0.85" />
        <!-- Subtle Crag Ridge -->
        <path d="${ridgeLine}" fill="none" stroke="#1E293B" stroke-width="0.65" opacity="0.35" />
      </g>`;
    },
  },
  {
    id: 'camping',
    char: '🏕',
    name: 'Camping',
    unicodeHex: 'U+1F3D5',
    category: 'sports-travel',
    tags: ['camping', 'tent', 'campsite', 'outdoors', 'nature', 'hike', 'adventure', 'wild', 'forest', '🏕'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#EA580C',
        fillSecondary: '#16A34A',
        fillAccent: '#F59E0B',
        stroke: '#9A3412',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Campsite scene: pitched A-frame tent + evergreen pine trees + meadow + dusk mountain & crescent moon
      const tentFront = 'M11.0 13.8 L4.0 25.4 H18.0 Z';
      const tentSide = 'M11.0 13.8 L19.2 15.8 L22.0 25.4 H18.0 Z';
      const pineTree = 'M24.8 7.0 L21.4 12.6 H23.2 L20.4 17.6 H22.6 L19.6 22.8 H30.0 L27.0 17.6 H29.2 L26.4 12.6 H28.2 Z';
      const meadow = 'M2.5 26.2 Q16 23.0 29.5 26.2 V28.4 H2.5 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <mask id="wimoji-camping-outline-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
            <rect x="0" y="0" width="32" height="32" fill="#FFFFFF" />
            <path d="${tentFront}" fill="#000000" />
            <path d="${tentSide}" fill="#000000" />
            <path d="${pineTree}" fill="#000000" />
          </mask>
          <!-- Crescent Moon & Distant Ridge -->
          <path d="M9.0 6.2 A2.4 2.4 0 1 0 11.4 9.6 A1.8 1.8 0 1 1 9.0 6.2 Z" stroke-width="${fine}" />
          <g mask="url(#wimoji-camping-outline-mask)">
            <path d="M3.0 19.5 L12.0 10.6 L19.5 16.5 L24.0 12.0 L29.0 17.2" stroke-width="${fine}" />
          </g>
          <!-- Pitched 3D Tent -->
          <path d="${tentFront}" />
          <path d="${tentSide}" />
          <path d="M11.0 18.2 L8.2 25.4 H13.8 Z" stroke-width="${fine}" />
          <!-- Pine Tree -->
          <path d="${pineTree}" />
          <line x1="24.8" y1="22.8" x2="24.8" y2="25.2" stroke-width="${fine}" />
          <!-- Meadow Ground -->
          <path d="M2.5 25.6 Q16 24.4 29.5 25.6" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="M9.0 6.0 A2.5 2.5 0 1 0 11.5 9.5 A1.9 1.9 0 1 1 9.0 6.0 Z" fill="${c.primary}" />
          <path d="${pineTree}" fill="${c.primary}" />
          <rect x="23.9" y="22.6" width="1.8" height="3.0" fill="${c.primary}" />
          <path d="${tentFront}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.7" />
          <path d="${tentSide}" fill="${c.primary}" opacity="0.82" stroke="#FFFFFF" stroke-width="0.7" />
          <path d="M11.0 18.2 L8.2 25.4 H13.8 Z" fill="#FFFFFF" />
          <path d="${meadow}" fill="${c.primary}" />
        </g>`;
      }

      const mtnCol = isDuotone ? c.secondary : '#64748B';
      const treeCol = isDuotone ? c.secondary : c.secondary;
      const meadowCol = isDuotone ? c.secondary : '#22C55E';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Soft Twilight Horizon Glow & Crescent Moon -->
        <path d="M3.2 25.8 Q16 20.5 28.8 25.8" fill="none" stroke="${isDuotone ? c.secondary : '#CBD5E1'}" stroke-width="0.8" opacity="0.4" />
        <path d="M9.0 5.8 A2.5 2.5 0 1 0 11.6 9.4 A1.9 1.9 0 1 1 9.0 5.8 Z" fill="#FDE047" stroke="#F59E0B" stroke-width="0.55" />

        <!-- Distant Mountain Ridge -->
        <path d="M3.5 25.2 L12.0 10.6 L19.2 16.4 L23.5 12.2 L28.5 18.0 V25.8 Z" fill="${mtnCol}" opacity="${isDuotone ? '0.28' : '0.32'}" />

        <!-- Layered Evergreen Pine Tree -->
        <rect x="23.8" y="22.4" width="2.0" height="3.2" fill="#78350F" />
        <path d="${pineTree}" fill="${treeCol}" stroke="#15803D" stroke-width="0.85" />

        <!-- Green Campsite Meadow Mound -->
        <path d="${meadow}" fill="${meadowCol}" fill-opacity="${isDuotone ? '0.65' : '0.92'}" />

        <!-- 3D Pitched Camping Tent -->
        <path d="${tentSide}" fill="${isDuotone ? c.stroke : '#C2410C'}" stroke="${c.stroke}" stroke-width="0.9" />
        <path d="${tentFront}" fill="${c.primary}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${c.stroke}" stroke-width="0.95" />
        <path d="M11.0 18.0 L8.2 25.4 H13.8 Z" fill="#431407" />
        <path d="M11.0 18.0 L8.2 25.4 L7.2 25.4 Q8.8 21.4 11.0 18.0 Z" fill="#FDBA74" />
        <path d="M11.0 18.0 L13.8 25.4 L14.8 25.4 Q13.2 21.4 11.0 18.0 Z" fill="#FB923C" />
        <!-- Guy Line Pegs -->
        <line x1="4.4" y1="24.6" x2="2.8" y2="26.0" stroke="#78350F" stroke-width="0.85" />
        <line x1="21.8" y1="24.6" x2="23.2" y2="26.0" stroke="#78350F" stroke-width="0.85" />
      </g>`;
    },
  },
  {
    id: 'beach-with-umbrella',
    char: '🏖',
    name: 'Beach with Umbrella',
    unicodeHex: 'U+1F3D6',
    category: 'sports-travel',
    tags: ['beach with umbrella', 'beach', 'umbrella', 'sun', 'sand', 'ocean', 'summer', 'vacation', 'resort', '🏖'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#FBBF24', fillAccent: '#38BDF8', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Ocean Waves & Shoreline -->
          <path d="M2 27c4-1 8-1 12 0s8 1 12 0 4-1 6 0" />
          <path d="M2 23c6 1 12-1 18 1s6 2 10 0" />
          <!-- Parasol Umbrella -->
          <line x1="16" y1="12" x2="13" y2="26" />
          <path d="M6 13c1-5 6-8 11-8s9 3 10 8c-3-2-7-2-10 0-4-2-8-2-11 0z" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Ocean Water Wave (Cyan) -->
        <path d="M2 26c4-1 8-1 12 0s8 1 12 0 4-1 6 0" stroke="${c.accent}" stroke-width="2.5" fill="none" />
        <!-- Golden Sand Shore -->
        <path d="M2 29c6-1 14-1 20 0s6 1 8 0V25c-8 1-16-1-24 1l-4 3z" fill="#FDE68A" />
        <!-- Parasol Pole Planted in Sand -->
        <line x1="16" y1="11" x2="13" y2="26" stroke="#78350F" stroke-width="1.8" />
        <!-- Striped Sun Umbrella Canopy (Red & Yellow) -->
        <path d="M6 13.5c1.2-5 5.8-8 10.5-8s9.2 3 10.5 8c-3.2-1.8-7-1.8-10 0-3.5-1.8-7.8-1.8-11 0z" fill="${c.primary}" stroke="#B91C1C" stroke-width="1" />
        <path d="M12 12.5c2-4 5-6 8-6 2 2 3 4 3.5 6.5-2.5-1.5-6-1.5-8.5 0z" fill="${c.secondary}" stroke="#D97706" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'building-construction',
    char: '🏗',
    name: 'Building Construction',
    unicodeHex: 'U+1F3D7',
    category: 'objects-places',
    tags: ['building construction', 'crane', 'construction', 'architecture', 'high-rise', 'work', 'site', 'build', '🏗'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#64748B', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Tower Crane Mast & Jib -->
          <line x1="11" y1="4" x2="11" y2="28" />
          <line x1="4" y1="6" x2="28" y2="6" />
          <line x1="11" y1="4" x2="22" y2="6" />
          <line x1="11" y1="4" x2="6" y2="6" />
          <line x1="22" y1="6" x2="22" y2="15" />
          <circle cx="22" cy="16" r="1" />
          <!-- Rising Concrete Building -->
          <rect x="15" y="17" width="13" height="11" rx="0.5" />
          <rect x="18" y="19" width="3" height="3" />
          <rect x="23" y="19" width="3" height="3" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Unfinished Building Under Construction -->
        <rect x="15" y="16.5" width="13" height="11.5" rx="0.5" fill="${c.secondary}" stroke="#334155" stroke-width="1" />
        <rect x="17.5" y="19" width="2.8" height="3.5" fill="#38BDF8" opacity="0.6" />
        <rect x="22.5" y="19" width="2.8" height="3.5" fill="#38BDF8" opacity="0.6" />
        <!-- Yellow Construction Tower Crane -->
        <line x1="10.5" y1="4" x2="10.5" y2="28" stroke="${c.primary}" stroke-width="2.2" />
        <!-- Lattice Cross Ties on Mast -->
        <line x1="9.5" y1="12" x2="11.5" y2="15" stroke="#B45309" stroke-width="1" />
        <line x1="9.5" y1="18" x2="11.5" y2="21" stroke="#B45309" stroke-width="1" />
        <!-- Horizontal Jib Boom -->
        <line x1="4" y1="6" x2="28" y2="6" stroke="${c.primary}" stroke-width="2" />
        <!-- Guy Wires -->
        <line x1="10.5" y1="3" x2="22" y2="6" stroke="#94A3B8" stroke-width="0.8" />
        <line x1="10.5" y1="3" x2="5" y2="6" stroke="#94A3B8" stroke-width="0.8" />
        <!-- Hoist Cable & Hook Block -->
        <line x1="22" y1="6" x2="22" y2="14" stroke="#475569" stroke-width="1" />
        <circle cx="22" cy="15" r="1.2" fill="#EF4444" />
      </g>`;
    },
  },
  {
    id: 'houses',
    char: '🏘',
    name: 'Houses',
    unicodeHex: 'U+1F3D8',
    category: 'objects-places',
    tags: ['houses', 'homes', 'suburb', 'neighborhood', 'residential', 'village', 'community', 'town', '🏘'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#2563EB', fillSecondary: '#EF4444', fillAccent: '#FBBF24', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Left House -->
          <polygon points="9,9 3,14 15,14" />
          <rect x="4" y="14" width="10" height="12" />
          <rect x="7" y="19" width="4" height="7" />
          <!-- Right House -->
          <polygon points="22,6 15,12 29,12" />
          <rect x="16" y="12" width="12" height="14" />
          <rect x="20" y="18" width="4" height="8" />
          <rect x="20" y="14" width="3" height="3" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Right Main House -->
        <polygon points="22,6 15,12 29,12" fill="${c.secondary}" stroke="#991B1B" stroke-width="1" />
        <rect x="16" y="12" width="12" height="14" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1" />
        <!-- Windows & Door -->
        <rect x="20" y="14" width="3.5" height="3" rx="0.5" fill="#38BDF8" />
        <rect x="20" y="18.5" width="4" height="7.5" fill="#78350F" />
        <!-- Left Front House -->
        <polygon points="9,9 3,14.5 15,14.5" fill="${c.primary}" stroke="#1E3A8A" stroke-width="1" />
        <rect x="4" y="14.5" width="10" height="11.5" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1" />
        <rect x="7" y="19.5" width="4" height="6.5" fill="${c.accent}" stroke="#D97706" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'cityscape',
    char: '🏙',
    name: 'Cityscape',
    unicodeHex: 'U+1F3D9',
    category: 'objects-places',
    tags: ['cityscape', 'city', 'skyline', 'skyscrapers', 'buildings', 'metropolis', 'downtown', 'urban', 'architecture', '🏙'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#475569', fillAccent: '#BAE6FD', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      if (isOutline) {
        const sw = opts.strokeWidth;
        const fine = Math.max(0.75, sw * 0.6);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Antenna Spire -->
          <line x1="16" y1="6.5" x2="16" y2="2.5" />
          <!-- Freestanding Skyscrapers Skyline -->
          <path d="M2.5 28 V16.5 H7.0 V10.0 H12.5 V28 M12.5 10.0 V6.5 H19.5 V28 M19.5 13.0 H25.0 V28 M25.0 18.0 H29.5 V28" />
          <line x1="2" y1="28" x2="30" y2="28" />
          <!-- Windows -->
          <path d="M8.8 13.0 H10.8 M8.8 16.5 H10.8 M8.8 20.0 H10.8 M14.8 9.5 H17.2 M14.8 13.0 H17.2 M14.8 16.5 H17.2 M14.8 20.0 H17.2 M21.2 16.0 H23.2 M21.2 19.5 H23.2" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <line x1="16" y1="6.5" x2="16" y2="2.5" stroke="${c.primary}" stroke-width="1.3" />
          <path d="M2.5 28 V16.5 H7.0 V10.0 H12.5 V6.5 H19.5 V13.0 H25.0 V18.0 H29.5 V28 Z" fill="${c.primary}" />
          <!-- Crisp Window & Building Separator Cutouts -->
          <path d="M12.5 10.0 V28 M19.5 13.0 V28 M7.0 16.5 V28 M25.0 18.0 V28" stroke="#FFFFFF" stroke-width="0.9" />
          <path d="M8.8 12.2 H10.8 V13.8 H8.8 Z M8.8 15.6 H10.8 V17.2 H8.8 Z M8.8 19.0 H10.8 V20.6 H8.8 Z M14.8 8.8 H17.2 V10.4 H14.8 Z M14.8 12.2 H17.2 V13.8 H14.8 Z M14.8 15.6 H17.2 V17.2 H14.8 Z M14.8 19.0 H17.2 V20.6 H14.8 Z M21.2 15.2 H23.2 V16.8 H21.2 Z M21.2 18.6 H23.2 V20.2 H21.2 Z M4.0 19.0 H5.4 V20.6 H4.0 Z M26.6 20.2 H28.0 V21.8 H26.6 Z" fill="#FFFFFF" />
        </g>`;
      }

      const outline = isDuotone ? c.stroke : '#1E293B';
      const leftTower = isDuotone ? c.secondary : '#475569';
      const centerTower = c.primary;
      const rightTower = isDuotone ? c.secondary : '#0284C7';
      const wingTower = isDuotone ? c.primary : '#64748B';
      const winColor = isDuotone ? '#FFFFFF' : c.accent;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Antenna Spire with Beacon -->
        <line x1="16" y1="6.5" x2="16" y2="2.6" stroke="${outline}" stroke-width="1.2" />
        <circle cx="16" cy="2.6" r="0.8" fill="${isDuotone ? c.accent : '#EF4444'}" />

        <!-- Outer Flanking Low-Rises (No Sky Background) -->
        <rect x="2.5" y="16.5" width="4.5" height="11.5" fill="${wingTower}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${outline}" stroke-width="0.9" />
        <rect x="25.0" y="18.0" width="4.5" height="10.0" fill="${wingTower}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${outline}" stroke-width="0.9" />

        <!-- Left Skyscraper -->
        <rect x="7.0" y="10.0" width="5.5" height="18.0" fill="${leftTower}" stroke="${outline}" stroke-width="0.95" />
        <path d="M8.5 12.2 H11.0 V13.7 H8.5 Z M8.5 15.4 H11.0 V16.9 H8.5 Z M8.5 18.6 H11.0 V20.1 H8.5 Z M8.5 21.8 H11.0 V23.3 H8.5 Z" fill="${winColor}" />

        <!-- Right Modern Glass Tower -->
        <rect x="19.5" y="13.0" width="5.5" height="15.0" fill="${rightTower}" stroke="${outline}" stroke-width="0.95" />
        <path d="M21.0 15.2 H23.5 V16.7 H21.0 Z M21.0 18.4 H23.5 V19.9 H21.0 Z M21.0 21.6 H23.5 V23.1 H21.0 Z" fill="${winColor}" />

        <!-- Center Tallest Skyscraper -->
        <rect x="12.5" y="6.5" width="7.0" height="21.5" fill="${centerTower}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" stroke="${outline}" stroke-width="1.0" />
        <path d="M14.2 8.8 H17.8 V10.4 H14.2 Z M14.2 12.0 H17.8 V13.6 H14.2 Z M14.2 15.2 H17.8 V16.8 H14.2 Z M14.2 18.4 H17.8 V20.0 H14.2 Z M14.2 21.6 H17.8 V23.2 H14.2 Z" fill="${winColor}" />

        <!-- Wing Windows & Ground Baseline -->
        <rect x="4.0" y="19.0" width="1.5" height="1.6" fill="${winColor}" />
        <rect x="4.0" y="22.2" width="1.5" height="1.6" fill="${winColor}" />
        <rect x="26.5" y="20.4" width="1.5" height="1.6" fill="${winColor}" />
        <rect x="26.5" y="23.2" width="1.5" height="1.6" fill="${winColor}" />
        <line x1="2.0" y1="28.0" x2="30.0" y2="28.0" stroke="${outline}" stroke-width="1.2" />
      </g>`;
    },
  },
  {
    id: 'derelict-house',
    char: '🏚',
    name: 'Derelict House',
    unicodeHex: 'U+1F3DA',
    category: 'objects-places',
    tags: ['derelict house', 'abandoned', 'haunted', 'broken', 'ruin', 'dilapidated', 'old', 'spooky', '🏚'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#64748B', fillSecondary: '#78350F', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Sagging Broken Roof -->
          <polygon points="16,5 3,14 8,14 16,9 24,14 29,14" />
          <rect x="5" y="14" width="22" height="13" />
          <!-- Boarded Windows with Cracks -->
          <rect x="8" y="16" width="5" height="5" />
          <line x1="7" y1="16" x2="14" y2="21" />
          <!-- Crooked Door -->
          <polygon points="17,20 22,19 22,27 17,27" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Weathered Grey Wall -->
        <rect x="5" y="13.5" width="22" height="13.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <!-- Broken Boarded Up Window -->
        <rect x="8" y="16" width="5.5" height="5" fill="#1E293B" />
        <line x1="7.5" y1="17.5" x2="14" y2="20" stroke="${c.secondary}" stroke-width="1.2" />
        <line x1="7.5" y1="20" x2="14" y2="17.5" stroke="${c.secondary}" stroke-width="1.2" />
        <!-- Crooked Leaning Open Doorway -->
        <polygon points="17.5,20 22.5,19 22.5,27 17.5,27" fill="#1E293B" stroke="#0F172A" stroke-width="1" />
        <!-- Sagged Weathered Roof with Missing Shingles -->
        <polygon points="16,5 3,14 29,14" fill="${c.secondary}" stroke="#451A03" stroke-width="1.2" />
        <polygon points="16,5 11,10 16,9 21,10" fill="#451A03" opacity="0.4" />
      </g>`;
    },
  },
  {
    id: 'classical-building',
    char: '🏛',
    name: 'Classical Building',
    unicodeHex: 'U+1F3DB',
    category: 'objects-places',
    tags: ['classical building', 'temple', 'courthouse', 'museum', 'bank', 'columns', 'greek', 'roman', 'architecture', '🏛'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#E2E8F0', fillSecondary: '#94A3B8', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Pediment Triangle -->
          <polygon points="16,4 3,11 29,11" />
          <!-- Architrave Frieze -->
          <rect x="4" y="11" width="24" height="3" />
          <!-- Columns -->
          <line x1="7" y1="14" x2="7" y2="24" />
          <line x1="13" y1="14" x2="13" y2="24" />
          <line x1="19" y1="14" x2="19" y2="24" />
          <line x1="25" y1="14" x2="25" y2="24" />
          <!-- Base Steps Plinth -->
          <rect x="3" y="24" width="26" height="4" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Triangular Pediment Gabled Roof -->
        <polygon points="16,4 3,11 29,11" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <circle cx="16" cy="8.5" r="1.2" fill="${c.secondary}" />
        <!-- Architrave / Frieze Entablature Beam -->
        <rect x="4" y="11" width="24" height="2.5" fill="${c.secondary}" stroke="${c.stroke}" stroke-width="1" />
        <!-- 4 Classical Fluted Columns -->
        <rect x="6" y="13.5" width="2.5" height="10.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <rect x="11.8" y="13.5" width="2.5" height="10.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <rect x="17.8" y="13.5" width="2.5" height="10.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <rect x="23.5" y="13.5" width="2.5" height="10.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <!-- Stepped Base Plinth Podium -->
        <rect x="3.5" y="24" width="25" height="2" fill="${c.secondary}" stroke="${c.stroke}" stroke-width="0.8" />
        <rect x="2" y="26" width="28" height="2.5" rx="0.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1" />
      </g>`;
    },
  },
  {
    id: 'desert',
    char: '🏜',
    name: 'Desert',
    unicodeHex: 'U+1F3DC',
    category: 'sports-travel',
    tags: ['desert', 'cactus', 'sand', 'dunes', 'dry', 'sun', 'sahara', 'arid', 'wilderness', 'nature', '🏜'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#F59E0B',
        fillSecondary: '#16A34A',
        fillAccent: '#FDE047',
        stroke: '#92400E',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Framed scenic desert vignette matching 🏞 national-park card style
      const mesaPath = 'M4 17.5 H7.8 L9.0 13.5 H14.2 L15.4 17.5 H28';
      const duneBack = 'M4 20.5 Q10.5 17.6 17.5 19.6 Q23.5 21.4 28.0 17.6 V28.0 H4.0 Z';
      const duneFront = 'M4 24.4 Q11.0 21.4 19.0 24.0 Q24.0 25.6 28.0 22.8 V28.0 H4.0 Z';
      const cactusPath =
        'M9.0 26.2 V18.6 H7.2 C6.2 18.6 5.6 18.0 5.6 17.0 V14.6 C5.6 13.8 6.2 13.2 6.8 13.2 C7.4 13.2 8.0 13.8 8.0 14.6 V16.4 H9.0 V11.6 C9.0 10.6 9.6 9.8 10.4 9.8 C11.2 9.8 11.8 10.6 11.8 11.6 V15.4 H12.8 V13.6 C12.8 12.8 13.4 12.2 14.0 12.2 C14.6 12.2 15.2 12.8 15.2 13.6 V16.0 C15.2 17.0 14.6 17.6 13.6 17.6 H11.8 V26.2 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <defs>
            <clipPath id="wimoji-desert-clip-outline">
              <rect x="4" y="4" width="24" height="24" rx="4" />
            </clipPath>
            <mask id="wimoji-desert-mask-outline" maskUnits="userSpaceOnUse" x="4" y="4" width="24" height="24">
              <rect x="4" y="4" width="24" height="24" fill="#FFFFFF" />
              <path d="${cactusPath}" fill="#000000" />
            </mask>
          </defs>
          <g clip-path="url(#wimoji-desert-clip-outline)">
            <!-- Blazing Sun -->
            <circle cx="22.8" cy="8.8" r="2.6" stroke-width="${fine}" />
            <!-- Distant Mesa & Sand Dunes Masked Behind Cactus -->
            <g mask="url(#wimoji-desert-mask-outline)">
              <path d="${mesaPath}" stroke-width="${fine}" />
              <path d="M4 20.5 Q10.5 17.6 17.5 19.6 Q23.5 21.4 28.0 17.6" />
              <path d="M4 24.4 Q11.0 21.4 19.0 24.0 Q24.0 25.6 28.0 22.8" stroke-width="${fine}" />
            </g>
            <!-- Saguaro Cactus -->
            <path d="${cactusPath}" stroke-width="${fine}" />
          </g>
          <rect x="4" y="4" width="24" height="24" rx="4" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <defs>
            <clipPath id="wimoji-desert-clip-silhouette">
              <rect x="4" y="4" width="24" height="24" rx="4" />
            </clipPath>
          </defs>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />
          <g clip-path="url(#wimoji-desert-clip-silhouette)">
            <circle cx="22.8" cy="8.8" r="2.7" fill="#FFFFFF" />
            <path d="M4 17.5 H7.8 L9.0 13.5 H14.2 L15.4 17.5 H28 V20.5 H4 Z" fill="#FFFFFF" opacity="0.45" />
            <path d="M4 20.5 Q10.5 17.6 17.5 19.6 Q23.5 21.4 28.0 17.6" fill="none" stroke="#FFFFFF" stroke-width="1.0" />
            <path d="M4 24.4 Q11.0 21.4 19.0 24.0 Q24.0 25.6 28.0 22.8" fill="none" stroke="#FFFFFF" stroke-width="0.9" opacity="0.7" />
            <path d="${cactusPath}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.7" />
          </g>
        </g>`;
      }

      const skyTop = isDuotone ? c.secondary : '#FDE68A';
      const skyBot = isDuotone ? '#FFFFFF' : '#FDBA74';
      const sunFill = isDuotone ? c.accent : c.accent;
      const mesaFill = isDuotone ? c.primary : '#EA580C';
      const dune1Fill = c.primary;
      const dune2Fill = isDuotone ? c.stroke : '#D97706';
      const cactusFill = isDuotone ? c.secondary : c.secondary;

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-desert-clip-${opts.style}">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <linearGradient id="wimoji-desert-sky-${opts.style}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${skyTop}" />
            <stop offset="100%" stop-color="${skyBot}" />
          </linearGradient>
        </defs>

        <g clip-path="url(#wimoji-desert-clip-${opts.style})">
          <!-- Warm Desert Sky -->
          <rect x="4" y="4" width="24" height="24" fill="url(#wimoji-desert-sky-${opts.style})" fill-opacity="${isDuotone ? '0.45' : '1'}" />

          <!-- Blazing Desert Sun -->
          <circle cx="22.8" cy="8.8" r="2.8" fill="${sunFill}" stroke="#F59E0B" stroke-width="0.6" />

          <!-- Distant Flat-Top Desert Mesa -->
          <path d="M4 21.0 V17.5 H7.8 L9.0 13.5 H14.2 L15.4 17.5 H28 V21.0 Z" fill="${mesaFill}" opacity="${isDuotone ? '0.35' : '0.42'}" />

          <!-- Layered Golden Sand Dunes -->
          <path d="${duneBack}" fill="${dune1Fill}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
          <path d="${duneFront}" fill="${dune2Fill}" opacity="${isDuotone ? '0.68' : '0.85'}" />

          <!-- Foreground Saguaro Cactus -->
          <path d="${cactusPath}" fill="${cactusFill}" stroke="#15803D" stroke-width="0.65" />
          <line x1="10.4" y1="11.2" x2="10.4" y2="25.4" stroke="#86EFAC" stroke-width="0.55" opacity="0.55" />
        </g>
        <rect x="4" y="4" width="24" height="24" rx="4" fill="none" stroke="${c.stroke}" stroke-width="0.9" opacity="0.5" />
      </g>`;
    },
  },
  {
    id: 'desert-island',
    char: '🏝',
    name: 'Desert Island',
    unicodeHex: 'U+1F3DD',
    category: 'sports-travel',
    tags: ['desert island', 'island', 'tropical', 'palm tree', 'beach', 'ocean', 'paradise', 'vacation', '🏝'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#16A34A', fillSecondary: '#FDE68A', fillAccent: '#0284C7', stroke: '#1E293B' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Sandy Mound & Water -->
          <path d="M2 26c6-1 14-1 20 0s6 1 8 0" />
          <path d="M4 26c3-4 13-4 17 0" />
          <!-- Palm Tree Trunk & Fronds -->
          <path d="M12 25c2-6 5-11 9-13" />
          <path d="M21 12c-3-3-8-2-10 1" />
          <path d="M21 12c2-4 6-4 9-2" />
          <path d="M21 12c-1 3-1 6 2 8" />
          <path d="M21 12c3 1 7 4 6 8" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Ocean Waves Beneath -->
        <path d="M2 27c4-1 9-1 14 0s8 1 14 0" stroke="${c.accent}" stroke-width="2" fill="none" />
        <!-- Sandy Island Mound -->
        <path d="M4 26c3.5-4.5 13-4.5 17 0H4z" fill="${c.secondary}" stroke="#D97706" stroke-width="1" />
        <!-- Leaning Curved Palm Trunk -->
        <path d="M12 25c2.5-6 5.5-10.5 9-13" stroke="#78350F" stroke-width="2.5" fill="none" />
        <!-- Green Palm Leaf Fronds -->
        <path d="M21 12c-3.5-3.5-9-2-11 1" stroke="${c.primary}" stroke-width="2.2" fill="none" />
        <path d="M21 12c2-4 7-4 9.5-1.5" stroke="${c.primary}" stroke-width="2.2" fill="none" />
        <path d="M21 12c-1 3.5-1 6.5 2 8.5" stroke="${c.primary}" stroke-width="2.2" fill="none" />
        <path d="M21 12c3.5 1 7.5 4 6.5 8" stroke="${c.primary}" stroke-width="2.2" fill="none" />
        <!-- Brown Coconuts -->
        <circle cx="20" cy="13.5" r="1.2" fill="#451A03" />
        <circle cx="22.2" cy="13.2" r="1.2" fill="#451A03" />
      </g>`;
    },
  },
  {
    id: 'national-park',
    char: '🏞',
    name: 'National Park',
    unicodeHex: 'U+1F3DE',
    category: 'sports-travel',
    tags: ['national park', 'nature', 'landscape', 'mountain', 'river', 'valley', 'forest', 'trees', 'scenery', 'park', '🏞'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#16A34A',
        fillSecondary: '#0284C7',
        fillAccent: '#64748B',
        stroke: '#1E293B',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      const mtnBack = 'M15.5 18 L21.8 8.8 L28.5 18 Z';
      const mtnMain = 'M3.5 18 L11.5 6.8 L19.8 18 Z';
      const valleyPath = 'M3.5 18 Q16 15.8 28.5 18.2 V28.5 H3.5 Z';
      const riverPath = 'M14.2 17.0 Q17.6 19.6 13.8 22.6 Q10.6 25.2 16.4 28.4 H22.6 Q16.6 25.0 18.8 22.4 Q21.2 19.5 16.5 17.0 Z';
      const treeLeft = 'M7.5 17.5 L5.0 22.0 H6.5 L4.2 26.2 H10.8 L8.5 22.0 H10.0 Z';
      const treeRight = 'M24.2 18.8 L22.2 22.6 H23.4 L21.6 26.0 H26.8 L25.0 22.6 H26.2 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <defs>
            <clipPath id="wimoji-natpark-clip-outline">
              <rect x="4" y="4" width="24" height="24" rx="4" />
            </clipPath>
            <mask id="wimoji-natpark-mtn-mask" maskUnits="userSpaceOnUse" x="4" y="4" width="24" height="24">
              <rect x="4" y="4" width="24" height="24" fill="#FFFFFF" />
              <path d="${mtnMain}" fill="#000000" />
            </mask>
            <mask id="wimoji-natpark-valley-mask" maskUnits="userSpaceOnUse" x="4" y="4" width="24" height="24">
              <rect x="4" y="4" width="24" height="24" fill="#FFFFFF" />
              <path d="${treeLeft}" fill="#000000" />
              <path d="${treeRight}" fill="#000000" />
            </mask>
          </defs>
          <g clip-path="url(#wimoji-natpark-clip-outline)">
            <circle cx="24.2" cy="7.5" r="1.7" stroke-width="${fine}" />
            <g mask="url(#wimoji-natpark-mtn-mask)">
              <path d="M15.5 18 L21.8 8.8 L28.5 18" />
            </g>
            <path d="M3.5 18 L11.5 6.8 L19.8 18" />
            <path d="M8.8 10.6 L10.6 11.8 L11.5 10.2 L13.0 11.6 L14.4 10.8" stroke-width="${fine}" />
            <g mask="url(#wimoji-natpark-valley-mask)">
              <path d="M3.5 18 Q16 15.8 28.5 18.2" stroke-width="${fine}" />
              <path d="M14.2 17.0 Q17.6 19.6 13.8 22.6 Q10.6 25.2 16.4 28.4" stroke-width="${fine}" />
              <path d="M16.5 17.0 Q21.2 19.5 18.8 22.4 Q16.6 25.0 22.6 28.4" stroke-width="${fine}" />
            </g>
            <path d="${treeLeft}" stroke-width="${fine}" />
            <path d="${treeRight}" stroke-width="${fine}" />
          </g>
          <rect x="4" y="4" width="24" height="24" rx="4" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <defs>
            <clipPath id="wimoji-natpark-clip-silhouette">
              <rect x="4" y="4" width="24" height="24" rx="4" />
            </clipPath>
          </defs>
          <rect x="4" y="4" width="24" height="24" rx="4" fill="${c.primary}" />
          <g clip-path="url(#wimoji-natpark-clip-silhouette)">
            <circle cx="24.2" cy="7.4" r="1.7" fill="#FFFFFF" />
            <path d="${mtnBack}" fill="#FFFFFF" opacity="0.65" />
            <path d="${mtnMain}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.6" />
            <path d="M11.5 6.8 L8.5 11.0 L10.4 12.0 L11.5 10.4 L12.8 11.8 L14.4 10.8 Z" fill="${c.primary}" opacity="0.35" />
            <path d="M4.0 18 Q16 15.8 28.0 18.2" fill="none" stroke="${c.primary}" stroke-width="0.9" />
            <path d="${riverPath}" fill="#FFFFFF" />
            <path d="${treeLeft}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.7" />
            <path d="${treeRight}" fill="#FFFFFF" stroke="${c.primary}" stroke-width="0.7" />
          </g>
        </g>`;
      }

      const skyTop = isDuotone ? c.secondary : '#38BDF8';
      const skyBot = isDuotone ? '#FFFFFF' : '#BAE6FD';
      const mtnLight = isDuotone ? c.accent : '#64748B';
      const mtnDark = isDuotone ? c.stroke : '#475569';
      const valleyFill = c.primary;
      const riverFill = isDuotone ? c.secondary : '#0EA5E9';
      const treeFill = isDuotone ? c.stroke : '#15803D';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-natpark-clip-${opts.style}">
            <rect x="4" y="4" width="24" height="24" rx="4" />
          </clipPath>
          <linearGradient id="wimoji-natpark-sky-${opts.style}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${skyTop}" />
            <stop offset="100%" stop-color="${skyBot}" />
          </linearGradient>
        </defs>
        <g clip-path="url(#wimoji-natpark-clip-${opts.style})">
          <!-- Clear Blue Sky & Sun -->
          <rect x="4" y="4" width="24" height="24" fill="url(#wimoji-natpark-sky-${opts.style})" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
          <circle cx="24.2" cy="7.4" r="1.8" fill="#FEF08A" />

          <!-- Mountain Peaks -->
          <path d="${mtnBack}" fill="${mtnDark}" />
          <path d="M21.8 8.8 L19.4 12.2 L21.2 13.0 L22.0 11.8 L24.2 12.4 Z" fill="#F8FAFC" opacity="0.9" />
          <path d="${mtnMain}" fill="${mtnLight}" />
          <path d="M11.5 6.8 L11.5 18 H19.8 Z" fill="${mtnDark}" opacity="0.45" />
          <path d="M11.5 6.8 L8.5 11.0 L10.4 12.0 L11.5 10.4 L12.8 11.8 L14.4 10.8 Z" fill="#FFFFFF" />

          <!-- Alpine Valley Meadow & Winding River -->
          <path d="${valleyPath}" fill="${valleyFill}" />
          <path d="${riverPath}" fill="${riverFill}" />
          <path d="M15.4 18.0 Q17.6 20.0 15.8 22.5 Q14.2 24.8 18.5 27.6" fill="none" stroke="#E0F2FE" stroke-width="0.6" opacity="0.7" />

          <!-- Foreground Evergreen Pine Trees -->
          <rect x="7.0" y="26.0" width="1.1" height="2.4" fill="#78350F" />
          <path d="${treeLeft}" fill="${treeFill}" />
          <rect x="23.7" y="25.8" width="1.0" height="2.4" fill="#78350F" />
          <path d="${treeRight}" fill="${treeFill}" />
        </g>
      </g>`;
    },
  },
  {
    id: 'stadium',
    char: '🏟',
    name: 'Stadium',
    unicodeHex: 'U+1F3DF',
    category: 'sports-travel',
    tags: ['stadium', 'arena', 'sports', 'football', 'soccer', 'pitch', 'field', 'stands', 'cheer', 'colosseum', '🏟'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#16A34A',
        fillSecondary: '#E2E8F0',
        fillAccent: '#EF4444',
        stroke: '#1E293B',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Floodlight Towers -->
          <line x1="6.5" y1="11.5" x2="6.5" y2="6.5" stroke-width="${fine}" />
          <rect x="4.5" y="4.5" width="4" height="2.2" rx="0.4" stroke-width="${fine}" />
          <line x1="25.5" y1="11.5" x2="25.5" y2="6.5" stroke-width="${fine}" />
          <rect x="23.5" y="4.5" width="4" height="2.2" rx="0.4" stroke-width="${fine}" />
          <!-- 3D Arena Wall & Roof Rim -->
          <path d="M3 16.5 V20.5 C3 25.0 8.8 28.0 16 28.0 C23.2 28.0 29 25.0 29 20.5 V16.5" />
          <ellipse cx="16" cy="16.2" rx="13" ry="7.2" />
          <ellipse cx="16" cy="16.2" rx="8.6" ry="4.4" stroke-width="${fine}" />
          <line x1="16" y1="11.8" x2="16" y2="20.6" stroke-width="${fine}" />
          <ellipse cx="16" cy="16.2" rx="2.0" ry="1.1" stroke-width="${fine}" />
          <!-- Facade Arches -->
          <path d="M7.5 23.8 V25.8 M11.5 25.2 V27.4 M16 25.8 V28.0 M20.5 25.2 V27.4 M24.5 23.8 V25.8" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <line x1="6.5" y1="12" x2="6.5" y2="6.5" stroke="${c.primary}" stroke-width="1.3" />
          <rect x="4.2" y="4.2" width="4.6" height="2.5" rx="0.5" fill="${c.primary}" />
          <line x1="25.5" y1="12" x2="25.5" y2="6.5" stroke="${c.primary}" stroke-width="1.3" />
          <rect x="23.2" y="4.2" width="4.6" height="2.5" rx="0.5" fill="${c.primary}" />
          <path d="M3 16.5 V20.5 C3 25.0 8.8 28.0 16 28.0 C23.2 28.0 29 25.0 29 20.5 V16.5 Z" fill="${c.primary}" />
          <ellipse cx="16" cy="16.2" rx="13" ry="7.2" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.7" />
          <ellipse cx="16" cy="16.2" rx="8.6" ry="4.4" fill="#FFFFFF" />
          <line x1="16" y1="11.8" x2="16" y2="20.6" stroke="${c.primary}" stroke-width="0.7" />
          <ellipse cx="16" cy="16.2" rx="2.1" ry="1.2" fill="none" stroke="${c.primary}" stroke-width="0.7" />
          <path d="M7.5 23.8 V25.8 M11.5 25.2 V27.4 M16 25.8 V28.0 M20.5 25.2 V27.4 M24.5 23.8 V25.8" stroke="#FFFFFF" stroke-width="0.85" />
        </g>`;
      }

      const wallFill = isDuotone ? c.secondary : '#CBD5E1';
      const wallDark = isDuotone ? c.stroke : '#94A3B8';
      const rimFill = isDuotone ? '#F8FAFC' : '#F1F5F9';
      const standsFill = isDuotone ? c.accent : '#EF4444';
      const pitchFill = c.primary;
      const pitchStroke = isDuotone ? c.stroke : '#15803D';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Rear Floodlight Masts -->
        <line x1="6.5" y1="12.5" x2="6.5" y2="6.5" stroke="#64748B" stroke-width="1.35" />
        <rect x="4.2" y="4.2" width="4.6" height="2.6" rx="0.5" fill="#FEF08A" stroke="#D97706" stroke-width="0.6" />
        <line x1="25.5" y1="12.5" x2="25.5" y2="6.5" stroke="#64748B" stroke-width="1.35" />
        <rect x="23.2" y="4.2" width="4.6" height="2.6" rx="0.5" fill="#FEF08A" stroke="#D97706" stroke-width="0.6" />

        <!-- Exterior Stadium Wall -->
        <path d="M3 16.2 V20.5 C3 25.0 8.8 28.0 16 28.0 C23.2 28.0 29 25.0 29 20.5 V16.2 Z" fill="${wallFill}" stroke="${wallDark}" stroke-width="0.85" />
        <!-- Rhythmic Architectural Facade Piers -->
        <g stroke="${wallDark}" stroke-width="0.85" opacity="0.75">
          <line x1="7.5" y1="22.8" x2="7.5" y2="25.6" />
          <line x1="11.5" y1="24.2" x2="11.5" y2="27.2" />
          <line x1="16.0" y1="24.8" x2="16.0" y2="27.8" />
          <line x1="20.5" y1="24.2" x2="20.5" y2="27.2" />
          <line x1="24.5" y1="22.8" x2="24.5" y2="25.6" />
        </g>

        <!-- Roof Canopy Rim -->
        <ellipse cx="16" cy="16.2" rx="13" ry="7.2" fill="${rimFill}" stroke="${wallDark}" stroke-width="0.85" />
        <!-- Inner Grandstand Seating Tier -->
        <ellipse cx="16" cy="16.3" rx="11.0" ry="5.8" fill="${standsFill}" opacity="${isDuotone ? '0.65' : '0.88'}" />
        <!-- Recessed Soccer Pitch -->
        <ellipse cx="16" cy="16.5" rx="8.4" ry="4.2" fill="${pitchFill}" stroke="${pitchStroke}" stroke-width="0.7" />
        <!-- Crisp Field Markings -->
        <g stroke="#FFFFFF" stroke-width="0.55" fill="none" opacity="0.9">
          <line x1="16" y1="12.3" x2="16" y2="20.7" />
          <ellipse cx="16" cy="16.5" rx="2.0" ry="1.1" />
          <rect x="8.6" y="15.1" width="1.6" height="2.8" />
          <rect x="21.8" y="15.1" width="1.6" height="2.8" />
        </g>
      </g>`;
    },
  },
];
