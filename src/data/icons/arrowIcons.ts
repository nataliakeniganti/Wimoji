import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const arrowIcons: WimojiIconDef[] = [
  {
    id: 'arrow-left-right',
    char: '↔',
    name: 'Left-Right Arrow',
    unicodeHex: 'U+2194',
    category: 'arrows',
    tags: ['arrow', 'horizontal', 'left', 'right', 'swap', 'width', 'both'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${sw + 0.4}" fill="none">
          <path d="M8 16h16" />
          <path d="M12 12l-4 4 4 4" />
          <path d="M20 12l4 4-4 4" />
        </g>
      </g>`;
    },
  },
  {
    id: 'arrow-up-down',
    char: '↕',
    name: 'Up-Down Arrow',
    unicodeHex: 'U+2195',
    category: 'arrows',
    tags: ['arrow', 'vertical', 'up', 'down', 'height', 'scroll', 'both'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${sw + 0.4}" fill="none">
          <path d="M16 8v16" />
          <path d="M12 12l4-4 4 4" />
          <path d="M12 20l4 4 4-4" />
        </g>
      </g>`;
    },
  },
  {
    id: 'arrow-up-left',
    char: '↖',
    name: 'Up-Left Arrow',
    unicodeHex: 'U+2196',
    category: 'arrows',
    tags: ['arrow', 'diagonal', 'northwest', 'up', 'left', 'direction'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${sw + 0.5}" fill="none">
          <path d="M21.5 21.5L10.5 10.5" />
          <path d="M18.5 10.5h-8v8" />
        </g>
      </g>`;
    },
  },
  {
    id: 'arrow-up-right',
    char: '↗',
    name: 'Up-Right Arrow',
    unicodeHex: 'U+2197',
    category: 'arrows',
    tags: ['arrow', 'diagonal', 'northeast', 'up', 'right', 'external', 'link'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${sw + 0.5}" fill="none">
          <path d="M10.5 21.5L21.5 10.5" />
          <path d="M13.5 10.5h8v8" />
        </g>
      </g>`;
    },
  },
  {
    id: 'arrow-down-right',
    char: '↘',
    name: 'Down-Right Arrow',
    unicodeHex: 'U+2198',
    category: 'arrows',
    tags: ['arrow', 'diagonal', 'southeast', 'down', 'right', 'direction'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${sw + 0.5}" fill="none">
          <path d="M10.5 10.5l11 11" />
          <path d="M13.5 21.5h8v-8" />
        </g>
      </g>`;
    },
  },
  {
    id: 'arrow-down-left',
    char: '↙',
    name: 'Down-Left Arrow',
    unicodeHex: 'U+2199',
    category: 'arrows',
    tags: ['arrow', 'diagonal', 'southwest', 'down', 'left', 'direction'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${sw + 0.5}" fill="none">
          <path d="M21.5 10.5l-11 11" />
          <path d="M18.5 21.5h-8v-8" />
        </g>
      </g>`;
    },
  },
  {
    id: 'arrow-curve-left',
    char: '↩',
    name: 'Right Arrow Curving Left',
    unicodeHex: 'U+21A9',
    category: 'arrows',
    tags: ['arrow', 'curve', 'return', 'enter', 'back', 'reply', 'undo'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${sw + 0.4}" fill="none">
          <path d="M13 13l-4 4 4 4" />
          <path d="M9 17h10a4 4 0 0 0 4-4v-1.5" />
        </g>
      </g>`;
    },
  },
  {
    id: 'arrow-curve-right',
    char: '↪',
    name: 'Left Arrow Curving Right',
    unicodeHex: 'U+21AA',
    category: 'arrows',
    tags: ['arrow', 'curve', 'forward', 'redo', 'next', 'redirect'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${sw + 0.4}" fill="none">
          <path d="M19 13l4 4-4 4" />
          <path d="M23 17H13a4 4 0 0 1-4-4v-1.5" />
        </g>
      </g>`;
    },
  },
];
