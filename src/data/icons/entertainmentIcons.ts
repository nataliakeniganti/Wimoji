import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const entertainmentIcons: WimojiIconDef[] = [
  {
    id: 'carousel-horse',
    char: '🎠',
    name: 'Carousel Horse',
    unicodeHex: 'U+1F3A0',
    category: 'sports-travel',
    tags: ['carousel', 'horse', 'amusement park', 'carnival', 'ride', 'fair', 'fun', 'merry-go-round', '🎠'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#F8FAFC',
        fillSecondary: '#FBBF24',
        fillAccent: '#EF4444',
        stroke: '#334155',
      });
      const badge = getBadgeMarkup(opts);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // Original Wimoji 32x32 carousel horse geometry (prancing left on a striped brass pole)
      const horseBody =
        'M8.6 7.4 L9.5 5.6 L10.4 7.6 ' +
        'C11.6 8.8 12.2 11.4 12.8 13.6 ' +
        'C14.5 14.3 17.5 14.2 19.8 13.4 ' +
        'C21.8 12.8 23.4 14.4 23.0 17.0 ' +
        'C23.8 18.8 25.0 21.8 26.8 25.4 ' +
        'C27.1 26.0 26.1 26.5 25.6 25.8 ' +
        'C24.0 22.8 22.8 20.2 21.6 18.4 ' +
        'C18.6 19.2 14.6 19.2 11.4 17.8 ' +
        'C9.4 17.8 7.8 18.4 7.2 19.2 ' +
        'C7.8 20.4 8.6 21.6 9.0 22.6 ' +
        'C9.2 23.2 8.1 23.6 7.7 22.9 ' +
        'C7.1 21.6 6.2 20.1 5.8 19.1 ' +
        'C5.6 18.5 6.4 17.4 9.0 16.0 ' +
        'C8.4 14.4 7.8 13.2 7.2 12.8 ' +
        'C5.8 13.4 4.5 13.4 4.1 12.4 ' +
        'C3.8 11.6 4.6 10.6 5.8 9.8 ' +
        'C6.6 8.6 7.6 7.8 8.6 7.4 Z';

      const farForeleg = 'M11.8 17.2 L10.0 21.0 L11.4 24.8 L12.6 24.5 L11.5 21.1 L13.1 17.7 Z';
      const farHindleg = 'M20.4 17.8 L22.0 21.4 L23.5 25.0 L24.6 24.6 L23.3 21.0 L21.8 17.6 Z';
      const mane =
        'M9.8 6.8 C11.4 7.1 12.8 8.4 12.8 10.1 C13.5 10.8 13.8 12.2 13.0 13.6 ' +
        'C12.2 12.5 11.6 10.6 10.4 7.6 Z';
      const tail =
        'M22.4 14.0 C24.8 13.2 27.6 14.4 27.2 17.2 C27.0 18.8 25.8 20.1 24.6 20.8 ' +
        'C24.8 19.1 24.6 17.4 23.0 16.6 Z';
      const saddle =
        'M12.6 13.7 C14.5 14.4 17.4 14.3 19.5 13.5 C19.8 15.6 18.7 17.5 16.2 17.7 ' +
        'C13.7 17.9 12.4 16.0 12.6 13.7 Z';

      if (isOutline) {
        const sw = Math.max(1.0, opts.strokeWidth * 0.72);
        const fine = Math.max(0.75, sw * 0.7);
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Brass Pole above and below horse -->
          <circle cx="15.5" cy="3.2" r="1.2" />
          <line x1="15.5" y1="4.4" x2="15.5" y2="14.1" />
          <line x1="15.5" y1="18.9" x2="15.5" y2="29.0" />
          <line x1="13.8" y1="29.0" x2="17.2" y2="29.0" stroke-width="${fine}" />
          <!-- Far Legs -->
          <path d="M11.6 17.7 L10.0 21.0 L11.4 24.8" />
          <path d="M21.0 18.2 L22.2 21.4 L23.6 24.9" />
          <!-- Horse Silhouette -->
          <path d="${horseBody}" />
          <!-- Mane, Tail & Saddle -->
          <path d="${mane}" stroke-width="${fine}" />
          <path d="${tail}" stroke-width="${fine}" />
          <path d="${saddle}" stroke-width="${fine}" />
          <!-- Bridle & Eye -->
          <path d="M5.4 10.6 L6.8 12.7" stroke-width="${fine}" />
          <path d="M6.8 12.4 Q9.8 14.4 12.8 14.4" stroke-width="${fine}" />
          <circle cx="7.4" cy="10.0" r="0.6" fill="${c.stroke}" stroke="none" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <!-- Pole -->
          <circle cx="15.5" cy="3.2" r="1.35" fill="${c.primary}" />
          <rect x="14.8" y="4.2" width="1.4" height="25.0" rx="0.7" fill="${c.primary}" />
          <!-- Far Legs -->
          <path d="${farForeleg}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.6" />
          <path d="${farHindleg}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.6" />
          <!-- Mane & Tail -->
          <path d="${mane}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.75" />
          <path d="${tail}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.75" />
          <!-- Horse Body -->
          <path d="${horseBody}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.95" />
          <!-- Cutout Saddle & Eye -->
          <path d="${saddle}" fill="${c.primary}" stroke="#FFFFFF" stroke-width="0.9" />
          <circle cx="7.4" cy="10.0" r="0.65" fill="#FFFFFF" />
        </g>`;
      }

      const outline = c.stroke;
      const horseFill = isDuotone ? c.primary : c.primary;
      const horseOpacity = isDuotone ? c.duotoneOpacity : '1';
      const farLegFill = isDuotone ? c.primary : '#E2E8F0';
      const poleFill = c.secondary;
      const poleStripe = isDuotone ? c.accent : '#F97316';
      const maneTailFill = c.accent;
      const saddleFill = isDuotone ? c.secondary : '#3B82F6';
      const saddleTrim = isDuotone ? c.accent : '#FBBF24';
      const hoofFill = isDuotone ? c.stroke : '#475569';
      const eyeFill = isDuotone ? c.stroke : '#1E293B';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Upper & Lower Brass Pole -->
        <rect x="14.75" y="4.2" width="1.5" height="24.8" rx="0.75" fill="${poleFill}" stroke="${outline}" stroke-width="0.85" />
        <!-- Diagonal Candy Stripes on Pole -->
        <polygon points="14.9,6.2 16.1,5.5 16.1,7.0 14.9,7.7" fill="${poleStripe}" />
        <polygon points="14.9,9.6 16.1,8.9 16.1,10.4 14.9,11.1" fill="${poleStripe}" />
        <polygon points="14.9,21.2 16.1,20.5 16.1,22.0 14.9,22.7" fill="${poleStripe}" />
        <polygon points="14.9,24.6 16.1,23.9 16.1,25.4 14.9,26.1" fill="${poleStripe}" />
        <circle cx="15.5" cy="3.2" r="1.4" fill="${poleFill}" stroke="${outline}" stroke-width="0.9" />
        <rect x="13.8" y="28.3" width="3.4" height="1.1" rx="0.55" fill="${poleFill}" stroke="${outline}" stroke-width="0.75" />

        <!-- Far-Side Legs (Shaded for Depth) -->
        <path d="${farForeleg}" fill="${farLegFill}" stroke="${outline}" stroke-width="0.95" />
        <path d="${farHindleg}" fill="${farLegFill}" stroke="${outline}" stroke-width="0.95" />
        <circle cx="11.8" cy="24.7" r="0.8" fill="${hoofFill}" />
        <circle cx="24.0" cy="24.8" r="0.8" fill="${hoofFill}" />

        <!-- Flowing Mane & Tail -->
        <path d="${mane}" fill="${maneTailFill}" stroke="${outline}" stroke-width="0.95" />
        <path d="${tail}" fill="${maneTailFill}" stroke="${outline}" stroke-width="0.95" />
        <path d="M24.2 15.2 C25.6 15.2 26.1 16.5 25.5 18.1" fill="none" stroke="#FCA5A5" stroke-width="0.7" />

        <!-- Main Painted Horse Body -->
        <path d="${horseBody}" fill="${horseFill}" fill-opacity="${horseOpacity}" stroke="${outline}" stroke-width="1.05" />

        <!-- Near-Side Hooves -->
        <circle cx="8.3" cy="22.8" r="0.85" fill="${hoofFill}" />
        <circle cx="26.2" cy="25.6" r="0.85" fill="${hoofFill}" />

        <!-- Ornate Saddle Blanket & Gold Trim -->
        <path d="${saddle}" fill="${saddleFill}" stroke="${outline}" stroke-width="0.95" />
        <path d="M13.2 14.6 C14.6 16.8 17.6 16.8 18.9 14.4" fill="none" stroke="${saddleTrim}" stroke-width="1.0" />

        <!-- Bridle Strap, Reins, Eye & Nostril -->
        <path d="M5.4 10.4 L6.9 12.7" fill="none" stroke="${saddleTrim}" stroke-width="1.05" />
        <path d="M6.8 12.4 Q9.8 14.5 12.8 14.5" fill="none" stroke="${saddleTrim}" stroke-width="0.95" />
        <circle cx="7.4" cy="10.0" r="0.7" fill="${eyeFill}" />
        <circle cx="7.2" cy="9.8" r="0.22" fill="#FFFFFF" />
        <circle cx="4.9" cy="12.2" r="0.35" fill="${outline}" />
      </g>`;
    },
  },
  {
    id: 'ferris-wheel',
    char: '🎡',
    name: 'Ferris Wheel',
    unicodeHex: 'U+1F3A1',
    category: 'sports-travel',
    tags: ['ferris wheel', 'amusement park', 'carnival', 'fair', 'wheel', 'ride', 'observation', '🎡'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#38BDF8', fillSecondary: '#EF4444', stroke: '#0284C7' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="13" r="10" />
          <circle cx="16" cy="13" r="2.5" />
          <line x1="16" y1="3" x2="16" y2="23" />
          <line x1="6" y1="13" x2="26" y2="13" />
          <line x1="9" y1="6" x2="23" y2="20" />
          <line x1="23" y1="6" x2="9" y2="20" />
          <!-- Support Legs -->
          <line x1="16" y1="13" x2="8" y2="29" />
          <line x1="16" y1="13" x2="24" y2="29" />
          <line x1="6" y1="29" x2="26" y2="29" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Support Legs & Base -->
        <line x1="6" y1="29" x2="26" y2="29" stroke="#64748B" stroke-width="2" stroke-linecap="round" />
        <line x1="16" y1="13" x2="8.5" y2="29" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round" />
        <line x1="16" y1="13" x2="23.5" y2="29" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round" />
        <!-- Big Wheel Rim Outer & Inner -->
        <circle cx="16" cy="13" r="10.5" fill="none" stroke="${c.primary}" stroke-width="1.8" />
        <circle cx="16" cy="13" r="6" fill="none" stroke="${c.primary}" stroke-width="1" stroke-dasharray="2 2" />
        <!-- Spokes -->
        <line x1="16" y1="2.5" x2="16" y2="23.5" stroke="#94A3B8" stroke-width="1.2" />
        <line x1="5.5" y1="13" x2="26.5" y2="13" stroke="#94A3B8" stroke-width="1.2" />
        <line x1="8.5" y1="5.5" x2="23.5" y2="20.5" stroke="#94A3B8" stroke-width="1.2" />
        <line x1="23.5" y1="5.5" x2="8.5" y2="20.5" stroke="#94A3B8" stroke-width="1.2" />
        <!-- Passenger Cabins (Red & Yellow) -->
        <circle cx="16" cy="2.5" r="1.8" fill="${c.secondary}" />
        <circle cx="16" cy="23.5" r="1.8" fill="${c.secondary}" />
        <circle cx="5.5" cy="13" r="1.8" fill="#FBBF24" />
        <circle cx="26.5" cy="13" r="1.8" fill="#FBBF24" />
        <circle cx="8.5" cy="5.5" r="1.8" fill="${c.secondary}" />
        <circle cx="23.5" cy="20.5" r="1.8" fill="${c.secondary}" />
        <circle cx="23.5" cy="5.5" r="1.8" fill="#FBBF24" />
        <circle cx="8.5" cy="20.5" r="1.8" fill="#FBBF24" />
        <!-- Central Hub -->
        <circle cx="16" cy="13" r="3" fill="#0F172A" stroke="#FBBF24" stroke-width="1" />
      </g>`;
    },
  },
  {
    id: 'roller-coaster',
    char: '🎢',
    name: 'Roller Coaster',
    unicodeHex: 'U+1F3A2',
    category: 'sports-travel',
    tags: ['roller coaster', 'amusement park', 'carnival', 'ride', 'thrill', 'tracks', 'train', '🎢'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#38BDF8', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M3 27C7 16 12 6 17 6s8 14 12 14" />
          <line x1="6" y1="21" x2="6" y2="29" />
          <line x1="12" y1="10" x2="12" y2="29" />
          <line x1="17" y1="6" x2="17" y2="29" />
          <line x1="22" y1="12" x2="22" y2="29" />
          <rect x="13" y="3" width="7" height="4" rx="1" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Steel Truss Support Pillars -->
        <line x1="6" y1="20" x2="6" y2="28" stroke="#94A3B8" stroke-width="1.8" />
        <line x1="11" y1="11" x2="11" y2="28" stroke="#94A3B8" stroke-width="1.8" />
        <line x1="17" y1="6" x2="17" y2="28" stroke="#94A3B8" stroke-width="1.8" />
        <line x1="23" y1="14" x2="23" y2="28" stroke="#94A3B8" stroke-width="1.8" />
        <!-- Ground Base Line -->
        <line x1="2" y1="28" x2="30" y2="28" stroke="#64748B" stroke-width="2" stroke-linecap="round" />
        <!-- Curved Red Track Rails -->
        <path d="M3 26C8 15 12 6 17 6s8 14 12 14" stroke="${c.primary}" stroke-width="3" stroke-linecap="round" fill="none" />
        <!-- Coaster Car on Crest -->
        <rect x="13" y="2.5" width="7.5" height="4.5" rx="1.5" fill="${c.secondary}" stroke="#0284C7" stroke-width="0.8" />
        <circle cx="15" cy="7" r="1" fill="#0F172A" />
        <circle cx="18.5" cy="7" r="1" fill="#0F172A" />
        <circle cx="15" cy="4" r="0.8" fill="#FBBF24" />
        <circle cx="18" cy="4" r="0.8" fill="#FBBF24" />
      </g>`;
    },
  },
  {
    id: 'fishing-pole',
    char: '🎣',
    name: 'Fishing Pole',
    unicodeHex: 'U+1F3A3',
    category: 'sports-travel',
    tags: ['fishing', 'pole', 'rod', 'fish', 'hook', 'hobby', 'outdoor', 'sport', 'catch', '🎣'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#38BDF8', fillSecondary: '#D97706', stroke: '#0284C7' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M4 28L18 8C20 5 24 5 26 7" />
          <path d="M26 7v10c0 2-2 3-2 3" />
          <!-- Fish -->
          <path d="M19 19c3-2 7 0 9 2-2 2-6 4-9 2z" />
          <polygon points="28,21 31,19 31,23" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Fishing Rod Carbon Pole -->
        <path d="M4 28L18 8c2-3 5-3 7-1" stroke="${c.secondary}" stroke-width="2.2" stroke-linecap="round" fill="none" />
        <!-- Reel near handle -->
        <circle cx="7" cy="24" r="2.2" fill="#64748B" stroke="#334155" stroke-width="0.8" />
        <!-- Fishing Line -->
        <path d="M25 7v11" stroke="#94A3B8" stroke-width="1" stroke-dasharray="1 1" fill="none" />
        <!-- Caught Blue Fish Hooked -->
        <path d="M18 19c3-2.5 7.5-0.5 9.5 1.5-2 2-6.5 4-9.5 1.5z" fill="${c.primary}" stroke="#0284C7" stroke-width="0.8" />
        <polygon points="27.5,20.5 31,18 31,23" fill="${c.primary}" stroke="#0284C7" stroke-width="0.8" />
        <circle cx="20" cy="19.5" r="0.6" fill="#0F172A" />
      </g>`;
    },
  },
  {
    id: 'microphone',
    char: '🎤',
    name: 'Microphone',
    unicodeHex: 'U+1F3A4',
    category: 'time-media',
    tags: ['microphone', 'karaoke', 'sing', 'music', 'mic', 'audio', 'concert', 'voice', '🎤'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#94A3B8', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="21" cy="11" r="5" transform="rotate(-45 21 11)" />
          <polygon points="17,14 14,17 7,24 8,25 15,18 18,15" />
          <path d="M7 24l-3 3" />
        </g>`;
      }
      return `${badge}<g transform="rotate(-45 16 16)">
        <!-- Microphone Mesh Ball Grille -->
        <circle cx="16" cy="7.5" r="5.5" fill="${c.secondary}" stroke="#475569" stroke-width="1.2" />
        <line x1="11" y1="7.5" x2="21" y2="7.5" stroke="#334155" stroke-width="1" />
        <line x1="16" y1="2.5" x2="16" y2="12.5" stroke="#334155" stroke-width="1" />
        <!-- Handle Body (Blue) -->
        <polygon points="13.5,13 18.5,13 17,25 15,25" fill="${c.primary}" stroke="#1E40AF" stroke-width="1.2" />
        <!-- On/Off Switch -->
        <rect x="15" y="16" width="2" height="3" rx="0.5" fill="#FBBF24" />
        <!-- Cable Base -->
        <rect x="15" y="25" width="2" height="2" fill="#0F172A" />
      </g>`;
    },
  },
  {
    id: 'movie-camera',
    char: '🎥',
    name: 'Movie Camera',
    unicodeHex: 'U+1F3A5',
    category: 'time-media',
    tags: ['movie camera', 'film', 'cinema', 'video', 'recording', 'hollywood', 'director', 'camera', '🎥'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#334155', fillSecondary: '#64748B', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="4" y="12" width="16" height="12" rx="2" />
          <polygon points="20,15 28,11 28,21 20,17" />
          <circle cx="8" cy="8" r="3.5" />
          <circle cx="16" cy="8" r="3.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Dual Film Reels on Top -->
        <circle cx="8" cy="8" r="4.2" fill="${c.secondary}" stroke="#1E293B" stroke-width="1" />
        <circle cx="8" cy="8" r="1.5" fill="#F8FAFC" />
        <circle cx="16" cy="8" r="4.2" fill="${c.secondary}" stroke="#1E293B" stroke-width="1" />
        <circle cx="16" cy="8" r="1.5" fill="#F8FAFC" />
        <!-- Camera Body Housing -->
        <rect x="4" y="12" width="16" height="13" rx="2.5" fill="${c.primary}" stroke="#0F172A" stroke-width="1.2" />
        <circle cx="8" cy="18.5" r="2.2" fill="#1E293B" />
        <circle cx="14" cy="16" r="1.2" fill="#EF4444" />
        <!-- Projecting Lens Cone -->
        <polygon points="20,15 28.5,10.5 28.5,21.5 20,17" fill="${c.secondary}" stroke="#0F172A" stroke-width="1.2" />
        <!-- Lens glass highlight -->
        <ellipse cx="28.5" cy="16" rx="1" ry="5" fill="#38BDF8" />
      </g>`;
    },
  },
  {
    id: 'cinema',
    char: '🎦',
    name: 'Cinema',
    unicodeHex: 'U+1F3A6',
    category: 'time-media',
    tags: ['cinema', 'movie', 'film', 'theater', 'sign', 'screen', 'icon', 'symbol', '🎦'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#FFFFFF', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      if (o) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="3" y="3" width="26" height="26" rx="6" />
          <rect x="8.5" y="13.5" width="8.5" height="6.5" rx="1" />
          <polygon points="17,15 23.5,12.5 23.5,19 17,16.8" />
          <circle cx="10.2" cy="10.2" r="2" />
          <circle cx="15" cy="10.2" r="2" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Blue Square Badge Sign -->
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <!-- White Projector/Camera Silhouette Symbol -->
        <circle cx="10.2" cy="10.5" r="2.2" fill="${ink}" />
        <circle cx="15" cy="10.5" r="2.2" fill="${ink}" />
        <rect x="8.2" y="13.2" width="8.8" height="7.3" rx="1" fill="${ink}" />
        <polygon points="17,15 23.8,12 23.8,19.5 17,16.8" fill="${ink}" />
      </g>`;
    },
  },
  {
    id: 'headphone',
    char: '🎧',
    name: 'Headphone',
    unicodeHex: 'U+1F3A7',
    category: 'time-media',
    tags: ['headphones', 'headset', 'music', 'audio', 'sound', 'listen', 'earphones', 'gamer', '🎧'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#1E293B', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M5 18v-4C5 7.9 9.9 3 16 3s11 4.9 11 11v4" />
          <rect x="3" y="16" width="5" height="10" rx="2.5" />
          <rect x="24" y="16" width="5" height="10" rx="2.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Over-ear Headband Arch -->
        <path d="M5 18v-4C5 7.9 9.9 3 16 3s11 4.9 11 11v4" stroke="${c.secondary}" stroke-width="3" stroke-linecap="round" fill="none" />
        <!-- Left Ear Cushion & Cup -->
        <rect x="3" y="15" width="5.5" height="11" rx="2.8" fill="${c.primary}" stroke="#1E40AF" stroke-width="1.2" />
        <ellipse cx="5.5" cy="20.5" rx="1.5" ry="3.5" fill="#60A5FA" />
        <!-- Right Ear Cushion & Cup -->
        <rect x="23.5" y="15" width="5.5" height="11" rx="2.8" fill="${c.primary}" stroke="#1E40AF" stroke-width="1.2" />
        <ellipse cx="26.5" cy="20.5" rx="1.5" ry="3.5" fill="#60A5FA" />
      </g>`;
    },
  },
  {
    id: 'artist-palette',
    char: '🎨',
    name: 'Artist Palette',
    unicodeHex: 'U+1F3A8',
    category: 'time-media',
    tags: ['artist palette', 'art', 'paint', 'colors', 'painting', 'draw', 'creative', 'design', '🎨'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#D97706', fillSecondary: '#EF4444', stroke: '#B45309' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M16 4C9 4 4 9 4 16c0 6 5 12 11 12 2 0 4-2 4-4s1-3 3-3c4 0 6-3 6-7 0-6-5-10-12-10z" />
          <circle cx="21" cy="21" r="2" />
          <circle cx="10" cy="11" r="1.5" />
          <circle cx="15" cy="9" r="1.5" />
          <circle cx="21" cy="11" r="1.5" />
          <circle cx="9" cy="17" r="1.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Wooden Palette Board -->
        <path d="M16 4C9 4 4 9 4 16c0 6.5 5 12 11.5 12 2.5 0 4-2 4-4s1-3 3-3c4.5 0 6.5-3 6.5-7 0-6.5-5.5-10-13-10z" fill="${c.primary}" stroke="#92400E" stroke-width="1.2" />
        <!-- Thumb Hole -->
        <circle cx="21.5" cy="20" r="2.2" fill="#1E293B" />
        <!-- Colorful Paint Dabs -->
        <circle cx="9.5" cy="11" r="2" fill="${c.secondary}" />
        <circle cx="15" cy="8.5" r="2" fill="#FBBF24" />
        <circle cx="21" cy="11" r="2" fill="#22C55E" />
        <circle cx="9.5" cy="17" r="2" fill="#3B82F6" />
      </g>`;
    },
  },
  {
    id: 'top-hat',
    char: '🎩',
    name: 'Top Hat',
    unicodeHex: 'U+1F3A9',
    category: 'objects-places',
    tags: ['top hat', 'hat', 'magic', 'magician', 'gentleman', 'classy', 'formal', 'costume', '🎩'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#1E293B', fillSecondary: '#EF4444', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <ellipse cx="16" cy="23" rx="13" ry="3.5" />
          <path d="M8 22V8c0-1.5 3.5-3 8-3s8 1.5 8 3v14" />
          <ellipse cx="16" cy="8" rx="8" ry="2.5" />
          <path d="M8 18c2 1 5 1.5 8 1.5s6-0.5 8-1.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Wide Brim -->
        <ellipse cx="16" cy="23.5" rx="13" ry="3.8" fill="${c.primary}" stroke="#020617" stroke-width="1.2" />
        <!-- Tall Cylinder Body -->
        <path d="M8 23V8c0-1.8 3.5-3 8-3s8 1.2 8 3v15H8z" fill="${c.primary}" stroke="#020617" stroke-width="1.2" />
        <!-- Top Crown Ellipse -->
        <ellipse cx="16" cy="8" rx="8" ry="2.6" fill="#334155" stroke="#020617" stroke-width="1" />
        <!-- Red Silk Ribbon Band -->
        <path d="M8 19v4c2 1 5 1.5 8 1.5s6-0.5 8-1.5v-4c-2 1-5 1.5-8 1.5s-6-0.5-8-1.5z" fill="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'circus-tent',
    char: '🎪',
    name: 'Circus Tent',
    unicodeHex: 'U+1F3AA',
    category: 'objects-places',
    tags: ['circus tent', 'circus', 'tent', 'carnival', 'fair', 'show', 'big top', 'entertainment', '🎪'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#FFFFFF', fillAccent: '#FBBF24', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <polygon points="16,4 4,14 4,27 28,27 28,14" />
          <path d="M12 27c0-4 1.5-6 4-6s4 2 4 6" />
          <line x1="16" y1="4" x2="16" y2="1" />
          <polygon points="16,1 20,2.5 16,4" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Big Top Conical Roof (Red & White Stripes) -->
        <polygon points="16,5 4,15 28,15" fill="${c.primary}" stroke="#991B1B" stroke-width="1" />
        <polygon points="16,5 11,15 13.5,15" fill="${c.secondary}" />
        <polygon points="16,5 18.5,15 21,15" fill="${c.secondary}" />
        <!-- Walls Lower Body -->
        <rect x="4.5" y="15" width="23" height="12" fill="${c.primary}" stroke="#991B1B" stroke-width="1" />
        <rect x="8.5" y="15" width="3" height="12" fill="${c.secondary}" />
        <rect x="20.5" y="15" width="3" height="12" fill="${c.secondary}" />
        <!-- Entrance Archway (Dark inside) -->
        <path d="M13 27v-5c0-1.8 1.3-3 3-3s3 1.2 3 3v5h-6z" fill="#0F172A" />
        <!-- Gold Pennant Flag on Top -->
        <line x1="16" y1="5" x2="16" y2="1.5" stroke="#78350F" stroke-width="1.2" />
        <polygon points="16,1.5 21,3 16,4.5" fill="${c.accent}" stroke="#D97706" stroke-width="0.5" />
      </g>`;
    },
  },
  {
    id: 'ticket',
    char: '🎫',
    name: 'Ticket',
    unicodeHex: 'U+1F3AB',
    category: 'time-media',
    tags: ['ticket', 'admission', 'pass', 'event', 'movie', 'concert', 'cinema', 'voucher', '🎫'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#B45309', stroke: '#92400E' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M4 11h24v3a2 2 0 0 1 0 4v3H4v-3a2 2 0 0 1 0-4v-3z" />
          <line x1="10" y1="11" x2="10" y2="21" stroke-dasharray="1.5 1.5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Golden Orange Ticket Stub -->
        <path d="M4 10h24v3a2.5 2.5 0 0 1 0 5v3H4v-3a2.5 2.5 0 0 1 0-5v-3z" fill="${c.primary}" stroke="#B45309" stroke-width="1.2" />
        <!-- Perforated Tear Line -->
        <line x1="10" y1="10.5" x2="10" y2="20.5" stroke="${c.secondary}" stroke-width="1.2" stroke-dasharray="1.5 1.5" />
        <!-- Barcode Lines / Details -->
        <line x1="14" y1="14" x2="23" y2="14" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.8" />
        <line x1="14" y1="17" x2="20" y2="17" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.8" />
      </g>`;
    },
  },
  {
    id: 'clapper-board',
    char: '🎬',
    name: 'Clapper Board',
    unicodeHex: 'U+1F3AC',
    category: 'time-media',
    tags: ['clapper board', 'movie', 'film', 'cinema', 'action', 'take', 'director', 'hollywood', 'production', '🎬'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#1E293B', fillSecondary: '#F8FAFC', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="4" y="13" width="24" height="15" rx="2" />
          <!-- Tilted clapper arm -->
          <g transform="rotate(-15 4 13)">
            <rect x="4" y="8" width="24" height="5" rx="1" />
            <line x1="9" y1="8" x2="12" y2="13" />
            <line x1="15" y1="8" x2="18" y2="13" />
            <line x1="21" y1="8" x2="24" y2="13" />
          </g>
        </g>`;
      }
      return `${badge}<g>
        <!-- Lower Board slate -->
        <rect x="4" y="13" width="24" height="15" rx="2" fill="${c.primary}" stroke="#0F172A" stroke-width="1.2" />
        <line x1="7" y1="17" x2="14" y2="17" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" />
        <line x1="7" y1="21" x2="18" y2="21" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" />
        <line x1="7" y1="25" x2="12" y2="25" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" />
        <!-- Top Striped Slate Hinge -->
        <g transform="rotate(-15 4 13)">
          <rect x="4" y="8" width="24" height="5.5" rx="1.2" fill="${c.primary}" stroke="#0F172A" stroke-width="1" />
          <polygon points="7,8 10,8 13,13.5 10,13.5" fill="${c.secondary}" />
          <polygon points="14,8 17,8 20,13.5 17,13.5" fill="${c.secondary}" />
          <polygon points="21,8 24,8 27,13.5 24,13.5" fill="${c.secondary}" />
        </g>
      </g>`;
    },
  },
  {
    id: 'performing-arts',
    char: '🎭',
    name: 'Performing Arts',
    unicodeHex: 'U+1F3AD',
    category: 'time-media',
    tags: ['performing arts', 'theater', 'masks', 'comedy', 'tragedy', 'drama', 'acting', 'broadway', 'stage', '🎭'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FBBF24', fillSecondary: '#3B82F6', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Comedy Mask (Left) -->
          <path d="M4 14C4 7 14 7 14 14s-2 10-5 10-5-3-5-10z" />
          <circle cx="7" cy="12" r="1" />
          <circle cx="11" cy="12" r="1" />
          <path d="M6.5 17c1.5 2 3.5 2 5 0" />
          <!-- Tragedy Mask (Right) -->
          <path d="M18 16c0-7 10-7 10 0s-2 10-5 10-5-3-5-10z" />
          <circle cx="21" cy="14" r="1" />
          <circle cx="25" cy="14" r="1" />
          <path d="M21 20c1.5-2 3.5-2 5 0" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Comedy Mask (Left, Yellow/Gold) -->
        <path d="M4 14C4 6.5 15 6.5 15 14s-2.5 10.5-5.5 10.5S4 21.5 4 14z" fill="${c.primary}" stroke="#B45309" stroke-width="1.2" />
        <ellipse cx="7" cy="12" rx="1.2" ry="1.5" fill="#1E293B" />
        <ellipse cx="12" cy="12" rx="1.2" ry="1.5" fill="#1E293B" />
        <path d="M6.5 17c1.5 2.5 4 2.5 5.5 0" stroke="#1E293B" stroke-width="1.6" stroke-linecap="round" fill="none" />
        <!-- Tragedy Mask (Right, Blue) -->
        <path d="M17 16c0-7.5 11-7.5 11 0s-2.5 10.5-5.5 10.5S17 23.5 17 16z" fill="${c.secondary}" stroke="#1D4ED8" stroke-width="1.2" />
        <ellipse cx="20" cy="14" rx="1.2" ry="1.5" fill="#0F172A" />
        <ellipse cx="25" cy="14" rx="1.2" ry="1.5" fill="#0F172A" />
        <path d="M20 20.5c1.5-2.5 4-2.5 5.5 0" stroke="#0F172A" stroke-width="1.6" stroke-linecap="round" fill="none" />
      </g>`;
    },
  },
  {
    id: 'video-game',
    char: '🎮',
    name: 'Video Game',
    unicodeHex: 'U+1F3AE',
    category: 'time-media',
    tags: ['video game', 'gamepad', 'controller', 'console', 'play', 'gaming', 'arcade', 'joystick', 'buttons', '🎮'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#334155', fillSecondary: '#EF4444', fillAccent: '#22C55E', stroke: '#0F172A' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M6 10h20c3 0 4 3 3 8l-2 8c-0.5 2-3 2-4 0l-3-5h-8l-3 5c-1 2-3.5 2-4 0l-2-8c-1-5 0-8 3-8z" />
          <!-- D-pad -->
          <path d="M10 13v6M7 16h6" />
          <!-- Action Buttons -->
          <circle cx="21" cy="14" r="1.2" />
          <circle cx="23" cy="16" r="1.2" />
          <circle cx="21" cy="18" r="1.2" />
          <circle cx="19" cy="16" r="1.2" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Gamepad Controller Body -->
        <path d="M6 10h20c3.5 0 4.5 3.5 3.5 8.5l-2.2 8c-0.6 2-3.2 2-4.2 0l-2.8-5.5h-8.6l-2.8 5.5c-1 2-3.6 2-4.2 0l-2.2-8C1.5 13.5 2.5 10 6 10z" fill="${c.primary}" stroke="#0F172A" stroke-width="1.2" />
        <!-- Plus Shaped D-Pad (Left) -->
        <rect x="9.5" y="13" width="2.2" height="6.5" rx="0.5" fill="#0F172A" />
        <rect x="7.3" y="15.2" width="6.5" height="2.2" rx="0.5" fill="#0F172A" />
        <!-- 4 Action Buttons (Right) -->
        <circle cx="22" cy="14" r="1.3" fill="${c.secondary}" />
        <circle cx="24.2" cy="16.2" r="1.3" fill="${c.accent}" />
        <circle cx="22" cy="18.5" r="1.3" fill="#3B82F6" />
        <circle cx="19.8" cy="16.2" r="1.3" fill="#FBBF24" />
      </g>`;
    },
  },
  {
    id: 'direct-hit',
    char: '🎯',
    name: 'Direct Hit',
    unicodeHex: 'U+1F3AF',
    category: 'sports-travel',
    tags: ['bullseye', 'direct hit', 'target', 'dart', 'goal', 'archery', 'accuracy', 'focus', '🎯'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#FFFFFF', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="16" r="12" />
          <circle cx="16" cy="16" r="8" />
          <circle cx="16" cy="16" r="4" />
          <!-- Dart arrow -->
          <line x1="26" y1="6" x2="16" y2="16" />
          <polygon points="26,6 29,3 27,2 24,5" />
        </g>`;
      }
      return `${badge}<g>
        <!-- Concentric Target Rings -->
        <circle cx="16" cy="16" r="12.5" fill="${c.primary}" stroke="#991B1B" stroke-width="1" />
        <circle cx="16" cy="16" r="9" fill="${c.secondary}" stroke="#991B1B" stroke-width="0.8" />
        <circle cx="16" cy="16" r="5.5" fill="${c.primary}" />
        <circle cx="16" cy="16" r="2.2" fill="#FEF08A" />
        <!-- Dart Sticking in Center -->
        <line x1="25.5" y1="6.5" x2="16" y2="16" stroke="#0F172A" stroke-width="2" stroke-linecap="round" />
        <!-- Dart Flight Fins (Blue & Yellow) -->
        <polygon points="25.5,6.5 29.5,2.5 28.5,1.5 24.5,5.5" fill="#3B82F6" />
        <polygon points="25.5,6.5 26.5,2.5 24.5,4.5" fill="#FBBF24" />
      </g>`;
    },
  },
];
