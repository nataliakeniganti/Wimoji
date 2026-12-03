import { ALL_WIMOJI_ICONS, ICONS_BY_CHAR } from '../data/wimojiIcons';
import { WimojiStyle, WimojiStyleOptions } from '../types/wimoji';
import { renderWimojiInner } from './svgGenerator';

export interface SocialPreviewOptions {
  repoSlug?: string;
  style?: WimojiStyle;
  versionLabel?: string;
  installCommand?: string;
}

const SPECIMEN_CHARS = [
  '🫡', '🫶', '🫨', '❤️‍🔥',
  '👪', '👨‍👩‍👧‍👦', '🏃‍♀️‍➡️', '🤝',
  '🦊', '🐦‍🔥', '🪐', '🥐',
  '🧬', '🇯🇵', '🇸🇾', '🇳🇵',
];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getDefaultStyleOptions(style: WimojiStyle): WimojiStyleOptions {
  if (style === 'outline') {
    return {
      style: 'outline',
      primaryColor: '#F59E0B',
      secondaryColor: '#FDE68A',
      accentColor: '#EF4444',
      strokeColor: '#F4F4F5',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      badgeShape: 'none',
      badgeBg: '#1E293B',
      size: 32,
      skinTone: 'default',
    };
  }
  if (style === 'silhouette') {
    return {
      style: 'silhouette',
      primaryColor: '#F59E0B',
      secondaryColor: '#FDE68A',
      accentColor: '#EF4444',
      strokeColor: '#F59E0B',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      badgeShape: 'none',
      badgeBg: '#1E293B',
      size: 32,
      skinTone: 'default',
    };
  }
  if (style === 'duotone') {
    return {
      style: 'duotone',
      primaryColor: '#F59E0B',
      secondaryColor: '#FDE68A',
      accentColor: '#EF4444',
      strokeColor: '#D97706',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      badgeShape: 'none',
      badgeBg: '#1E293B',
      size: 32,
      skinTone: 'default',
    };
  }
  return {
    style: 'color',
    primaryColor: '#3B82F6',
    secondaryColor: '#93C5FD',
    accentColor: '#EF4444',
    strokeColor: '#0F172A',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    badgeShape: 'none',
    badgeBg: '#1E293B',
    size: 32,
    skinTone: 'default',
  };
}

/**
 * Generates an official 1280x640 (2:1) GitHub Repository Social Preview SVG
 * showcasing real vector emojis from the Wimoji library.
 */
