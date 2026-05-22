# Rebranding & Migration Notes - PENUMBRA

To migrate or rebrand this landing page template for a new event or client, follow these steps:

## 1. Content Updates (`lib/content.ts`)
Modify the content variables in [content.ts](file:///Users/caleb/AI/templates/penumbra/lib/content.ts) to update text:
- **Brand name**: Replace `"PENUMBRA"` with the new name.
- **Location description**: Update the copy array under `location.body`.
- **Coordinates**: Update coordinates text.
- **Pass tiers**: Adjust prices, names, and perks.
- **Shop items**: Customize the pre-sale products.

## 2. Image Asset Replacements
The images are stored in the public directory:
- Hero: `public/images/hero/image.jpg`
- Location Rock: `public/images/loc-rock/image.jpg`
- Location Horizon: `public/images/loc-horizon/image.jpg`
- Location Space: `public/images/loc-space/image.jpg`

Replace these files with your new assets. The website will automatically apply the site-wide grayscale and contrast filter, keeping design cohesion.

## 3. SEO Sitemap & Metadata URL
Adjust canonical domains in:
- `lib/content.ts` (`metadataInfo.url`)
- `app/layout.tsx` (`metadataBase`)
- `app/sitemap.ts` (`sitemap`)
- `app/robots.ts` (`sitemap` URL)
