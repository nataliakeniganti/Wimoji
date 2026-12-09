# Wimoji

**2,189 crisp vector emoji and icons on a normalized 32×32 grid.** Find, customize, and export consistent SVG artwork in the browser—or retrieve it from your terminal.

<p>
  <a href="https://nataliakeniganti.github.io/Wimoji/"><strong>Open the web studio →</strong></a>
  &nbsp;&nbsp;
  <a href="https://www.npmjs.com/package/wimoji"><strong>Get the npm CLI</strong></a>
  &nbsp;&nbsp;
  <a href="https://emojipedia.org/wimoji"><strong>Wimoji on Emojipedia →</strong></a>
</p>

<p>
  <a href="https://nataliakeniganti.github.io/Wimoji/">
    <img src="https://opengraph.githubassets.com/1/nataliakeniganti/Wimoji" alt="Wimoji preview" />
  </a>
</p>

## What you can do

- **Find the right artwork:** search by name, category, Unicode value, or tags.
- **Match your style:** preview color, outline, duotone, and silhouette; customize palettes, strokes, badges, and skin tones.
- **Export for your product:** copy SVG markup, download selected icons as a ZIP, or generate PNGs and React TSX components.
- **Make text resolution-independent:** convert text to vector paths using included glyph outlines, so SVGs do not depend on fonts at render time.
- **Automate from the terminal:** retrieve artwork by emoji, name, ID, or Unicode code point with the Wimoji CLI.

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

## Sources

- [GitHub repository](https://github.com/nataliakeniganti/Wimoji)
- [Emojipedia vendor page](https://emojipedia.org/wimoji)
- [npm package](https://www.npmjs.com/package/wimoji)
- [Web studio](https://nataliakeniganti.github.io/Wimoji/)

[![Deploy website](https://github.com/nataliakeniganti/Wimoji/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/nataliakeniganti/Wimoji/actions/workflows/deploy-pages.yml)
[![Generate SVGs](https://github.com/nataliakeniganti/Wimoji/actions/workflows/generate-svgs.yml/badge.svg)](https://github.com/nataliakeniganti/Wimoji/actions/workflows/generate-svgs.yml)
[![Generate PNGs](https://github.com/nataliakeniganti/Wimoji/actions/workflows/generate-pngs.yml/badge.svg)](https://github.com/nataliakeniganti/Wimoji/actions/workflows/generate-pngs.yml)
[![Generate Fonts](https://github.com/nataliakeniganti/Wimoji/actions/workflows/generate-fonts.yml/badge.svg)](https://github.com/nataliakeniganti/Wimoji/actions/workflows/generate-fonts.yml)
[![Latest release](https://img.shields.io/github/v/release/nataliakeniganti/Wimoji.svg?style=flat)](https://github.com/nataliakeniganti/Wimoji/releases)
[![npm](https://img.shields.io/npm/v/wimoji.svg?style=flat)](https://www.npmjs.com/package/wimoji)
[![Emojipedia](https://img.shields.io/badge/Emojipedia-Wimoji-0c4a6e.svg)](https://emojipedia.org/wimoji)
[![Fonts](https://img.shields.io/badge/fonts-9%20formats-2b6cb0.svg?style=flat)](font/)
[![Artwork](https://img.shields.io/badge/artwork-CC%20BY%204.0-8a2be2.svg?style=flat)](color/)
[![License: CC BY 4.0](https://img.shields.io/badge/license-CC%20BY%204.0-lightgrey.svg)](LICENSE)
[![Node.js >=18](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Built with Bun](https://img.shields.io/badge/built%20with-Bun-000000?logo=bun&logoColor=white)](https://bun.sh/)
[![Started](https://img.shields.io/badge/started-4%20Oct%202026-d4a000.svg?style=flat)](HISTORY.md)
[![Last commit](https://img.shields.io/github/last-commit/nataliakeniganti/Wimoji.svg?style=flat)](https://github.com/nataliakeniganti/Wimoji/commits/main)

## Announcement

[Wimoji 1.0 is coming soon](https://milanszulc.blogspot.com/2026/11/wimoji-100-is-coming-soon-on-november.html).
