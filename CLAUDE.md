# CLAUDE.md - Penumbra Development Guide

## Commands
- Build: `npm run build`
- Dev: `npm run dev`
- Lint: `npm run lint`

## Style Guide
- **Monochrome**: Strictly black (`#000000`) and white (`#FFFFFF`) / ink (`#0A0A0A`).
- **Typography**: Display = `font-display` (Anton), body/monospace = `font-mono` (Space Mono).
- **Images**: Apply grayscale filter site-wide: `filter: grayscale(100%) contrast(1.05)`.
- **Cart state**: Demo cart count using client React `useState` initialized in root page context.
