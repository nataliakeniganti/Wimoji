import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const fantasyMythicalCreaturesIcons: WimojiIconDef[] = [
  // 41. Ogre (Japanese Oni) (U+1F479)
  {
    id: 'ogre',
    char: '👹',
    name: 'Ogre',
    unicodeHex: 'U+1F479',
    category: 'faces-hands',
    tags: ['ogre', 'oni', 'japanese', 'monster', 'red mask', 'horns', 'fangs', 'creature', 'demon', '👹'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#DC2626', fillSecondary: '#7F1D1D', stroke: '#991B1B' });
      const badge = getBadgeMarkup(opts);
      const isDuotone = opts.style === 'duotone';
      const dark = isDuotone ? c.secondary : '#3B1A14';
      const face = 'M5.5 17 C5.5 10.5 9.5 7 16 7 C22.5 7 26.5 10.5 26.5 17 C26.5 23 22.5 27.5 16 27.5 C9.5 27.5 5.5 23 5.5 17 Z';
      const hornL = 'M9.8 10 C7.8 7.4 8 4.4 10.6 2.8 C10.4 5.2 11.6 7 13.8 8.2 Z';
      const hornR = 'M22.2 10 C24.2 7.4 24 4.4 21.4 2.8 C21.6 5.2 20.4 7 18.2 8.2 Z';
      const hair = 'M6.8 14 L6 9.6 L8.8 10.6 L9.2 6.8 L11.8 8.8 L13 4.6 L14.8 7.4 L16 3.6 L17.2 7.4 L19 4.6 L20.2 8.8 L22.8 6.8 L23.2 10.6 L26 9.6 L25.2 14 Z';
      const mouth = 'M9 20.8 C12 22.4 20 22.4 23 20.8 C22.6 24.8 19.6 26.4 16 26.4 C12.4 26.4 9.4 24.8 9 20.8 Z';
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${Math.min(opts.strokeWidth ?? 1, 1.3)}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${hornL}" />
          <path d="${hornR}" />
          <path d="${hair}" />
          <path d="${face}" fill="#FFFFFF" />
          <!-- Angry brows -->
          <path d="M8.8 12.6 L13.6 14.2" />
          <path d="M23.2 12.6 L18.4 14.2" />
          <!-- Eyes -->
          <ellipse cx="11.5" cy="15.6" rx="2" ry="1.5" />
          <ellipse cx="20.5" cy="15.6" rx="2" ry="1.5" />
          <!-- Nostrils -->
          <path d="M15 18.4 H15.2 M16.8 18.4 H17" />
          <!-- Grin with fangs -->
          <path d="${mouth}" />
          <path d="M10.6 21.6 L11.8 24 L12.8 22.2 M21.4 21.6 L20.2 24 L19.2 22.2" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <defs>
          <clipPath id="wimoji-ogre-mouth-clip"><path d="${mouth}" /></clipPath>
        </defs>
        <!-- Ivory horns -->
        <path d="${hornL}" fill="${isDuotone ? c.secondary : '#FDE68A'}" stroke="${isDuotone ? c.stroke : '#CA8A04'}" stroke-width="0.8" />
        <path d="${hornR}" fill="${isDuotone ? c.secondary : '#FDE68A'}" stroke="${isDuotone ? c.stroke : '#CA8A04'}" stroke-width="0.8" />
        <!-- Wild spiky hair behind the mask, between the horns -->
        <path d="${hair}" fill="${dark}" stroke="${dark}" stroke-width="0.8" />
        <path d="M13 5.8 L14 8 M16 5 L16 8 M19 5.8 L18 8" stroke="${isDuotone ? c.stroke : '#6B3A2E'}" stroke-width="0.7" fill="none" opacity="0.8" />
        <!-- Red mask with soft highlight -->
        <path d="${face}" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <ellipse cx="16" cy="14" rx="8.8" ry="6.4" opacity="0.22" fill="${isDuotone ? c.secondary : '#FCA5A5'}" />
        <!-- Wild dark hair on the forehead -->
        <path d="M9.6 10.4 C11 7.8 14 7.4 16 8.6 C18 7.4 21 7.8 22.4 10.4 C20.2 9.8 18 10.4 16 11.6 C14 10.4 11.8 9.8 9.6 10.4 Z" fill="${dark}" stroke="none" />
        <!-- Thick angry brows -->
        <path d="M8.6 12.8 L13.8 14.4" stroke="${dark}" stroke-width="2.4" fill="none" />
        <path d="M23.4 12.8 L18.2 14.4" stroke="${dark}" stroke-width="2.4" fill="none" />
        <!-- Glaring yellow eyes -->
        <ellipse cx="11.5" cy="15.8" rx="2.3" ry="1.7" fill="#FDE047" stroke="${dark}" stroke-width="0.6" />
        <circle cx="11.8" cy="16" r="0.95" fill="#1E0F0A" />
        <ellipse cx="20.5" cy="15.8" rx="2.3" ry="1.7" fill="#FDE047" stroke="${dark}" stroke-width="0.6" />
        <circle cx="20.2" cy="16" r="0.95" fill="#1E0F0A" />
        <!-- Nostrils -->
        <ellipse cx="15" cy="18.6" rx="0.5" ry="0.7" fill="${c.stroke}" />
        <ellipse cx="17" cy="18.6" rx="0.5" ry="0.7" fill="${c.stroke}" />
        <!-- Wide grin -->
        <path d="${mouth}" fill="${dark}" />
        <g clip-path="url(#wimoji-ogre-mouth-clip)" fill="#FFFFFF">
          <!-- Upper teeth band following the lip -->
          <path d="M8 19.6 H24 V22.1 C20 23.3 12 23.3 8 22.1 Z" />
          <!-- Big upper corner fangs -->
          <polygon points="9.4,21 12.6,22 10.6,25" />
          <polygon points="22.6,21 19.4,22 21.4,25" />
          <!-- Lower fangs -->
          <polygon points="13.4,26.6 14.4,23.8 15.4,26.6" />
          <polygon points="16.6,26.6 17.6,23.8 18.6,26.6" />
        </g>
      </g>`;
    },
  },

  // 42. Goblin (Japanese Tengu) (U+1F47A)
  {
    id: 'goblin',
    char: '👺',
    name: 'Goblin',
    unicodeHex: 'U+1F47A',
    category: 'faces-hands',
    tags: ['goblin', 'tengu', 'japanese', 'mask', 'long nose', 'red', 'creature', 'folklore', '👺'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#DC2626', fillSecondary: '#7F1D1D', stroke: '#991B1B' });
      const badge = getBadgeMarkup(opts);
      const isDuotone = opts.style === 'duotone';
      const dark = isDuotone ? c.secondary : '#3B1A14';
      const mask = 'M5.5 14 C5.5 8 9.5 4.5 16 4.5 C22.5 4.5 26.5 8 26.5 14 C26.5 19.5 24 24 20.5 26.2 C18.2 27.4 13.8 27.4 11.5 26.2 C8 24 5.5 19.5 5.5 14 Z';
      const nose = 'M14.2 12.5 C17.5 12.3 22.5 14.6 27.6 19.2 C29.2 20.8 27.8 23.6 25.2 23 C21 22.2 17 20.6 14.2 18.6 Z';
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${Math.min(opts.strokeWidth ?? 1, 1.3)}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${mask}" />
          <!-- Long nose -->
          <path d="${nose}" />
          <!-- Angry brows -->
          <path d="M7.5 8.8 L13 11.4" />
          <path d="M24.5 8.4 L18.6 11.2" />
          <!-- Eyes -->
          <ellipse cx="11" cy="13.4" rx="2.2" ry="1.5" transform="rotate(18 11 13.4)" />
          <ellipse cx="20.6" cy="13" rx="2.2" ry="1.5" transform="rotate(-18 20.6 13)" />
          <!-- Frown -->
          <path d="M9.5 24.2 C12 21.8 17.5 21.8 20.5 24.2" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Red mask with soft highlight -->
        <path d="${mask}" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <ellipse cx="14" cy="11" rx="8.5" ry="6" opacity="0.22" fill="${isDuotone ? c.secondary : '#FCA5A5'}" />
        <!-- Cheek wrinkles -->
        <path d="M8 18 C9 19.5 10 20 11.2 20.2 M23.5 17 C23 18.5 22.2 19.4 21 20" stroke="${c.stroke}" stroke-width="0.8" fill="none" opacity="0.7" />
        <!-- Long protruding nose with shaded underside -->
        <path d="${nose}" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <path d="M14.4 18.4 C17.4 20.4 21.2 22 25.2 22.8 C27.4 23.2 28.6 21.6 28 20.4 C25 21.4 19.5 20.6 14.4 17.2 Z" fill="${c.stroke}" opacity="0.35" stroke="none" />
        <path d="M17 13.6 C19.6 14.2 22.6 16 25 18" stroke="#FCA5A5" stroke-width="1" fill="none" opacity="0.6" />
        <!-- Eyes: white, brown iris, dark pupil -->
        <ellipse cx="11" cy="13.4" rx="2.5" ry="1.8" transform="rotate(18 11 13.4)" fill="#FFFFFF" stroke="${dark}" stroke-width="0.6" />
        <circle cx="11.3" cy="13.7" r="1.25" fill="${isDuotone ? c.secondary : '#8D5524'}" />
        <circle cx="11.3" cy="13.7" r="0.6" fill="#1E0F0A" />
        <ellipse cx="20.6" cy="13" rx="2.5" ry="1.8" transform="rotate(-18 20.6 13)" fill="#FFFFFF" stroke="${dark}" stroke-width="0.6" />
        <circle cx="20.3" cy="13.3" r="1.25" fill="${isDuotone ? c.secondary : '#8D5524'}" />
        <circle cx="20.3" cy="13.3" r="0.6" fill="#1E0F0A" />
        <!-- Thick angry brows slanting down toward the nose -->
        <path d="M7 8.6 L13.8 12" stroke="${dark}" stroke-width="2.6" fill="none" />
        <path d="M25 8 L18 11.4" stroke="${dark}" stroke-width="2.6" fill="none" />
        <!-- Dark moustache and downturned mouth -->
        <path d="M6.8 19.4 C9.5 19.4 11.6 20.8 12.6 22.6" stroke="${dark}" stroke-width="2.2" fill="none" />
        <path d="M9.8 24.6 C12.2 22 17.6 22 20.6 24.6" stroke="${dark}" stroke-width="2" fill="none" />
      </g>`;
    },
  },

  // 43. Ghost (U+1F47B)
  {
    id: 'ghost',
    char: '👻',
    name: 'Ghost',
    unicodeHex: 'U+1F47B',
    category: 'faces-hands',
    tags: ['ghost', 'spooky', 'halloween', 'boo', 'haunt', 'spirit', 'white', 'tongue', 'specter', '👻'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F8FAFC', stroke: '#94A3B8' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M7 25 C5 22 5 18 7 14 C9 7 13 5 16 5 C19 5 23 7 25 14 C27 18 27 22 25 25 C23 27 21 24 19 26 C17 28 15 24 13 26 C11 28 9 24 7 25 Z" />
          <circle cx="13" cy="13" r="1.5" />
          <circle cx="19" cy="13" r="1.5" />
          <ellipse cx="16" cy="18" rx="2" ry="3" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Floating ghost body with wavy hem -->
        <path d="M7 24 C5 21 5 17 7 14 C9 7 13 5 16 5 C19 5 23 7 25 14 C27 17 27 21 25 24 C23 26 21 23 19 25 C17 27 15 23 13 25 C11 27 9 23 7 24 Z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <!-- Big black eyes with one winking slightly -->
        <ellipse cx="13" cy="13" rx="1.6" ry="2.2" fill="#1E293B" />
        <circle cx="13.5" cy="12.5" r="0.6" fill="#FFFFFF" />
        <circle cx="19" cy="13" r="1.8" fill="#1E293B" />
        <!-- Wide open mouth with sticking-out pink tongue -->
        <ellipse cx="16" cy="18" rx="2.5" ry="3.2" fill="#1E293B" />
        <ellipse cx="16" cy="19.5" rx="1.6" ry="1.6" fill="#F43F5E" />
      </g>`;
    },
  },

  // 44. Baby Angel (U+1F47C)
  {
    id: 'baby-angel',
    char: '👼',
    name: 'Baby Angel',
    unicodeHex: 'U+1F47C',
    category: 'faces-hands',
    tags: ['baby angel', 'angel', 'cherub', 'cupid', 'wings', 'halo', 'holy', 'heaven', 'cute', 'innocent', '👼'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FFCA28', fillSecondary: '#F8FAFC', stroke: '#FFA000' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <ellipse cx="16" cy="6" rx="6" ry="1.8" />
          <circle cx="16" cy="17" r="7.5" />
          <circle cx="13" cy="16" r="1" />
          <circle cx="19" cy="16" r="1" />
          <path d="M14 20 C15 21 17 21 18 20" />
          <!-- Wings -->
          <path d="M8 15 C5 11 3 13 5 18 C6 20 8 20 9 19" />
          <path d="M24 15 C27 11 29 13 27 18 C26 20 24 20 23 19" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Golden Halo -->
        <ellipse cx="16" cy="6" rx="6.5" ry="1.8" fill="none" stroke="#F59E0B" stroke-width="1.6" />
        <!-- Wings -->
        <path d="M9 15 C5 10 2 13 4 18 C5 21 8 20 9 19 Z" fill="${opts.style === 'duotone' ? c.secondary : '#F8FAFC'}" stroke="#CBD5E1" stroke-width="0.8" />
        <path d="M23 15 C27 10 30 13 28 18 C27 21 24 20 23 19 Z" fill="${opts.style === 'duotone' ? c.secondary : '#F8FAFC'}" stroke="#CBD5E1" stroke-width="0.8" />
        <!-- Cherub Face -->
        <circle cx="16" cy="17" r="7.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <circle cx="13" cy="16" r="1" fill="#37474F" />
        <circle cx="19" cy="16" r="1" fill="#37474F" />
        <path d="M14 20.5 C15 21.5 17 21.5 18 20.5" stroke="#E11D48" stroke-width="1.4" fill="none" />
      </g>`;
    },
  },

  // 45. Alien (U+1F47D)
  {
    id: 'alien',
    char: '👽',
    name: 'Alien',
    unicodeHex: 'U+1F47D',
    category: 'faces-hands',
    tags: ['alien', 'extraterrestrial', 'ufo', 'space', 'martian', 'sci-fi', 'eyes', 'grey', '👽'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#94A3B8', stroke: '#475569' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M8 13 C8 6 11 5 16 5 C21 5 24 6 24 13 C24 20 19 27 16 27 C13 27 8 20 8 13 Z" />
          <ellipse cx="12" cy="15" rx="2.5" ry="4.5" transform="rotate(-25 12 15)" />
          <ellipse cx="20" cy="15" rx="2.5" ry="4.5" transform="rotate(25 20 15)" />
          <line x1="15" y1="23" x2="17" y2="23" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 13 C8 6 11 5 16 5 C21 5 24 6 24 13 C24 20 19 27 16 27 C13 27 8 20 8 13 Z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <!-- Big oval black alien eyes tilted -->
        <ellipse cx="12" cy="15" rx="2.5" ry="4.5" transform="rotate(-25 12 15)" fill="#0F172A" />
        <circle cx="11.5" cy="14" r="0.8" fill="#FFFFFF" />
        <ellipse cx="20" cy="15" rx="2.5" ry="4.5" transform="rotate(25 20 15)" fill="#0F172A" />
        <circle cx="19.5" cy="14" r="0.8" fill="#FFFFFF" />
        <line x1="15" y1="23" x2="17" y2="23" stroke="#0F172A" stroke-width="1.2" />
      </g>`;
    },
  },

  // 46. Alien Monster (U+1F47E)
  {
    id: 'alien-monster',
    char: '👾',
    name: 'Alien Monster',
    unicodeHex: 'U+1F47E',
    category: 'faces-hands',
    tags: ['alien monster', 'space invader', '8-bit', 'retro', 'arcade', 'game', 'pixel', 'pixel art', 'purple', '👾'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#A855F7', stroke: '#7E22CE' });
      const badge = getBadgeMarkup(opts);
      // Classic 11x8 invader on a 2px grid (x 5..27, y 8..24), centered in the 32 box.
      // Stroke is capped so it never fills the 2px pixel gaps.
      const outlinePath = 'M9 8 L11 8 L11 10 L9 10 Z M11 10 L13 10 L13 12 L19 12 L19 10 L21 10 L21 8 L23 8 L23 10 L21 10 L21 12 L23 12 L23 14 L25 14 L25 16 L27 16 L27 22 L25 22 L25 18 L23 18 L23 22 L21 22 L21 20 L11 20 L11 22 L9 22 L9 18 L7 18 L7 22 L5 22 L5 16 L7 16 L7 14 L9 14 L9 12 L11 12 Z M13 14 L11 14 L11 16 L13 16 Z M21 14 L19 14 L19 16 L21 16 Z M11 22 L15 22 L15 24 L11 24 Z M21 22 L21 24 L17 24 L17 22 Z';
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${Math.min(opts.strokeWidth ?? 1, 1.2)}" stroke-linecap="square" stroke-linejoin="miter" fill="none">
          <path d="${outlinePath}" />
        </g>`;
      }
      return `${badge}<g shape-rendering="crispEdges">
        <!-- Body: one merged path, so there are no hairline seams between pixel blocks -->
        <path fill="${c.primary}" d="M9 8h2v2h-2z M21 8h2v2h-2z M11 10h2v2h-2z M19 10h2v2h-2z M9 12h14v2h-14z M7 14h4v2h-4z M13 14h6v2h-6z M21 14h4v2h-4z M5 16h22v2h-22z M5 18h2v2h-2z M9 18h14v2h-14z M25 18h2v2h-2z M5 20h2v2h-2z M9 20h2v2h-2z M21 20h2v2h-2z M25 20h2v2h-2z M11 22h4v2h-4z M17 22h4v2h-4z" />
        <!-- Eyes -->
        <rect x="11" y="14" width="2" height="2" fill="#FFFFFF" />
        <rect x="19" y="14" width="2" height="2" fill="#FFFFFF" />
      </g>`;
    },
  },

  // 47. Angry Face with Horns / Imp Devil (U+1F47F)
  {
    id: 'angry-face-with-horns',
    char: '👿',
    name: 'Angry Face with Horns',
    unicodeHex: 'U+1F47F',
    category: 'faces-hands',
    tags: ['devil', 'imp', 'angry face with horns', 'demon', 'horns', 'frown', 'purple', 'evil', 'mad', 'fuming', '👿'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#9333EA', fillSecondary: '#37474F', stroke: '#7E22CE' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Sharp devil horns -->
          <path d="M8 12 L5 5 L11 8" />
          <path d="M24 12 L27 5 L21 8" />
          <circle cx="16" cy="17" r="11.5" />
          <!-- Angry slanted eyebrows -->
          <line x1="8.5" y1="11" x2="14" y2="13.5" stroke-width="${opts.strokeWidth + 0.5}" />
          <line x1="23.5" y1="11" x2="18" y2="13.5" stroke-width="${opts.strokeWidth + 0.5}" />
          <ellipse cx="11.5" cy="15" rx="1.6" ry="2.2" fill="${c.stroke}" />
          <ellipse cx="20.5" cy="15" rx="1.6" ry="2.2" fill="${c.stroke}" />
          <!-- Downcast frown arc -->
          <path d="M11 23.5 c1.4-3.2 3.8-4 5-4 s3.6.8 5 4" stroke-width="${opts.strokeWidth + 0.7}" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Horns behind head -->
        <polygon points="8,12 5,4.5 11.5,8" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <polygon points="24,12 27,4.5 20.5,8" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <!-- Purple Face Base with inner highlight -->
        <circle cx="16" cy="17" r="11.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <circle cx="16" cy="16" r="10" fill="#C084FC" opacity="0.25" />
        <!-- Angry furrowed eyebrows -->
        <line x1="8.5" y1="11.5" x2="14" y2="14" stroke="${opts.style === 'duotone' ? c.secondary : '#1E1B4B'}" stroke-width="2.2" />
        <line x1="23.5" y1="11.5" x2="18" y2="14" stroke="${opts.style === 'duotone' ? c.secondary : '#1E1B4B'}" stroke-width="2.2" />
        <!-- Expressive eyes with glints -->
        <ellipse cx="11.5" cy="15" rx="1.6" ry="2.2" fill="${opts.style === 'duotone' ? c.secondary : '#1E1B4B'}" />
        <ellipse cx="20.5" cy="15" rx="1.6" ry="2.2" fill="${opts.style === 'duotone' ? c.secondary : '#1E1B4B'}" />
        <circle cx="12" cy="14.2" r="0.6" fill="#FFFFFF" opacity="0.9" />
        <circle cx="21" cy="14.2" r="0.6" fill="#FFFFFF" opacity="0.9" />
        <!-- Downcast Frown Arc -->
        <path d="M11 23.5 c1.4-3.2 3.8-4 5-4 s3.6.8 5 4" stroke="${opts.style === 'duotone' ? c.secondary : '#1E1B4B'}" stroke-width="2.2" fill="none" />
      </g>`;
    },
  },

  // 48. Skull (U+1F480)
  {
    id: 'skull',
    char: '💀',
    name: 'Skull',
    unicodeHex: 'U+1F480',
    category: 'faces-hands',
    tags: ['skull', 'skeleton', 'death', 'dead', 'bones', 'danger', 'halloween', 'creepy', 'white', '💀'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F1F5F9', fillSecondary: '#0F172A', stroke: '#475569' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Cranium dome & cheekbones -->
          <path d="M7 14 C7 7.5 11 5 16 5 C21 5 25 7.5 25 14 C25 18 22.5 19 21.5 21 V26 H10.5 V21 C9.5 19 7 18 7 14 Z" />
          <!-- Big hollow eye sockets -->
          <circle cx="12.5" cy="14" r="2.5" fill="${c.stroke}" />
          <circle cx="19.5" cy="14" r="2.5" fill="${c.stroke}" />
          <!-- Inverted heart nasal cavity -->
          <polygon points="16,17.5 15,19.5 17,19.5" fill="${c.stroke}" />
          <!-- Teeth separator lines -->
          <line x1="10.5" y1="23.5" x2="21.5" y2="23.5" />
          <line x1="13.5" y1="21" x2="13.5" y2="26" />
          <line x1="16" y1="21" x2="16" y2="26" />
          <line x1="18.5" y1="21" x2="18.5" y2="26" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Smooth vector Skull cranium & jaw based on wimoji skull foundation -->
        <path d="M7 14 C7 7.5 11 5 16 5 C21 5 25 7.5 25 14 C25 18 22.5 19 21.5 21 V26 H10.5 V21 C9.5 19 7 18 7 14 Z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="0.8" />
        <!-- Hollow dark eye sockets -->
        <circle cx="12.5" cy="14" r="2.5" fill="${opts.style === 'duotone' ? c.secondary : '#334155'}" />
        <circle cx="19.5" cy="14" r="2.5" fill="${opts.style === 'duotone' ? c.secondary : '#334155'}" />
        <!-- Inverted nasal cavity -->
        <polygon points="16,17.5 14.8,20 17.2,20" fill="${opts.style === 'duotone' ? c.secondary : '#334155'}" />
        <!-- Teeth dividing grid -->
        <line x1="10.5" y1="23.5" x2="21.5" y2="23.5" stroke="${opts.style === 'duotone' ? c.secondary : '#475569'}" stroke-width="0.8" />
        <line x1="13.5" y1="21" x2="13.5" y2="26" stroke="${opts.style === 'duotone' ? c.secondary : '#475569'}" stroke-width="0.8" />
        <line x1="16" y1="21" x2="16" y2="26" stroke="${opts.style === 'duotone' ? c.secondary : '#475569'}" stroke-width="0.8" />
        <line x1="18.5" y1="21" x2="18.5" y2="26" stroke="${opts.style === 'duotone' ? c.secondary : '#475569'}" stroke-width="0.8" />
      </g>`;
    },
  },
];
