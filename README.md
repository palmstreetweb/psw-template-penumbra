# Penumbra Festival Landing Page Template

A stark, brutalist, monochrome landing page template designed for Palm Street Web's design gallery. Built using **Next.js 16.2**, **Tailwind CSS v4**, **TypeScript**, and **next/font**.

## Features
- **Cinematic Monochrome Aesthetics**: Stark contrast layout using only pure black and white styling, combined with a site-wide grayscale filter for images.
- **Single Source of Truth**: All copy, brand items, pricing tiers, and metadata are maintained in `lib/content.ts` for quick editing and rebranding.
- **Accessible Navigation**: Desktop and mobile menus built with 44px+ tap targets, scroll locking, Escape-key dismissal, and active focus trapping.
- **Integrated SEO Playbook**: OpenGraph dynamic generator, Sitemap, Robots, Apple touch icons, and structured JSON-LD schemas.

## Tech Stack
- **Framework**: Next.js 16.2 (App Router, Turbopack)
- **Styling**: Tailwind CSS v4
- **Typography**: Anton (Display) & Space Mono (Body/Labels)

## Setup and Commands

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variable**:
   Copy `.env.example` to `.env.local` and add your Pexels API key:
   ```bash
   cp .env.example .env.local
   # Edit .env.local to set your PEXELS_API_KEY
   ```

3. **Fetch cinematic images**:
   ```bash
   node scripts/fetch-images.mjs "dramatic snow mountain peak" 1 landscape public/images/hero
   node scripts/fetch-images.mjs "desert rock formation" 1 portrait public/images/loc-rock
   node scripts/fetch-images.mjs "minimal desert horizon" 1 landscape public/images/loc-horizon
   node scripts/fetch-images.mjs "nebula deep space stars" 1 portrait public/images/loc-space
   ```

4. **Run development server**:
   ```bash
   npm run dev
   ```

5. **Build for production**:
   ```bash
   npm run build
   ```

## Rebranding
To customize the template for a different event, see [MIGRATION_NOTES.md](file:///Users/caleb/AI/templates/penumbra/MIGRATION_NOTES.md).
To see design architecture, see [DECISIONS.md](file:///Users/caleb/AI/templates/penumbra/DECISIONS.md).