export function generateGithubSocialPreviewSvg(opts: SocialPreviewOptions = {}): string {
  const repoSlug = (opts.repoSlug || 'wimoji/wimoji').trim() || 'wimoji/wimoji';
  const style: WimojiStyle = opts.style || 'color';
  const versionLabel = (opts.versionLabel || 'v1.0.0').trim() || 'v1.0.0';
  const installCommand = (opts.installCommand || 'npm install wimoji').trim() || 'npm install wimoji';
  const styleOptions = getDefaultStyleOptions(style);

  const styleDisplayName =
    style === 'color'
      ? 'Color Mode'
      : style === 'duotone'
      ? 'Duotone Mode'
      : style === 'outline'
      ? 'Outline Mode'
      : 'Silhouette Mode';

  const gridLinesV = Array.from({ length: 19 }, (_, idx) => {
    const x = 64 * (idx + 1);
    return `<line x1="${x}" y1="0" x2="${x}" y2="640" stroke="#18181B" stroke-width="1" />`;
  }).join('\n    ');

  const gridLinesH = Array.from({ length: 9 }, (_, idx) => {
    const y = 64 * (idx + 1);
    return `<line x1="0" y1="${y}" x2="1280" y2="${y}" stroke="#18181B" stroke-width="1" />`;
  }).join('\n    ');

  const cols = 4;
  const tileSize = 98;
  const gap = 14;
  const startX = 724;
  const startY = 142;
  const iconBox = 64; // 32 * 2.0 exact integer scale
  const iconScale = iconBox / 32;

  const specimenTiles = SPECIMEN_CHARS.map((ch, idx) => {
    const icon = ICONS_BY_CHAR.get(ch) || ICONS_BY_CHAR.get(ch.replace(/[\uFE0E\uFE0F]/g, ''));
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const tx = startX + col * (tileSize + gap);
    const ty = startY + row * (tileSize + gap);
    const ix = tx + (tileSize - iconBox) / 2;
    const iy = ty + (tileSize - iconBox) / 2;

    const inner = icon ? renderWimojiInner(icon, styleOptions) : '';

    return `<g>
      <rect x="${tx}" y="${ty}" width="${tileSize}" height="${tileSize}" rx="16" fill="#18181B" stroke="#27272A" stroke-width="1.2" />
      <g transform="translate(${ix} ${iy}) scale(${iconScale})">
        ${inner}
      </g>
    </g>`;
  }).join('\n    ');

  const totalCountStr = ALL_WIMOJI_ICONS.length.toLocaleString('en-US');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 640" width="1280" height="640" fill="none">
  <defs>
    <radialGradient id="wimoji-gh-glow" cx="74%" cy="50%" r="48%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.16" />
      <stop offset="60%" stop-color="#F59E0B" stop-opacity="0.04" />
      <stop offset="100%" stop-color="#09090B" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="wimoji-gh-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#09090B" />
      <stop offset="100%" stop-color="#0F1014" />
    </linearGradient>
    <clipPath id="wimoji-gh-card-clip">
      <rect x="28" y="28" width="1224" height="584" rx="28" />
    </clipPath>
  </defs>

  <!-- Canvas Backdrop -->
  <rect width="1280" height="640" fill="url(#wimoji-gh-bg)" />

  <g clip-path="url(#wimoji-gh-card-clip)">
    <!-- Background Architectural Grid -->
    ${gridLinesV}
    ${gridLinesH}
    <rect width="1280" height="640" fill="url(#wimoji-gh-glow)" />
  </g>

  <!-- Outer Safe Frame -->
  <rect x="28" y="28" width="1224" height="584" rx="28" stroke="#27272A" stroke-width="1.5" fill="none" />

  <!-- Left Column: Identity, Metrics & Install -->
  <g>
    <!-- Brand Mark + Repo Path -->
    <rect x="76" y="78" width="44" height="44" rx="11" fill="#F59E0B" fill-opacity="0.14" stroke="#F59E0B" stroke-opacity="0.4" stroke-width="1.2" />
    <text x="98" y="108" text-anchor="middle" font-family="'Plus Jakarta Sans', 'Noto Sans', sans-serif" font-size="22" font-weight="800" fill="#FBBF24">W</text>
    <text x="136" y="106" font-family="'JetBrains Mono', monospace" font-size="18" font-weight="500" fill="#A1A1AA">${escapeXml(repoSlug)}</text>
    <circle cx="${152 + repoSlug.length * 10.8}" cy="100" r="3" fill="#52525B" />
    <text x="${166 + repoSlug.length * 10.8}" y="106" font-family="'JetBrains Mono', monospace" font-size="16" font-weight="600" fill="#FBBF24">${escapeXml(versionLabel)}</text>

    <!-- Primary Title & Subtitle -->
    <text x="74" y="214" font-family="'Plus Jakarta Sans', 'Noto Sans', sans-serif" font-size="76" font-weight="800" letter-spacing="-2" fill="#FFFFFF">Wimoji</text>
    <text x="76" y="268" font-family="'Plus Jakarta Sans', 'Noto Sans', sans-serif" font-size="27" font-weight="600" fill="#E4E4E7">Open vector emoji &amp; icon system</text>
    <text x="76" y="306" font-family="'Plus Jakarta Sans', 'Noto Sans', sans-serif" font-size="27" font-weight="400" fill="#A1A1AA">32×32 grid · 4 styles · full Fitzpatrick tones.</text>

    <!-- Divider -->
    <line x1="76" y1="358" x2="620" y2="358" stroke="#27272A" stroke-width="1.2" />

    <!-- Spec Metrics -->
    <g>
      <text x="76" y="408" font-family="'JetBrains Mono', monospace" font-size="28" font-weight="700" fill="#FFFFFF">${escapeXml(totalCountStr)}</text>
      <text x="76" y="432" font-family="'Plus Jakarta Sans', 'Noto Sans', sans-serif" font-size="14" font-weight="500" fill="#71717A">Vector Emojis</text>

      <text x="234" y="408" font-family="'JetBrains Mono', monospace" font-size="28" font-weight="700" fill="#FBBF24">4 Styles</text>
      <text x="234" y="432" font-family="'Plus Jakarta Sans', 'Noto Sans', sans-serif" font-size="14" font-weight="500" fill="#71717A">Color · Duo · Outline · Solid</text>

      <text x="458" y="408" font-family="'JetBrains Mono', monospace" font-size="28" font-weight="700" fill="#FFFFFF">32×32</text>
      <text x="458" y="432" font-family="'Plus Jakarta Sans', 'Noto Sans', sans-serif" font-size="14" font-weight="500" fill="#71717A">SVG · TSX · PNG</text>
    </g>

    <!-- Terminal Install Bar -->
    <rect x="76" y="492" width="544" height="58" rx="14" fill="#141417" stroke="#27272A" stroke-width="1.3" />
    <text x="100" y="527" font-family="'JetBrains Mono', monospace" font-size="18" font-weight="700" fill="#F59E0B">$</text>
    <text x="122" y="527" font-family="'JetBrains Mono', monospace" font-size="18" font-weight="500" fill="#F4F4F5">${escapeXml(installCommand)}</text>
    <text x="596" y="526" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="13" font-weight="500" fill="#71717A">Nov 20, 2026</text>
  </g>

  <!-- Right Column: Curated Vector Specimen Matrix -->
  <g>
    <rect x="694" y="76" width="510" height="488" rx="22" fill="#0E0E11" stroke="#27272A" stroke-width="1.5" />
    <!-- Card Header -->
    <line x1="694" y1="122" x2="1204" y2="122" stroke="#27272A" stroke-width="1.2" />
    <circle cx="722" cy="99" r="5" fill="#3F3F46" />
    <circle cx="740" cy="99" r="5" fill="#3F3F46" />
    <circle cx="758" cy="99" r="5" fill="#3F3F46" />
    <text x="780" y="104" font-family="'JetBrains Mono', monospace" font-size="13" font-weight="600" fill="#A1A1AA">${escapeXml(styleDisplayName)}</text>
    <text x="1178" y="104" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="500" fill="#71717A">SVG · React · ZIP</text>

    <!-- 4x4 Wimoji Specimen Tiles -->
    ${specimenTiles}
  </g>
</svg>`;
}
