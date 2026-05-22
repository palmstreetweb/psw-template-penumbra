# Design & Engineering Decisions - PENUMBRA

## 1. Stark Brutalist Monochrome Design System
- **Colors**: Strictly pure black (`#000000`) and pure white (`#FFFFFF`) with font ink (`#0A0A0A`).
- **Typography**: Anton provides the massive poster-style condensed display weight, contrasted by Space Mono for coordinates, list items, pricing tiers, and labels.
- **Grayscale Filters**: Applied standard browser-level CSS filters (`grayscale(100%) contrast(1.05)`) on all `img` tags to unify various photo sources.

## 2. Next.js 16 + Tailwind CSS v4
- Selected Tailwind CSS v4 for its streamlined build and native support for CSS variables using the `@theme` directive.
- Leveraged App Router for layouts, SEO sitemap/robots generation, and dynamic image responses.

## 3. Mobile Navigation & Accessibility
- The navigation menu drawer overlay is fully opaque black to prevent content bleed.
- Scroll locking implemented via standard CSS `overflow: hidden` on the body element.
- Restricting focus using native DOM elements and a focus trap script to satisfy WCAG AA requirements.
- Escape key listener handles modal dismissal, and all interactive buttons have 44px+ tap targets.

## 4. SEO & Social Playbook
- Integrated Website, Organization, and Event JSON-LD schema objects directly in the HTML layout head.
- Built a dynamic `app/opengraph-image.tsx` using `ImageResponse` to read the hero photo from local storage and overlay logo/taglines. Copied standard output to `app/opengraph-image.jpg` as a fallback.
