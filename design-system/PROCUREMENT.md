# Procurement plan

- 1. Download display/body WOFF2 from Fontsource (OFL) into /design-system/fonts and write @font-face with font-display: swap.
- 2. Generate SVG sprite from Lucide (MIT) subset into /assets/icons/sprite.svg; keep LICENSE-lucide.txt.
- 3. Generate favicon set (16/32 ICO, 180 apple-touch, 192/512 maskable, site.webmanifest) from monogram.
- 4. Render OG template (1200×630) with real headline text; export PNG.
- 5. Generate SVG diagrams/noise/plates from brand tokens; optimize with SVGO.
- 6. Convert commissioned photography to AVIF + WebP with responsive srcset (480/960/1440) and width/height attributes.
- 7. Write assets.json + THIRD_PARTY_LICENSES.md; reject any asset with unclear license.
