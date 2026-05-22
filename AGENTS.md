<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Penumbra Agent Guide

## Core Directives
1. **Monochrome Design**: Only use pure black (`#000000`) and white (`#FFFFFF`) with ink (`#0A0A0A`). No colors.
2. **Typography**: Always use Anton (`font-display`) for display uppercase text, and Space Mono (`font-mono`) for labels, coords, pricing, body text.
3. **Image Constraints**: Every photo must be wrapped/styled with a site-wide grayscale and contrast filter: `filter: grayscale(100%) contrast(1.05)`.
4. **Single Source of Truth**: All copywriting and variables are inside `lib/content.ts`.

## Build & Dev Commands
- Install packages: `npm install`
- Dev server: `npm run dev`
- Build package: `npm run build`
- Lints check: `npm run lint`
