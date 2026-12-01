# Wimoji

**2,189 crisp vector emoji and icons on a normalized 32×32 grid.** Find, customize, and export consistent SVG artwork in the browser—or retrieve it from your terminal.

<p>
  <a href="https://nataliakeniganti.github.io/Wimoji/"><strong>Open the web studio →</strong></a>
  &nbsp;&nbsp;
  <a href="https://www.npmjs.com/package/wimoji"><strong>Get the npm CLI</strong></a>
</p>

<p>
  <a href="https://nataliakeniganti.github.io/Wimoji/">
    <img src="https://opengraph.githubassets.com/1/nataliakeniganti/Wimoji" alt="Wimoji preview" />
  </a>
</p>

## Why Wimoji

- **Browse a focused catalog:** search by name, category, Unicode value, or tags.
- **Make it yours:** preview color, outline, duotone, and silhouette styles; then adjust palettes, strokes, badges, and skin tones.
- **Ship in the format you need:** copy SVG markup, export ZIP files, generate PNG assets, or convert text to vector paths.
- **Use the same library in scripts:** retrieve SVGs by emoji, icon name, ID, or Unicode code point with the Wimoji CLI.

## Try the CLI

Requires Node.js 18 or newer.

```sh
npm install --global wimoji
wimoji get "🎉" --output party-popper.svg
```

Without `--output`, `wimoji get` prints the SVG to standard output:

```sh
wimoji get "🎉" > party-popper.svg
```

Use `--style color|outline|duotone|silhouette` and `--size <pixels>` to customize the result. Run `wimoji --help` for all commands.

[Deploy website](https://github.com/nataliakeniganti/Wimoji/actions/workflows/deploy-pages.yml/badge.svg)
[![Deploy website](https://github.com/nataliakeniganti/Wimoji/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/nataliakeniganti/Wimoji/actions/workflows/deploy-pages.yml)
[![Generate SVGs](https://github.com/nataliakeniganti/Wimoji/actions/workflows/generate-svgs.yml/badge.svg)](https://github.com/nataliakeniganti/Wimoji/actions/workflows/generate-svgs.yml)
[![Generate PNGs](https://github.com/nataliakeniganti/Wimoji/actions/workflows/generate-pngs.yml/badge.svg)](https://github.com/nataliakeniganti/Wimoji/actions/workflows/generate-pngs.yml)
[![Generate Fonts](https://github.com/nataliakeniganti/Wimoji/actions/workflows/generate-fonts.yml/badge.svg)](https://github.com/nataliakeniganti/Wimoji/actions/workflows/generate-fonts.yml)
[![Latest release](https://img.shields.io/github/v/release/nataliakeniganti/Wimoji.svg?style=flat)](https://github.com/nataliakeniganti/Wimoji/releases)
[![npm](https://img.shields.io/npm/v/wimoji.svg?style=flat)](https://www.npmjs.com/package/wimoji)
[![Fonts](https://img.shields.io/badge/fonts-9%20formats-2b6cb0.svg?style=flat)](font/)
[![Artwork](https://img.shields.io/badge/artwork-CC%20BY%204.0-8a2be2.svg?style=flat)](color/)
[![License: CC BY 4.0](https://img.shields.io/badge/license-CC%20BY%204.0-lightgrey.svg)](LICENSE)
[![Node.js >=18](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Built with Bun](https://img.shields.io/badge/built%20with-Bun-000000?logo=bun&logoColor=white)](https://bun.sh/)
[![Started](https://img.shields.io/badge/started-4%20Oct%202026-d4a000.svg?style=flat)](HISTORY.md)
[![Last commit](https://img.shields.io/github/last-commit/nataliakeniganti/Wimoji.svg?style=flat)](https://github.com/nataliakeniganti/Wimoji/commits/main)

## Announcement

[Wimoji 1.0 is coming soon](https://milanszulc.blogspot.com/2026/11/wimoji-100-is-coming-soon-on-november.html).

## Features

- Search and browse icons by category, name, Unicode value, or tags.
- Preview color, outline, duotone, and silhouette styles.
- Customize palettes, stroke settings, badges, and skin tones.
- Inspect and copy SVG markup, or export selected icons as a ZIP.
- Generate PNG assets at 64×64, 128×128, 256×256, and 512×512.
- Convert SVG text to vector paths using precomputed Noto Sans, Noto Sans CJK SC, and Noto Serif Devanagari glyph outlines. The resulting SVGs do not depend on fonts at render time.
