import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  Download,
  Search,
  Layers,
  Palette,
  Sliders,
  Flag,
  Code2,
  Eye,
  Copy,
  Check,
  Sparkles,
  Star,
  ExternalLink,
  X,
} from 'lucide-react';
import {
  WimojiCategory,
  WimojiIconDef,
  WimojiSkinTone,
  WimojiStyle,
  WimojiStyleOptions,
} from '../types/wimoji';
import { AppTab } from './Header';
import { CATEGORIES, WIMOJI_VENDOR_URLS } from '../data/constants';
import { SKIN_TONE_DEFS, isSkinnableIcon } from '../utils/skinTones';
import { renderWimojiInner, generateSvgString } from '../utils/svgGenerator';

interface HomeViewProps {
  allIcons: WimojiIconDef[];
  iconsByChar: Map<string, WimojiIconDef>;
  categoryCounts: Record<WimojiCategory, number>;
  options: WimojiStyleOptions;
  setOptions: React.Dispatch<React.SetStateAction<WimojiStyleOptions>>;
  onNavigateTab: (tab: AppTab) => void;
  onExploreCategory: (category: WimojiCategory) => void;
  onSearchLibrary: (query: string) => void;
  onInspectIcon: (icon: WimojiIconDef) => void;
  onOpenBulkExport: () => void;
  onOpenPlaygroundModal: () => void;
}

const HERO_SPECIMEN_CHARS = [
  '🫡', '🫶', '🦊', '🪐', '🐦‍🔥', '🥐', '🧬', '🧭',
  '🚴‍♀️', '🤦‍♂️', '🤷‍♀️', '🧔‍♂️', '🤝', '🙋‍♀️', '🇺🇸', '🇯🇵',
  '🇧🇷', '🇳🇵', '🇿🇦', '🏳️‍🌈', '❤️‍🔥', '🎸', '🍵', '🎉',
];

const STYLE_COMPARE_CHARS = ['🦊', '🥑', '🚀', '🧭', '🎉', '🦖'];
const SKIN_COMPARE_CHARS = ['🙋‍♀️', '🤦‍♂️', '🧔‍♀️', '🤝', '🧑‍🤝‍🧑', '👩‍❤️‍💋‍👨'];
const FLAG_SHOWCASE_CHARS = [
  '🇺🇸', '🇬🇧', '🇯🇵', '🇧🇷', '🇨🇦', '🇳🇵',
  '🇿🇦', '🇺🇳', '🇪🇺', '🇽🇰', '🏳️‍🌈', '🏴‍☠️',
];
const LATEST_RELEASE_HIGHLIGHTS = [
  '🙍‍♂️', '🙍‍♀️', '🙅‍♂️', '🙆‍♀️', '🙋‍♂️', '🧏‍♀️', '🙇‍♂️', '🤦‍♀️',
  '🤷‍♂️', '🇷🇪', '🇸🇦', '🇹🇷', '🇺🇦', '🇻🇳', '🇽🇰', '🇿🇦',
];

const CATEGORY_PREVIEW_CHARS: Record<WimojiCategory, string[]> = {
  all: ['😀', '🦊', '🚀', '🎉'],
  'smileys-emotion': ['🥹', '🫡', '🫨', '❤️‍🔥'],
  'people-body': ['🫶', '🤝', '🚴‍♀️', '🙋‍♀️'],
  component: ['🏻', '🏽', '🏿', '🦰'],
  'animals-nature': ['🦊', '🐦‍🔥', '🦖', '🪐'],
  'food-drink': ['🥐', '🥑', '🧋', '🍵'],
  'travel-places': ['🚀', '🧭', '🏔️', '🗼'],
  activities: ['🎉', '🏆', '🎨', '⚽'],
  objects: ['🧬', '🎸', '📸', '💻'],
  symbols: ['⚡', '♻️', '✨', '💠'],
  flags: ['🇺🇸', '🇯🇵', '🇧🇷', '🇳🇵'],
  'extras-unicode': ['🪑\u200D➡️', '♔', '♲', '☻'],
};

