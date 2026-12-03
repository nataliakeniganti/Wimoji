import { WimojiIconDef } from '../../types/wimoji';
import { getBadgeMarkup, resolveColors } from './svgHelpers';

export const warningSignIcons: WimojiIconDef[] = [
  {
    id: 'warning',
    char: '⚠',
    name: 'Warning',
    unicodeHex: 'U+26A0',
    category: 'warnings',
    tags: ['warning', 'alert', 'danger', 'caution', 'triangle', 'exclamation'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#1E293B', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}" fill="none">
          <path d="M16 4l13 22H3L16 4z" />
          <path d="M16 12v6M16 22h.01" />
        </g>`;
      }
      return `${badge}<g>
        <path d="M16 4l13.5 22.5H2.5L16 4z" fill="${c.primary}" />
        <path d="M16 12v6" stroke="${c.secondary}" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="16" cy="22" r="1.3" fill="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'high-voltage',
    char: '⚡',
    name: 'High Voltage',
    unicodeHex: 'U+26A1',
    category: 'warnings',
    tags: ['lightning', 'voltage', 'electric', 'power', 'energy', 'zap', 'fast'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FBBF24', fillSecondary: '#F59E0B', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<path d="M17 3L6 17h8l-2 12 14-15h-9l4-11z" stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}" fill="none" />`;
      }
      return `${badge}<g>
        <path d="M17 3L6 17h8l-2 12 14-15h-9l4-11z" fill="${c.primary}" />
        <path d="M17 3l-7 10h6l-1 5 7-7h-5z" fill="${c.secondary}" opacity="${c.duotoneOpacity}" />
      </g>`;
    },
  },
  {
    id: 'no-entry',
    char: '⛔',
    name: 'No Entry',
    unicodeHex: 'U+26D4',
    category: 'warnings',
    tags: ['no entry', 'forbidden', 'stop', 'restricted', 'barrier', 'red'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#FFFFFF', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="${opts.strokeLinecap}" stroke-linejoin="${opts.strokeLinejoin}" fill="none">
          <circle cx="16" cy="16" r="12" />
          <path d="M8 16h16" />
        </g>`;
      }
      return `${badge}<g>
        <circle cx="16" cy="16" r="12.5" fill="${c.primary}" />
        <rect x="7" y="14" width="18" height="4" rx="2" fill="${c.secondary}" />
      </g>`;
    },
  },
  {
    id: 'radioactive',
    char: '☢',
    name: 'Radioactive',
    unicodeHex: 'U+2622',
    category: 'warnings',
    tags: ['radioactive', 'nuclear', 'radiation', 'hazard', 'atomic', 'danger'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F59E0B', fillSecondary: '#1E293B', stroke: '#D97706' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.secondary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth}" fill="none">
        <circle cx="16" cy="16" r="12.5" fill="${opts.style === 'color' ? c.primary : 'none'}" />
        <circle cx="16" cy="16" r="3" fill="${c.secondary}" />
        <path d="M16 11V5M11.5 18.5L6.5 21.5M20.5 18.5L25.5 21.5" stroke-width="4" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'biohazard',
    char: '☣',
    name: 'Biohazard',
    unicodeHex: 'U+2623',
    category: 'warnings',
    tags: ['biohazard', 'biological', 'virus', 'toxic', 'danger', 'hazard'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F97316', fillSecondary: '#1E293B', stroke: '#C2410C' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth + 0.3}" stroke-linecap="round" fill="none">
        <circle cx="16" cy="12" r="5" />
        <circle cx="11.5" cy="20" r="5" />
        <circle cx="20.5" cy="20" r="5" />
        <circle cx="16" cy="16" r="2" fill="${stroke}" />
      </g>`;
    },
  },
  {
    id: 'wheelchair',
    char: '♿',
    name: 'Wheelchair Symbol',
    unicodeHex: 'U+267F',
    category: 'warnings',
    tags: ['wheelchair', 'accessible', 'disability', 'handicapped', 'blue', 'sign'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      const figureSw = o ? Math.max(1.6, sw) : 2.3;
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <!-- Standard Right-Facing International Symbol of Access -->
        <circle cx="13.6" cy="8.4" r="1.85" fill="${o ? 'none' : ink}" stroke="${o ? ink : 'none'}" stroke-width="${o ? Math.max(1.4, sw * 0.85) : 0}" />
        <g stroke="${ink}" stroke-width="${figureSw}" fill="none">
          <!-- Torso, Arm & Bent Leg -->
          <path d="M13.6 11.4 V17.8 H19.6 L21.4 23.4 L22.6 23.0" />
          <path d="M13.6 14.0 H18.5" />
          <!-- Large Wheel Arc -->
          <path d="M11.35 15.56 A4.8 4.8 0 1 0 17.98 21.75" />
        </g>
      </g>`;
    },
  },
  {
    id: 'recycling',
    char: '♻',
    name: 'Recycling Symbol',
    unicodeHex: 'U+267B',
    category: 'warnings',
    tags: ['recycling', 'recycle', 'eco', 'green', 'environment', 'sustainable'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#10B981', stroke: '#047857' });
      const badge = getBadgeMarkup(opts);
      const arrow = 'M24.05 16.76L28.34 24.2L20.32 24.2L20.32 25.8L16.93 22.5L20.32 19.2L20.32 20.8L22.46 20.8L21.11 18.46Z';
      const rot = (deg: number) => `transform="rotate(${deg} 16 17.07)"`;
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="${arrow}" />
          <path d="${arrow}" ${rot(120)} />
          <path d="${arrow}" ${rot(240)} />
        </g>`;
      }
      return `${badge}<g fill="${c.primary}" stroke="${c.primary}" stroke-width="0.6" stroke-linejoin="round">
        <path d="${arrow}" />
        <path d="${arrow}" ${rot(120)} />
        <path d="${arrow}" ${rot(240)} />
      </g>`;
    },
  },
  {
    id: 'infinity',
    char: '♾',
    name: 'Infinity',
    unicodeHex: 'U+267E',
    category: 'warnings',
    tags: ['infinity', 'forever', 'endless', 'loop', 'math', 'limitless'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#8B5CF6', stroke: '#6D28D9' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<path d="M11 11c-2.8 0-5 2.2-5 5s2.2 5 5 5c3.2 0 5.2-3.2 6.5-5 1.3-1.8 3.3-5 6.5-5 2.8 0 5 2.2 5 5s-2.2 5-5 5c-3.2 0-5.2-3.2-6.5-5-1.3-1.8-3.3-5-6.5-5z" stroke="${stroke}" stroke-width="${opts.strokeWidth + 0.8}" stroke-linecap="round" stroke-linejoin="round" fill="none" />`;
    },
  },
  {
    id: 'circled-m',
    char: 'Ⓜ',
    name: 'Circled M',
    unicodeHex: 'U+24C2',
    category: 'warnings',
    tags: ['metro', 'subway', 'm', 'transit', 'circle', 'transport'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <circle cx="16" cy="16" r="13" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <path d="M10 21V11l6 7 6-7v10" stroke="${ink}" stroke-width="${sw + 0.5}" fill="none" />
      </g>`;
    },
  },
  {
    id: 'copyright',
    char: '©',
    name: 'Copyright',
    unicodeHex: 'U+00A9',
    category: 'warnings',
    tags: ['copyright', 'legal', 'law', 'ip', 'protection', 'rights'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#64748B', stroke: '#334155' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" fill="none">
        <circle cx="16" cy="16" r="12" />
        <path d="M19 12.5a5 5 0 1 0 0 7" />
      </g>`;
    },
  },
  {
    id: 'registered',
    char: '®',
    name: 'Registered',
    unicodeHex: 'U+00AE',
    category: 'warnings',
    tags: ['registered', 'trademark', 'brand', 'legal', 'circle r'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#64748B', stroke: '#334155' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <circle cx="16" cy="16" r="12" />
        <path d="M13 21V11h4a3 3 0 0 1 0 6h-4" />
        <path d="M16 17l4 4" />
      </g>`;
    },
  },
  {
    id: 'trademark',
    char: '™',
    name: 'Trade Mark',
    unicodeHex: 'U+2122',
    category: 'warnings',
    tags: ['trademark', 'tm', 'brand', 'service', 'legal'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#64748B', stroke: '#334155' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth + 0.3}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M6 12h8M10 12v10" />
        <path d="M16 22V12l4 5 4-5v10" />
      </g>`;
    },
  },
  {
    id: 'double-exclamation',
    char: '‼',
    name: 'Double Exclamation Mark',
    unicodeHex: 'U+203C',
    category: 'warnings',
    tags: ['exclamation', 'double', 'surprise', 'alert', 'loud', 'shock'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      const fill = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g fill="${fill}">
        <rect x="10.5" y="7" width="3" height="12" rx="1.5" />
        <circle cx="12" cy="24" r="1.8" />
        <rect x="18.5" y="7" width="3" height="12" rx="1.5" />
        <circle cx="20" cy="24" r="1.8" />
      </g>`;
    },
  },
  {
    id: 'exclamation-question',
    char: '⁉',
    name: 'Exclamation Question Mark',
    unicodeHex: 'U+2049',
    category: 'warnings',
    tags: ['interrobang', 'exclamation', 'question', 'doubt', 'surprise', 'wtf'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      return `${badge}<g stroke="${stroke}" stroke-width="${opts.strokeWidth + 0.5}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="M10 7v11M10 24h.01" />
        <path d="M17 10c0-2 2-3 4-3s4 1.5 4 3.5c0 3-4 3.5-4 6.5M21 24h.01" />
      </g>`;
    },
  },
  {
    id: 'keycap',
    char: '⃣',
    name: 'Keycap Symbol',
    unicodeHex: 'U+20E3',
    category: 'warnings',
    tags: ['keycap', 'box', 'button', 'input', 'symbol', 'blank', 'empty', 'combining', 'enclosing'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#64748B', fillSecondary: '#94A3B8', stroke: '#334155' });
      const badge = getBadgeMarkup(opts);
      const rectFill = opts.style === 'color' ? c.primary : (opts.style === 'duotone' ? c.secondary : (opts.style === 'silhouette' ? c.primary : 'none'));
      return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <rect x="5" y="5" width="22" height="22" rx="4" fill="${rectFill}" />
      </g>`;
    },
  },
  {
    id: 'transgender-symbol',
    char: '⚧',
    name: 'Transgender Symbol',
    unicodeHex: 'U+26A7',
    category: 'warnings',
    tags: ['transgender', 'gender', 'pride', 'identity', 'symbol', 'equality'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#0EA5E9', stroke: '#0284C7' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <g stroke="${ink}" stroke-width="${o ? sw : 1.9}" fill="none">
          <circle cx="16" cy="17" r="4.2" />
          <path d="M16 21.2v4.5M14 23.8h4" />
          <path d="M19 14l4.5-4.5M19.5 9.5h4v4" />
          <path d="M13 14L8.5 9.5M12.5 9.5h-4v4M10 13l2.4-2.4" />
        </g>
      </g>`;
    },
  },
  {
    id: 'skull-and-crossbones',
    char: '☠',
    name: 'Skull and Crossbones',
    unicodeHex: 'U+2620',
    category: 'warnings',
    tags: ['skull', 'crossbones', 'death', 'danger', 'poison', 'pirate', 'deadly'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#F1F5F9', fillSecondary: '#0F172A', stroke: '#475569' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" fill="none">
          <circle cx="16" cy="12" r="6" />
          <path d="M13 18h6v3h-6z" />
          <path d="M7 7l18 18M25 7L7 25" />
        </g>`;
      }
      return `${badge}<g>
        <path d="M6 6l20 20M26 6L6 26" stroke="${c.primary}" stroke-width="${opts.strokeWidth + 1}" stroke-linecap="round" />
        <circle cx="16" cy="12" r="6.5" fill="${c.primary}" />
        <rect x="13.5" y="16.5" width="5" height="4" rx="1" fill="${c.primary}" />
        <circle cx="14" cy="12" r="1.2" fill="${c.stroke}" />
        <circle cx="18" cy="12" r="1.2" fill="${c.stroke}" />
      </g>`;
    },
  },
  {
    id: 'no-mobile-phones',
    char: '📵',
    name: 'No Mobile Phones',
    unicodeHex: 'U+1F4F5',
    category: 'warnings',
    tags: ['no mobile phones', 'phone', 'cellphone', 'prohibited', 'forbidden', 'quiet', 'silent', 'no calling', '📵'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#1E293B', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="16" cy="16" r="12" />
          <line x1="7.5" y1="7.5" x2="24.5" y2="24.5" />
          <rect x="12" y="9" width="8" height="14" rx="1.5" />
        </g>`;
      }
      return `${badge}<g>
        <rect x="12" y="9" width="8" height="14" rx="1.5" fill="${c.secondary}" stroke="#334155" stroke-width="1" />
        <rect x="13.5" y="11" width="5" height="9" rx="0.5" fill="#38BDF8" opacity="0.7" />
        <circle cx="16" cy="21.5" r="0.6" fill="#FFFFFF" />
        <circle cx="16" cy="16" r="12" fill="none" stroke="${c.primary}" stroke-width="2.8" />
        <line x1="7.5" y1="7.5" x2="24.5" y2="24.5" stroke="${c.primary}" stroke-width="2.8" stroke-linecap="round" />
      </g>`;
    },
  },
  {
    id: 'underage-18',
    char: '🔞',
    name: 'No One Under Eighteen',
    unicodeHex: 'U+1F51E',
    category: 'warnings',
    tags: ['underage', '18', 'no one under eighteen', 'adult', 'prohibited', 'age limit', 'restricted', 'rating', '🔞'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', stroke: '#DC2626' });
      const badge = getBadgeMarkup(opts);
      const stroke = opts.style === 'outline' ? c.stroke : c.primary;
      const textFill = opts.style === 'outline' ? c.stroke : '#1E293B';
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <circle cx="16" cy="16" r="12" fill="${opts.style === 'outline' ? 'none' : '#FFFFFF'}" stroke="${stroke}" stroke-width="2.8" />
        <line x1="7.5" y1="7.5" x2="24.5" y2="24.5" stroke="${stroke}" stroke-width="2.8" />
        <!-- 1 -->
        <path d="M10.5 13l2-1.5v7" stroke="${textFill}" stroke-width="2" fill="none" />
        <!-- 8 -->
        <circle cx="18" cy="13.2" r="2.2" stroke="${textFill}" stroke-width="1.8" fill="none" />
        <circle cx="18" cy="17.2" r="2.5" stroke="${textFill}" stroke-width="1.8" fill="none" />
      </g>`;
    },
  },
  {
    id: 'safety-vest',
    char: '🦺',
    name: 'Safety Vest',
    unicodeHex: 'U+1F9BA',
    category: 'warnings',
    tags: ['safety vest', 'vest', 'high vis', 'reflective', 'construction', 'worker', 'caution', 'hazard', 'safety', '🦺'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#FACC15', fillSecondary: '#E2E8F0', stroke: '#CA8A04' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M8 5l5 7v16H5V11l3-6z M24 5l-5 7v16h8V11l-3-6z" />
          <line x1="5" y1="20" x2="13" y2="20" />
          <line x1="19" y1="20" x2="27" y2="20" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Vest Body (High Vis Yellow) -->
        <path d="M8 5l5 7v16H5V11l3-6z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <path d="M24 5l-5 7v16h8V11l-3-6z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <!-- Silver Reflective Bands -->
        <rect x="5" y="18" width="8" height="3" fill="${c.secondary}" stroke="#94A3B8" stroke-width="0.8" />
        <rect x="19" y="18" width="8" height="3" fill="${c.secondary}" stroke="#94A3B8" stroke-width="0.8" />
        <!-- Front Closure Buckle -->
        <line x1="13" y1="20" x2="19" y2="20" stroke="#1E293B" stroke-width="1.8" />
      </g>`;
    },
  },
  {
    id: 'fire-extinguisher',
    char: '🧯',
    name: 'Fire Extinguisher',
    unicodeHex: 'U+1F9EF',
    category: 'warnings',
    tags: ['fire extinguisher', 'fire', 'extinguisher', 'safety', 'emergency', 'flame', 'foam', 'hazard', 'red', '🧯'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#EF4444', fillSecondary: '#1E293B', fillAccent: '#FBBF24', stroke: '#B91C1C' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <rect x="11" y="11" width="10" height="17" rx="4" />
          <line x1="16" y1="11" x2="16" y2="7" />
          <path d="M12 6h8" />
          <path d="M13 7c-3 0-5 3-5 7v9" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Red Pressure Cylinder -->
        <rect x="11" y="11" width="10" height="17" rx="4" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <rect x="13.5" y="15" width="5" height="7" rx="0.5" fill="#FFFFFF" opacity="0.9" />
        <!-- Discharge Hose -->
        <path d="M13 7.5c-3.5 0-5.5 3-5.5 7v10" stroke="${c.secondary}" stroke-width="2" fill="none" />
        <!-- Nozzle Horn Tip -->
        <rect x="6.5" y="23" width="2" height="3" rx="0.5" fill="${c.secondary}" />
        <!-- Metal Valve, Gauge & Squeeze Trigger -->
        <rect x="14.5" y="6.5" width="3" height="4.5" fill="#64748B" />
        <circle cx="18" cy="8.5" r="1.5" fill="${c.accent}" stroke="#B45309" stroke-width="0.6" />
        <path d="M12 6h8" stroke="${c.secondary}" stroke-width="1.8" />
      </g>`;
    },
  },
  {
    id: 'ring-buoy',
    char: '🛟',
    name: 'Ring Buoy',
    unicodeHex: 'U+1F6DF',
    category: 'warnings',
    tags: ['ring buoy', 'lifebuoy', 'life preserver', 'safety', 'marine', 'rescue', 'water', 'lifesaver', 'swimming', '🛟'],
    renderContent: (opts) => {
      const c = resolveColors(opts, {
        fillPrimary: '#EF4444',
        fillSecondary: '#F8FAFC',
        fillAccent: '#E2E8F0',
        stroke: '#B91C1C',
      });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const fine = Math.max(0.75, sw * 0.58);
      const isOutline = opts.style === 'outline';
      const isSilhouette = opts.style === 'silhouette';
      const isDuotone = opts.style === 'duotone';

      // True even-odd hollow torus (rOut = 10.2, rIn = 4.9) + 4 scalloped outer grab-rope loops
      const torusPath =
        'M16 5.8 A10.2 10.2 0 1 1 16 26.2 A10.2 10.2 0 1 1 16 5.8 Z M16 11.1 A4.9 4.9 0 1 0 16 20.9 A4.9 4.9 0 1 0 16 11.1 Z';
      const redBandsPath =
        'M25.39 19.99 A10.2 10.2 0 0 1 19.99 25.39 L17.91 20.51 A4.9 4.9 0 0 0 20.51 17.91 Z ' +
        'M12.01 25.39 A10.2 10.2 0 0 1 6.61 19.99 L11.49 17.91 A4.9 4.9 0 0 0 14.09 20.51 Z ' +
        'M6.61 12.01 A10.2 10.2 0 0 1 12.01 6.61 L14.09 11.49 A4.9 4.9 0 0 0 11.49 14.09 Z ' +
        'M19.99 6.61 A10.2 10.2 0 0 1 25.39 12.01 L20.51 14.09 A4.9 4.9 0 0 0 17.91 11.49 Z';
      const grabRope =
        'M16 5.5 Q28.0 4.0 26.5 16 Q28.0 28.0 16 26.5 Q4.0 28.0 5.5 16 Q4.0 4.0 16 5.5 Z';

      if (isOutline) {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <!-- Torus Outer & Inner Rings -->
          <circle cx="16" cy="16" r="10.2" />
          <circle cx="16" cy="16" r="4.9" />
          <!-- 4 Red-White Band Dividers -->
          <path d="M20.51 17.91 L25.39 19.99 M17.91 20.51 L19.99 25.39" stroke-width="${fine}" />
          <path d="M14.09 20.51 L12.01 25.39 M11.49 17.91 L6.61 19.99" stroke-width="${fine}" />
          <path d="M11.49 14.09 L6.61 12.01 M14.09 11.49 L12.01 6.61" stroke-width="${fine}" />
          <path d="M17.91 11.49 L19.99 6.61 M20.51 14.09 L25.39 12.01" stroke-width="${fine}" />
          <!-- Scalloped Grab Rope -->
          <path d="${grabRope}" stroke-width="${fine}" />
        </g>`;
      }

      if (isSilhouette) {
        return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
          <path d="${grabRope}" fill="none" stroke="${c.primary}" stroke-width="1.25" />
          <path d="${torusPath}" fill="${c.primary}" fill-rule="evenodd" />
          <!-- Cutout Separator Lines Matching the 4 Red/White Bands -->
          <path d="M20.51 17.91 L25.39 19.99 M17.91 20.51 L19.99 25.39 M14.09 20.51 L12.01 25.39 M11.49 17.91 L6.61 19.99 M11.49 14.09 L6.61 12.01 M14.09 11.49 L12.01 6.61 M17.91 11.49 L19.99 6.61 M20.51 14.09 L25.39 12.01" stroke="#FFFFFF" stroke-width="1.05" fill="none" />
        </g>`;
      }

      const redCol = c.primary;
      const whiteCol = isDuotone ? c.secondary : '#FFFFFF';
      const ropeCol = isDuotone ? c.secondary : '#E2E8F0';
      const ringStroke = isDuotone ? c.stroke : '#64748B';
      const clampCol = isDuotone ? c.stroke : '#475569';

      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Outer Scalloped Grab Rope -->
        <path d="${grabRope}" fill="none" stroke="#94A3B8" stroke-width="2.0" />
        <path d="${grabRope}" fill="none" stroke="${ropeCol}" stroke-width="1.05" />

        <!-- Crisp White Lifebuoy Torus Base -->
        <path d="${torusPath}" fill="${whiteCol}" fill-rule="evenodd" />

        <!-- Subtle Torus Depth & Lower Rim Shading on White Buoy -->
        <circle cx="16" cy="16" r="8.2" fill="none" stroke="#CBD5E1" stroke-width="1.5" opacity="0.35" />
        <circle cx="15.4" cy="15.4" r="7.4" fill="none" stroke="#FFFFFF" stroke-width="1.2" opacity="0.65" />

        <!-- 4 Bold Red Quadrant Panels -->
        <path d="${redBandsPath}" fill="${redCol}" fill-opacity="${isDuotone ? c.duotoneOpacity : '1'}" />
        <path d="${redBandsPath}" fill="none" stroke="${c.stroke}" stroke-width="0.55" opacity="0.7" />

        <!-- Outer & Inner Torus Borders -->
        <circle cx="16" cy="16" r="10.2" fill="none" stroke="${ringStroke}" stroke-width="0.9" />
        <circle cx="16" cy="16" r="4.9" fill="none" stroke="${ringStroke}" stroke-width="0.9" />

        <!-- 4 Rope Anchor Straps at N / E / S / W -->
        <rect x="14.9" y="4.9" width="2.2" height="1.5" rx="0.5" fill="${clampCol}" />
        <rect x="14.9" y="25.6" width="2.2" height="1.5" rx="0.5" fill="${clampCol}" />
        <rect x="4.9" y="14.9" width="1.5" height="2.2" rx="0.5" fill="${clampCol}" />
        <rect x="25.6" y="14.9" width="1.5" height="2.2" rx="0.5" fill="${clampCol}" />
      </g>`;
    },
  },
  {
    id: 'shield',
    char: '🛡',
    name: 'Shield',
    unicodeHex: 'U+1F6E1',
    category: 'warnings',
    tags: ['shield', 'security', 'protection', 'defense', 'safety', 'guard', 'armor', 'safe', 'secure', '🛡'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#3B82F6', fillSecondary: '#94A3B8', stroke: '#1D4ED8' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M16 4l9 3.5v7.5c0 6.5-4.5 11-9 13-4.5-2-9-6.5-9-13V7.5L16 4z" />
          <path d="M16 4v24" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Heraldic Shield Body -->
        <path d="M16 4l9 3.5v7.5c0 6.5-4.5 11-9 13-4.5-2-9-6.5-9-13V7.5L16 4z" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1.2" />
        <!-- Steel Highlights on Left Flank -->
        <path d="M16 4v24c-4.5-2-9-6.5-9-13V7.5L16 4z" fill="${c.secondary}" opacity="0.35" />
        <!-- Emblem Cross / Rivet -->
        <circle cx="16" cy="15" r="2" fill="#FEF08A" stroke="#CA8A04" stroke-width="0.8" />
      </g>`;
    },
  },
  {
    id: 'safety-pin',
    char: '🧷',
    name: 'Safety Pin',
    unicodeHex: 'U+1F9F7',
    category: 'warnings',
    tags: ['safety pin', 'pin', 'fastener', 'clip', 'needle', 'cloth', 'diaper', 'secure', 'attach', '🧷'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#94A3B8', fillSecondary: '#CBD5E1', stroke: '#475569' });
      const badge = getBadgeMarkup(opts);
      if (opts.style === 'outline') {
        return `${badge}<g stroke="${c.stroke}" stroke-width="${opts.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <circle cx="8" cy="24" r="3" />
          <line x1="10" y1="22" x2="22" y2="10" />
          <line x1="6" y1="22" x2="19" y2="9" />
          <rect x="18" y="5" width="8" height="5" rx="2" transform="rotate(-45 22 7.5)" />
        </g>`;
      }
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <!-- Coiled Spring at Bottom -->
        <circle cx="8" cy="24" r="3" fill="none" stroke="${c.stroke}" stroke-width="2.2" />
        <!-- Back Pin Shaft -->
        <line x1="10" y1="22" x2="23" y2="9" stroke="${c.primary}" stroke-width="2.2" />
        <!-- Front Needle Shaft -->
        <line x1="6.5" y1="22" x2="20" y2="8.5" stroke="${c.secondary}" stroke-width="1.8" />
        <!-- Clasp Head Cap -->
        <g transform="rotate(-45 22 8)">
          <rect x="17.5" y="5.5" width="9" height="5.5" rx="2.5" fill="${c.primary}" stroke="${c.stroke}" stroke-width="1" />
          <circle cx="19.5" cy="8.2" r="1" fill="#FFFFFF" />
        </g>
      </g>`;
    },
  },
  {
    id: 'information-sign',
    char: 'ℹ',
    name: 'Information',
    unicodeHex: 'U+2139',
    category: 'warnings',
    tags: ['information', 'info', 'sign', 'help', 'details', 'notice', 'guide', 'blue', 'i', 'ℹ'],
    renderContent: (opts) => {
      const c = resolveColors(opts, { fillPrimary: '#2563EB', stroke: '#1E40AF' });
      const badge = getBadgeMarkup(opts);
      const sw = opts.strokeWidth ?? 2;
      const o = opts.style === 'outline';
      const ink = o ? c.stroke : (opts.style === 'duotone' ? c.secondary : '#FFFFFF');
      return `${badge}<g stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="${o ? 'none' : c.primary}" stroke="${c.stroke}" stroke-width="${o ? sw : 1.2}" />
        <circle cx="16" cy="10" r="${o ? 1.5 : 1.6}" fill="${o ? 'none' : ink}" stroke="${o ? ink : 'none'}" stroke-width="${o ? sw : 0}" />
        <path d="M14.5 15.5h2.2v5.5h2.2" stroke="${ink}" stroke-width="${o ? sw : 2.2}" fill="none" />
      </g>`;
    },
  },
];