const STYLE_MODES: { id: WimojiStyle; label: string; desc: string }[] = [
  { id: 'color', label: 'Color', desc: 'Vibrant multi-tone vector fills' },
  { id: 'duotone', label: 'Duotone', desc: 'Primary + secondary tint system' },
  { id: 'outline', label: 'Outline', desc: 'Clean precision linework' },
  { id: 'silhouette', label: 'Silhouette', desc: 'Solid monochrome glyphs' },
];

export const HomeView: React.FC<HomeViewProps> = ({
  allIcons,
  iconsByChar,
  categoryCounts,
  options,
  setOptions,
  onNavigateTab,
  onExploreCategory,
  onSearchLibrary,
  onInspectIcon,
  onOpenBulkExport,
  onOpenPlaygroundModal,
}) => {
  const [heroSearch, setHeroSearch] = useState('');
  const [copiedSvg, setCopiedSvg] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  const resolveIcon = (char: string): WimojiIconDef | undefined =>
    iconsByChar.get(char) || iconsByChar.get(char.replace(/[\uFE0E\uFE0F]/g, ''));

  const heroSpecimens = useMemo(
    () =>
      HERO_SPECIMEN_CHARS.map((ch) => resolveIcon(ch)).filter(
        (icon): icon is WimojiIconDef => icon !== undefined
      ),
    [iconsByChar]
  );

  const styleCompareIcons = useMemo(
    () =>
      STYLE_COMPARE_CHARS.map((ch) => resolveIcon(ch)).filter(
        (icon): icon is WimojiIconDef => icon !== undefined
      ),
    [iconsByChar]
  );

  const skinCompareIcons = useMemo(
    () =>
      SKIN_COMPARE_CHARS.map((ch) => resolveIcon(ch)).filter(
        (icon): icon is WimojiIconDef => icon !== undefined
      ),
    [iconsByChar]
  );

  const flagShowcaseIcons = useMemo(
    () =>
      FLAG_SHOWCASE_CHARS.map((ch) => resolveIcon(ch)).filter(
        (icon): icon is WimojiIconDef => icon !== undefined
      ),
    [iconsByChar]
  );

  const latestHighlights = useMemo(
    () =>
      LATEST_RELEASE_HIGHLIGHTS.map((ch) => resolveIcon(ch)).filter(
        (icon): icon is WimojiIconDef => icon !== undefined
      ),
    [iconsByChar]
  );

  const skinnableCount = useMemo(
    () => allIcons.filter((icon) => isSkinnableIcon(icon)).length,
    [allIcons]
  );

  const browsableCategories = useMemo(
    () => CATEGORIES.filter((cat) => cat.id !== 'all' && categoryCounts[cat.id] > 0),
    [categoryCounts]
  );

  const codeSpecimenIcon = useMemo(
    () => resolveIcon('🚀') ?? allIcons[0],
    [iconsByChar, allIcons]
  );

  const codeSpecimenSvg = useMemo(
    () => (codeSpecimenIcon ? generateSvgString(codeSpecimenIcon, { ...options, size: 32 }) : ''),
    [codeSpecimenIcon, options]
  );

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchLibrary(heroSearch.trim());
  };

  const handleCopySpecimenSvg = () => {
    if (!codeSpecimenSvg) return;
    navigator.clipboard.writeText(codeSpecimenSvg);
    setCopiedSvg(true);
    setTimeout(() => setCopiedSvg(false), 1800);
  };

  const renderSvgNode = (icon: WimojiIconDef, customOpts?: Partial<WimojiStyleOptions>) => {
    const merged: WimojiStyleOptions = { ...options, ...customOpts };
    return (
      <svg
        viewBox="0 0 32 32"
        className="h-full w-full overflow-visible"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: renderWimojiInner(icon, merged) }}
      />
    );
  };

  return (
    <main className="flex-1 flex flex-col">
      {/* 0. Homepage Announcement Banner */}
      {showBanner && (
        <section
          aria-label="Wimoji announcement banner"
          className="border-b border-amber-500/20 bg-gradient-to-r from-amber-500/10 via-neutral-900/90 to-sky-500/10"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs min-w-0">
              <span className="inline-flex items-center gap-1.5 rounded border border-amber-500/30 bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-300 shrink-0">
                <Sparkles className="h-3 w-3" />
                <span>Wimoji v1.0.1</span>
              </span>
              <p className="text-neutral-200 leading-snug">
                Open-source vector emoji vendor ({allIcons.length.toLocaleString()} emojis, CC BY 4.0) — star the repo on GitHub &amp; check our upcoming Emojipedia listing.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 ml-auto">
              <a
                href={WIMOJI_VENDOR_URLS.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-300 hover:bg-amber-500/25 hover:text-amber-200 transition-colors"
              >
                <Star className="h-3 w-3" />
                <span>Star on GitHub</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={WIMOJI_VENDOR_URLS.emojipediaVendor}
                target="_blank"
                rel="noopener noreferrer"
                title={WIMOJI_VENDOR_URLS.statusNote}
                className="hidden sm:inline-flex items-center gap-1 rounded-md border border-neutral-700/80 bg-neutral-900/80 px-2.5 py-1 text-xs font-medium text-neutral-300 hover:border-neutral-600 hover:text-white transition-colors"
              >
                <span>Emojipedia (Upcoming)</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={() => setShowBanner(false)}
                aria-label="Dismiss announcement banner"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-neutral-400 hover:bg-neutral-800/80 hover:text-white transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 1. Hero Proposition & Live Specimen Stage */}
      <section className="relative overflow-hidden border-b border-neutral-900 bg-gradient-to-b from-neutral-900/40 via-neutral-950 to-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Search / CTA */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                <span>v1.0.1 · Released Nov 20, 2026 · 32×32 Pixel Grid</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] text-balance">
                Handcrafted vector emojis engineered for interfaces.
              </h1>

              <p className="text-base text-neutral-400 leading-relaxed max-w-xl">
                {allIcons.length.toLocaleString()} crisp vector emojis crafted on a strict 32×32
                grid—rendered dynamically in 4 styles with Unicode Fitzpatrick skin tones, full A–Z
                world flags, and instant SVG, TSX &amp; ZIP exports.
              </p>

              {/* Quick Search Form */}
              <form onSubmit={handleHeroSearchSubmit} className="relative max-w-md">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder={`Search ${allIcons.length.toLocaleString()} emojis by name, :shortcode:, or U+hex...`}
                  aria-label="Search Wimoji library"
                  className="w-full rounded-xl border border-neutral-800 bg-neutral-900/90 pl-10 pr-24 py-3 text-sm text-neutral-100 placeholder:text-neutral-500 focus:border-amber-500/60 focus:outline-none focus:ring-1 focus:ring-amber-500/50"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:bg-neutral-700 hover:text-white transition-colors"
                >
                  Search
                </button>
              </form>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigateTab('library')}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-amber-400 transition-colors"
                >
                  <span>Explore All {allIcons.length.toLocaleString()} Emojis</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('picker')}
                  className="inline-flex items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/80 px-4 py-2.5 text-sm font-medium text-neutral-200 hover:border-neutral-700 hover:text-white transition-colors"
                >
                  <span>Open Emoji Picker</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-neutral-400">
                <button
                  type="button"
                  onClick={onOpenBulkExport}
                  className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Full ZIP</span>
                </button>
                <span aria-hidden="true" className="text-neutral-700">·</span>
                <button
                  type="button"
                  onClick={onOpenPlaygroundModal}
                  className="inline-flex items-center gap-1.5 hover:text-amber-400 transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Preview in UI Mockups</span>
                </button>
              </div>
            </div>

            {/* Right Interactive Live Specimen Stage */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 sm:p-6 shadow-2xl space-y-5">
                {/* Stage Controls: Style + Skin Tone */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-4">
                  <div
                    role="tablist"
                    aria-label="Preview vector style"
                    className="inline-flex items-center rounded-lg border border-neutral-800 bg-neutral-950 p-1"
                  >
                    {STYLE_MODES.map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        role="tab"
                        aria-selected={options.style === mode.id}
                        onClick={() => setOptions((prev) => ({ ...prev, style: mode.id }))}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                          options.style === mode.id
                            ? 'bg-amber-500 text-neutral-950 font-semibold'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>

                  {/* Fitzpatrick Swatches */}
                  <div className="flex items-center gap-1.5" aria-label="Skin tone selector">
                    <span className="text-[11px] font-mono text-neutral-500 mr-1">Tone</span>
                    {SKIN_TONE_DEFS.map((tone) => {
                      const active = (options.skinTone ?? 'default') === tone.id;
                      return (
                        <button
                          key={tone.id}
                          type="button"
                          onClick={() =>
                            setOptions((prev) => ({
                              ...prev,
                              skinTone: tone.id as WimojiSkinTone,
                            }))
                          }
                          title={tone.label}
                          aria-label={tone.label}
                          aria-pressed={active}
                          className={`h-5 w-5 rounded-full border transition-transform ${
                            active
                              ? 'scale-110 ring-2 ring-amber-400 ring-offset-2 ring-offset-neutral-950 border-white/60'
                              : 'border-neutral-700 hover:scale-105'
                          }`}
                          style={{ backgroundColor: tone.baseHex }}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* 6x4 Specimen Grid */}
                <div className="grid grid-cols-6 gap-2.5">
                  {heroSpecimens.map((icon) => (
                    <button
                      key={icon.id}
                      type="button"
                      onClick={() => onInspectIcon(icon)}
                      title={`${icon.name} (${icon.char}) — Inspect SVG`}
                      className="group aspect-square rounded-xl border border-neutral-800/80 bg-neutral-950/80 p-2.5 flex items-center justify-center hover:border-amber-500/50 hover:bg-neutral-900 transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-500"
                    >
                      <div className="h-8 w-8 transition-transform group-hover:scale-110">
                        {renderSvgNode(icon)}
                      </div>
                      <span className="sr-only">{icon.name}</span>
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between text-[11px] text-neutral-500 pt-1">
                  <span>Click any specimen above to inspect SVG paths &amp; copy JSX</span>
                  <span className="font-mono text-neutral-400 uppercase">{options.style}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Architectural Proof Strip */}
      <section className="border-b border-neutral-900 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-white tabular-nums">
                {allIcons.length.toLocaleString()}
              </div>
              <div className="text-xs font-medium text-neutral-300">Handcrafted Emojis</div>
              <div className="text-[11px] text-neutral-500">Strict 32×32 pixel viewBox</div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-amber-400 tabular-nums">
                4 Modes
              </div>
              <div className="text-xs font-medium text-neutral-300">Synchronized Vector Styles</div>
              <div className="text-[11px] text-neutral-500">Color, Duotone, Outline &amp; Silhouette</div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400 tabular-nums">
                {skinnableCount} × 6
              </div>
              <div className="text-xs font-medium text-neutral-300">Fitzpatrick &amp; 475 Duo Pairs</div>
              <div className="text-[11px] text-neutral-500">Interactive single &amp; dual skin tones</div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-sky-400 tabular-nums">
                {categoryCounts.flags}
              </div>
              <div className="text-xs font-medium text-neutral-300">A–Z Flags &amp; Subdivisions</div>
              <div className="text-[11px] text-neutral-500">Pole-free rounded 32×32 geometry</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Capabilities Bento Grid */}
      <section className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Built as a Programmable Emoji System
            </h2>
            <p className="mt-1 text-sm text-neutral-400 max-w-2xl">
              Every symbol responds dynamically to stroke weight, custom brand palettes, skin-tone
              modifiers, and export packaging.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('docs')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors shrink-0"
          >
            <span>Read Specification</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 01: Four Synchronized Vector Styles */}
          <div className="lg:col-span-7 rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-mono text-amber-400">
                  <Layers className="h-3.5 w-3.5" />
                  <span>01 · Four Synchronized Vector Styles</span>
                </span>
                <span className="font-mono text-xs text-neutral-400 tabular-nums">
                  Stroke {options.strokeWidth.toFixed(2)}px
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">
                One 32×32 geometry, four instant rendering weights
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Switch any emoji between Color, Duotone, Outline, and Silhouette modes—or tune
                outline stroke thickness in real time without changing icon coordinates.
              </p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {styleCompareIcons.map((icon) => (
                <button
                  key={icon.id}
                  type="button"
                  onClick={() => onInspectIcon(icon)}
                  title={`${icon.name} (${icon.char})`}
                  className="rounded-xl border border-neutral-800 bg-neutral-950/80 p-3 flex flex-col items-center gap-2 hover:border-amber-500/50 transition-colors"
                >
                  <div className="h-8 w-8">{renderSvgNode(icon)}</div>
                  <span className="text-[10px] font-mono text-neutral-500 truncate w-full text-center">
                    {options.style}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-800/80 pt-4">
              <div className="flex items-center gap-2">
                {STYLE_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setOptions((prev) => ({ ...prev, style: m.id }))}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      options.style === m.id
                        ? 'bg-neutral-800 text-amber-400'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2.5 text-xs text-neutral-400">
                <Sliders className="h-3.5 w-3.5 text-neutral-500" />
                <span>Stroke</span>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.25}
                  value={options.strokeWidth}
                  onChange={(e) =>
                    setOptions((prev) => ({
                      ...prev,
                      strokeWidth: parseFloat(e.target.value),
                    }))
                  }
                  className="w-24 accent-amber-500 cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Card 02: Fitzpatrick & Duo Tones */}
          <div className="lg:col-span-5 rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400">
                <Palette className="h-3.5 w-3.5" />
                <span>02 · Fitzpatrick &amp; Duo Tones</span>
              </span>
              <h3 className="text-lg font-bold text-white">
                {skinnableCount} base emojis + 475 multi-tone pairs
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Full Unicode Fitzpatrick Type 1–6 support plus independent left/right skin tones
                across handshake, holding-hands, kiss, and couple sequences.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {skinCompareIcons.map((icon, idx) => {
                const sampleTone = SKIN_TONE_DEFS[(idx + 1) % SKIN_TONE_DEFS.length].id;
                return (
                  <button
                    key={icon.id}
                    type="button"
                    onClick={() => onInspectIcon(icon)}
                    title={`${icon.name} (${icon.char})`}
                    className="rounded-xl border border-neutral-800 bg-neutral-950/80 p-3 flex items-center justify-center hover:border-emerald-500/50 transition-colors"
                  >
                    <div className="h-8 w-8">
                      {renderSvgNode(icon, { style: 'color', skinTone: sampleTone })}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-neutral-800/80 pt-4">
              <span className="text-[11px] text-neutral-500 font-mono">
                6 tones · 25 dual pairs per duo icon
              </span>
              <button
                type="button"
                onClick={() => onNavigateTab('skintones')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <span>Open Skin Tones</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Card 03: Complete A–Z World Flags */}
          <div className="lg:col-span-5 rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-xs font-mono text-sky-400">
                <Flag className="h-3.5 w-3.5" />
                <span>03 · Complete A–Z World Flags</span>
              </span>
              <h3 className="text-lg font-bold text-white">
                {categoryCounts.flags} pole-free country &amp; subdivision flags
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Complete regional indicators from Ascension Island to Zimbabwe, Nepal double
                pennants, UK subdivisions, and pride &amp; organization banners.
              </p>
            </div>

            <div className="grid grid-cols-6 gap-2">
              {flagShowcaseIcons.map((icon) => (
                <button
                  key={icon.id}
                  type="button"
                  onClick={() => onInspectIcon(icon)}
                  title={`${icon.name} (${icon.char})`}
                  className="aspect-square rounded-lg border border-neutral-800 bg-neutral-950/80 p-1.5 flex items-center justify-center hover:border-sky-500/50 transition-colors"
                >
                  <div className="h-6 w-6">{renderSvgNode(icon, { style: 'color' })}</div>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-neutral-800/80 pt-4">
              <span className="text-[11px] text-neutral-500 font-mono">
                🇦🇨 through 🇿🇼 + 🏴󠁧󠁢󠁥󠁮󠁧󠁿 🏴󠁧󠁢󠁳󠁣󠁴󠁿 🏴󠁧󠁢󠁷󠁬󠁳󠁿
              </span>
              <button
                type="button"
                onClick={() => onExploreCategory('flags')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors"
              >
                <span>Browse Flags</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Card 04: Production SVG Markup & UI Mockups */}
          <div className="lg:col-span-7 rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-mono text-amber-400">
                  <Code2 className="h-3.5 w-3.5" />
                  <span>04 · Production SVG Markup &amp; UI Mockups</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopySpecimenSvg}
                  className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors"
                >
                  {copiedSvg ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy SVG</span>
                    </>
                  )}
                </button>
              </div>
              <h3 className="text-lg font-bold text-white">
                Zero font-glyph dependencies, clean inline vector DOM
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                All SVG text nodes are pre-compiled into pure vector paths so exported SVGs and
                PNGs render identically across Safari, Chrome, Figma, and Node.js.
              </p>
            </div>

            {codeSpecimenIcon && (
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
                <div className="sm:col-span-3 rounded-xl border border-neutral-800 bg-neutral-950 p-4 flex flex-col items-center justify-center gap-2">
                  <div className="h-12 w-12">{renderSvgNode(codeSpecimenIcon)}</div>
                  <span className="text-[11px] font-mono text-neutral-400">
                    {codeSpecimenIcon.id}
                  </span>
                </div>
                <pre className="sm:col-span-9 rounded-xl border border-neutral-800 bg-neutral-950 p-3.5 font-mono text-[11px] text-neutral-300 overflow-x-auto max-h-36 leading-relaxed">
                  {codeSpecimenSvg}
                </pre>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-neutral-800/80 pt-4">
              <span className="text-[11px] text-neutral-500 font-mono">
                npm install wimoji · CLI · React TSX · Bulk ZIP
              </span>
              <button
                type="button"
                onClick={() => onNavigateTab('playground')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
              >
                <span>Open Style Playground</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Category Directory */}
      <section className="border-t border-neutral-900 bg-neutral-950 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Browse by Unicode Category
              </h2>
              <p className="mt-1 text-sm text-neutral-400">
                Organized cleanly to match Emojibase CLDR groups across all{' '}
                {allIcons.length.toLocaleString()} emojis.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onExploreCategory('all')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors shrink-0"
            >
              <span>View Complete Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {browsableCategories.map((cat) => {
              const previewChars = CATEGORY_PREVIEW_CHARS[cat.id] ?? [];
              const previewIcons = previewChars
                .map((ch) => resolveIcon(ch))
                .filter((icon): icon is WimojiIconDef => icon !== undefined);

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onExploreCategory(cat.id)}
                  className="group rounded-xl border border-neutral-800/90 bg-neutral-900/40 p-4 text-left hover:border-amber-500/40 hover:bg-neutral-900/80 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white group-hover:text-amber-300 transition-colors truncate">
                      {cat.label}
                    </span>
                    <span className="font-mono text-xs text-neutral-500 tabular-nums">
                      {categoryCounts[cat.id]}
                    </span>
                  </div>

                  <p className="text-[11px] text-neutral-500 line-clamp-2 min-h-[2rem]">
                    {cat.description}
                  </p>

                  <div className="flex items-center gap-2 pt-1">
                    {previewIcons.map((icon) => (
                      <div
                        key={icon.id}
                        className="h-7 w-7 rounded-lg border border-neutral-800 bg-neutral-950 p-1 flex items-center justify-center"
                      >
                        {renderSvgNode(icon)}
                      </div>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Release Highlights & Bulk Export CTA */}
      <section className="border-t border-neutral-900 bg-neutral-900/20 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-mono text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>v1.0.1 Released · Nov 20, 2026</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Ready to drop into Figma, React, or static SVG pipelines.
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Install the <code className="text-neutral-200">wimoji</code> npm package, browse the
                v1.0.1 changelog, or export the entire {allIcons.length.toLocaleString()}-emoji
                collection as an organized ZIP archive.
              </p>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {latestHighlights.map((icon) => (
                  <button
                    key={icon.id}
                    type="button"
                    onClick={() => onInspectIcon(icon)}
                    title={`${icon.name} (${icon.char})`}
                    className="h-8 w-8 rounded-lg border border-neutral-800 bg-neutral-950 p-1.5 hover:border-amber-500/50 transition-colors"
                  >
                    {renderSvgNode(icon)}
                    <span className="sr-only">{icon.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenBulkExport}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-amber-400 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Download Full ZIP</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('changelog')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-700 bg-neutral-950 px-5 py-3 text-sm font-medium text-neutral-200 hover:border-neutral-600 hover:text-white transition-colors"
              >
                <span>Read v1.0.1 Changelog</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};