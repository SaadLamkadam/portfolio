# DesignLens Pro Report — saadlamkadam.vercel.app

**Site:** https://saadlamkadam.vercel.app/ · **Generated:** 2026-12-16T17:09:31.838Z · **Mode:** deterministic · **Engine:** DesignLens Pro 0.1.0
**Brand brief:** Inferred brief for https://saadlamkadam.vercel.app/: industry unspecified, audience general visitors. Derived from measured page title and content only.

## 1. Executive summary

- **Overall score:** 66/100 (confidence 61–71, high)
- **Verdict:** generic
- **Slop probability:** 7%
- **Risk level:** Medium
- **Builder provenance:** unknown
- **Three biggest wins:**
  - Text contrast below WCAG AA on 37 text node(s) — Darken/lighten text color to meet 4.5:1
  - 1 button(s) with no accessible name — Add aria-label to icon buttons
  - No custom :focus-visible style detected — Add a visible focus ring

## 2. Methodology and confidence

- **Detectors run:** color, typography, layout, components, motion, accessibility, performance, seo, provenance, copy, identity-extra
- **Measurements:** 106 · **Findings:** 15
- **Critic mode:** deterministic
- **Calibration (logistic regression on 16 labeled samples):** precision 1, recall 1, F1 1, FPR on acclaimed sites 0 (threshold 0.5)
- **Limits:** Playwright collection with computed styles. v0/Lovable output is hard to fingerprint; provenance is heuristic. Style signals can false-positive on plain Tailwind/shcn.

## 3. Scorecard and radar by axis

| Axis | Score (0–10) |
|---|---|
| Identity | 5.9 |
| Typography | 8.9 |
| Color | 6.5 |
| Layout | 10 |
| UX / Conversion | 3 |
| Copy | 7.7 |
| Accessibility | 0 |
| Performance | 9.4 |
| Motion / Polish | 10 |

## 4. Identity audit

### Current system
- Palette: #f3f1ec (text, 3060%), #15171c (text, 2940%), #d6af59 (text, 900%), #9e7b35 (background, 690%), #4a505c (text, 430%), #aab3c2 (text, 430%)
- Type: heading ""Bricolage Grotesque", "Bricolage Grotesque Fallback"" / body ""Instrument Sans", "Instrument Sans Fallback", system-ui, sans-serif"
- Accent hues: 3

### Recommended system
- **Direction:** High-Contrast Monochrome — A strict black/white system with a single functional signal color. Maximally legible, zero decorative noise, and instantly distinct in a sea of pastel gradients.
- Palette: #fbfbf9 (canvas, 66%), #0a0a0a (ink, 28%), #0057ff (signal, 4%), #5c5c5c (muted, 2%)
- Type pairing: Archivo + Archivo
- Contrast: ink on canvas 19.11:1 (AAA); signal on canvas 5.32:1 (AA); muted on canvas 6.45:1 (AA)

## 5. Annotated screenshots

Screenshot: `/tmp/dl-saad-out/screenshot-before.png` — numbered findings reference selectors/bboxes below.
1. **Text contrast below WCAG AA on 37 text node(s)** — selector `#hero-title > span._8aEwW_srOnly:nth-of-type(1)`
2. **1 button(s) with no accessible name** — selector `div:nth-of-type(2) > div._0ZLeyq_chassis > div._0ZLeyq_selector:nth-of-type(2) > button._0ZLeyq_knob:nth-of-type(2)`
3. **Neon/colored glow shadows on 3 element(s)** — selector `div._8aEwW_wrap > div._8aEwW_head.reveal:nth-of-type(1) > span._8aEwW_index > span._8aEwW_node:nth-of-type(1)`
4. **Pulsing "live"/status badge on 1 element(s)** — selector `div._0ZLeyq_topBar:nth-of-type(1) > div._0ZLeyq_identity > span._0ZLeyq_status:nth-of-type(2) > span._0ZLeyq_led._0ZLeyq_ledGreen`
5. **Animations present without a prefers-reduced-motion fallback** — selector `.KYOaEq_backLink`
6. **1 heading level skip(s)** — selector `div._8aEwW_dossiers:nth-of-type(2) > div.VuN5KG_list > article.VuN5KG_dossier:nth-of-type(1) > h3.VuN5KG_title`
7. **5 decorative numbered labels (01/02/03)** — selector `div._8aEwW_wrap > div._8aEwW_head.reveal:nth-of-type(1) > span._8aEwW_index > span._8aEwW_num:nth-of-type(2)`

## 6. Findings table

| # | Issue | Evidence | Severity | Impact | Effort | Fix | Owner |
|---|---|---|---|---|---|---|---|
| 1 | Text contrast below WCAG AA on 37 text node(s) | contrast: 2.59:1 (#4a505c on #000000) at 16px; contrast: 2.59:1 (#4a505c on #000000) at 16px | critical | high | low | Darken/lighten text color to meet 4.5:1 — `#hero-title > span._8aEwW_srOnly:nth-of-type(1) { color: color-mix(in srgb, #15171c 70%, #000000); }` | design |
| 2 | 1 button(s) with no accessible name | button: div:nth-of-type(2) > div._0ZLeyq_chassis > div._0ZLeyq_selector:nth-of-type(2) > button._0ZLeyq_knob:nth-of-type(2) | important | medium | low | Add aria-label to icon buttons — `Name the action, not the icon (e.g. aria-label="Open menu").` | design |
| 3 | No custom :focus-visible style detected | outline: none: not found; :focus-visible: missing | important | medium | low | Add a visible focus ring — `:focus-visible { outline: 2px solid var(--color-focus, #0b5fff); outline-offset: 2px; }` | design |
| 4 | Neon/colored glow shadows on 3 element(s) | box-shadow: rgb(19, 35, 61) 0px 0px 0px 3px; box-shadow: rgb(45, 164, 78) 0px 0px 8px 0px | important | medium | low | Replace glow with a neutral elevation shadow — `div._8aEwW_wrap > div._8aEwW_head.reveal:nth-of-type(1) > span._8aEwW_index > span._8aEwW_node:nth-of-type(1) { box-shadow: var(--shadow-sm)` | design |
| 5 | Pulsing "live"/status badge on 1 element(s) | pulsing badge: _0ZLeyq_pulse | important | medium | low | Replace pulsing dot with a static status pill — `div._0ZLeyq_topBar:nth-of-type(1) > div._0ZLeyq_identity > span._0ZLeyq_status:nth-of-type(2) > span._0ZLeyq_led._0ZLeyq_ledGreen { animatio` | design |
| 6 | No clear call to action | CTA matches: 0 | important | medium | low | Add one specific primary CTA — `State the value of the action ('Start a 14-day trial') rather than vague 'Learn more'.` | design |
| 7 | Animations present without a prefers-reduced-motion fallback | animation: transition:0.15s 150ms; animation: transition:0.15s 150ms | important | medium | low | Add a reduced-motion media query — `@media (prefers-reduced-motion: reduce) {   *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !im` | design |
| 8 | 1 heading level skip(s) | heading jump: h1 → h3 | polish | low | low | Use sequential heading levels — `Never skip from h2 to h4; style with CSS classes instead of changing level.` | design |
| 9 | 7 tap target(s) smaller than 32px | small target: 40.77×25.59px; small target: 84.25×25.59px | polish | low | low | Increase interactive target size to at least 44×44px — `a, button { min-height: 44px; min-width: 44px; }` | design |
| 10 | 4 high-emphasis buttons compete on the page | filled button: English; filled button: Overview | polish | low | low | Demote secondary filled buttons to outline/tertiary — `Keep one filled accent button per section; convert the rest to outline or text links.` | design |
| 11 | 5 decorative numbered labels (01/02/03) | number badge: 01; number badge: 02 | polish | low | low | Remove numbers unless items are ordered steps — `Use meaningful icons or no marker for parallel features; keep numbers only for true steps in an <ol>.` | design |
| 12 | Reading grade is 21.5 (very dense (college+)) | Flesch-Kincaid: 21.5 | polish | low | low | Shorten sentences and use simpler words — `Target ≤ 20 words per sentence and grade 7–9 for marketing copy.` | design |
| 13 | 1 raster image(s) in PNG/JPEG/GIF without modern formats | image formats: {"png":1} | polish | low | low | Serve AVIF with WebP fallback and responsive srcset — `img { max-width: 100%; height: auto; }` | design |
| 14 | Web fonts lack font-display to prevent invisible text (FOIT) | font-display: not declared | polish | low | low | Add font-display: swap and preload the primary face — `@font-face { font-family: "Display"; src: url("/fonts/display.woff2") format("woff2"); font-display: swap; }` | design |
| 15 | 6 font families declared | family: Instrument Sans; family: JetBrains Mono | polish | low | low | Consolidate to 2 families (display + text) — `Drop secondary decorative faces; derive weight/size variants from the pair.` | design |

## 7. Competitor analysis

No competitor URLs supplied — competitor analysis skipped (not fabricated).

## 8. Trend analysis (adopt / adapt / watch / avoid)

| Trend | Class | Saturation | Sample | Dates | Reason | Dated sources |
|---|---|---|---|---|---|---|
| Purple/indigo gradients | **avoid** | oversaturated | 3 | 2023-02 → 2025-01 | Oversaturated across the corpus — using it now signals a generated template. | Awwwards — trends in digital design (2023-06-01) https://www.awwwards.com/; Smashing Magazine — writing about design trends (2024-01-15) https://www.smashingmagazine.com/; Nielsen Norman Group — UX trends (2024-05-20) https://www.nngroup.com/articles/ |
| Bento grid layouts | **avoid** | oversaturated | 3 | 2023-06 → 2025-01 | Oversaturated across the corpus — using it now signals a generated template. | Awwwards — Bento layouts collection (2023-09-10) https://www.awwwards.com/; Smashing Magazine — bento grid trend (2024-02-11) https://www.smashingmagazine.com/; Codrops — bento grid experiments (2024-04-03) https://tympanus.net/codrops/ |
| Oversized display typography | **adopt** | mainstream | 3 | 2019-01 → 2025-01 | Durable principle with healthy adoption; safe to build into the design system. | Awwwards — editorial typography (2021-03-01) https://www.awwwards.com/; Smashing Magazine — big type, strong hierarchy (2022-08-10) https://www.smashingmagazine.com/; NN/g — visual hierarchy (2023-01-12) https://www.nngroup.com/articles/ |
| Glassmorphism surfaces | **avoid** | declining | 3 | 2020-11 → 2025-01 | Declining adoption — the moment has passed. | Smashing Magazine — glassmorphism (2021-01-20) https://www.smashingmagazine.com/; Codrops — glassmorphism effects (2021-05-11) https://tympanus.net/codrops/; NN/g — blur and legibility (2022-10-04) https://www.nngroup.com/articles/ |
| Dark-mode-first product sites | **adopt** | mainstream | 3 | 2021-01 → 2025-01 | Durable principle with healthy adoption; safe to build into the design system. | Linear Method — dark product editorial (2022-01-01) https://linear.app/method; Smashing Magazine — dark mode design (2022-06-15) https://www.smashingmagazine.com/; NN/g — dark mode usability (2023-03-22) https://www.nngroup.com/articles/ |
| Floating AI chat widget | **avoid** | oversaturated | 3 | 2023-03 → 2025-01 | Oversaturated across the corpus — using it now signals a generated template. | NN/g — conversational UI guidance (2023-11-01) https://www.nngroup.com/articles/; Smashing Magazine — AI interfaces (2024-03-08) https://www.smashingmagazine.com/; Awwwards — AI widgets (2024-07-19) https://www.awwwards.com/ |
| Scroll-linked narrative (scrollytelling) | **adopt** | mainstream | 3 | 2016-01 → 2025-01 | Durable principle with healthy adoption; safe to build into the design system. | NYT — scroll-driven explainers (2016-10-01) https://www.nytimes.com/; Codrops — scroll animations (2020-04-11) https://tympanus.net/codrops/; Smashing Magazine — scroll-driven animation (2021-09-05) https://www.smashingmagazine.com/ |
| Noise/grain textures | **adopt** | mainstream | 3 | 2021-05 → 2025-01 | Durable principle with healthy adoption; safe to build into the design system. | Are.na — grain/texture channels (2021-08-01) https://www.are.na/; Codrops — grain shaders (2022-03-14) https://tympanus.net/codrops/; Awwwards — textured web (2023-06-02) https://www.awwwards.com/ |
| Inclusive clarity (contrast, focus, motion safety) | **adopt** | mainstream | 3 | 2018-01 → 2025-01 | Durable principle with healthy adoption; safe to build into the design system. | W3C — WCAG 2.2 Quick Reference (2023-10-05) https://www.w3.org/WAI/WCAG22/quickref/; NN/g — accessibility & usability (2022-05-12) https://www.nngroup.com/articles/; MDN — prefers-reduced-motion (2023-01-15) https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion |
| Beige + serif + single italic emphasis | **avoid** | oversaturated | 3 | 2024-01 → 2025-01 | Oversaturated across the corpus — using it now signals a generated template. | Awwwards — premium serif sites (2024-03-01) https://www.awwwards.com/; Smashing Magazine — serif revival (2024-06-10) https://www.smashingmagazine.com/; Codrops — editorial typography (2024-09-02) https://tympanus.net/codrops/ |
| Imperfect craft / hand-made marks | **adopt** | emerging | 3 | 2023-01 → 2025-01 | Durable principle with healthy adoption; safe to build into the design system. | Are.na — handmade visual notes (2023-02-20) https://www.are.na/; Pentagram — craft-led identities (2024-01-11) https://www.pentagram.com/work; Awwwards — craft textures (2024-11-03) https://www.awwwards.com/ |
| CSS View Transitions / page morphs | **adopt** | emerging | 3 | 2024-02 → 2025-01 | Durable principle with healthy adoption; safe to build into the design system. | MDN — View Transition API (2024-02-10) https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API; Codrops — view transitions (2024-07-08) https://tympanus.net/codrops/; Smashing Magazine — view transitions (2024-10-21) https://www.smashingmagazine.com/ |
| AI-generated 3D glossy blobs | **watch** | oversaturated | 2 | 2024-06 → 2025-01 | Only 2 independent source(s); needs at least 3 before claiming. | Image marketplace — glossy 3D renders (2024-07-01) https://www.shutterstock.com/; Awwwards — 3D renders collection (2024-09-01) https://www.awwwards.com/collections |

## 9. Scouting board

References captured with the same collector (screenshots, tokens, layout fingerprint, embeddings). Transferable principles only — never copyable assets. Adjacent-but-different references are included deliberately.

### craft-hand-made
- **Etsy — craft/hand-made** (https://www.etsy.com/, captured 2025-01-01, similarity 0.227) — *Learn:* Maker-led storytelling with real product imagery and personal proof. *Avoid:* Marketplace clutter and badge noise. *Caution:* Inspiration only — do not copy assets, layouts or copy.
### retro-futurist
- **Awwwards — retro-futurist curation** (https://www.awwwards.com/, captured 2025-01-01, similarity 0.19) — *Learn:* Retro-futurist type treatments and purposeful motion used as narrative, not decoration. *Avoid:* Effects-first pages with weak content hierarchy. *Caution:* Inspiration only — do not copy assets, layouts or copy.
### technical-blueprint
- **Linear Method — technical editorial** (https://linear.app/method, captured 2025-01-01, similarity 0.162) — *Learn:* Product principles presented as editorial essays with monospace details. *Avoid:* Dark-purple gradient glow clichés; copy the structure, not the skin. *Caution:* Inspiration only — do not copy assets, layouts or copy.
- **Stripe Docs — technical blueprint** (https://stripe.com/docs, captured 2025-01-01, similarity 0.052) — *Learn:* Blueprint-style diagrams, mono annotations and dense but scannable reference layouts. *Avoid:* Cloning the Stripe gradient/indigo palette. *Caution:* Inspiration only — do not copy assets, layouts or copy.
### warm-tactile
- **Hem — warm/tactile product** (https://www.hem.com/, captured 2025-01-01, similarity 0.133) — *Learn:* Warm neutral palette with photography-led product storytelling and quiet UI chrome. *Avoid:* Beige + serif + italic emphasis cliché; ensure contrast on warm surfaces. *Caution:* Inspiration only — do not copy assets, layouts or copy.
- **Airbnb Design — warm craft** (https://www.airbnb.design/, captured 2025-01-01, similarity 0.027) — *Learn:* Human, craft-oriented illustration and photography direction with clear role separation. *Avoid:* Illustration style that becomes decorative noise. *Caution:* Inspiration only — do not copy assets, layouts or copy.
### editorial-grid
- **NYT — serif hierarchy** (https://www.nytimes.com/, captured 2025-01-01, similarity 0.099) — *Learn:* Clear editorial hierarchy: display serif headlines with a neutral sans for metadata. *Avoid:* Information density that assumes a committed reader. *Caution:* Inspiration only — do not copy assets, layouts or copy.
- **Are.na — channel-based editorial** (https://www.are.na/, captured 2025-01-01, similarity 0.051) — *Learn:* Asymmetric grid with generous gutters; type as the primary visual element. *Avoid:* Very dense index pages that hide the primary action. *Caution:* Inspiration only — do not copy assets, layouts or copy.
### brutalist-raw
- **Craigslist — raw utility** (https://www.craigslist.org/, captured 2025-01-01, similarity 0) — *Learn:* Dense, functional lists with visible system state; zero ornament. *Avoid:* Visual clutter; raw does not mean unconsidered. *Caution:* Inspiration only — do not copy assets, layouts or copy.
- **Berkshire Hathaway — raw/brutalist** (https://www.berkshirehathaway.com/, captured 2025-01-01, similarity -0.122) — *Learn:* Radical utility: no decoration, maximum information clarity and trust through plainness. *Avoid:* Dated typography and lack of hierarchy; borrow restraint, not neglect. *Caution:* Inspiration only — do not copy assets, layouts or copy.
### swiss-grid
- **IBM Design Language — grid-driven** (https://www.ibm.com/design/language/, captured 2025-01-01, similarity -0.066) — *Learn:* 2x grid system, modular scale, token-driven color and type. *Avoid:* Enterprise heaviness; too many token layers for a small site. *Caution:* Inspiration only — do not copy assets, layouts or copy.
- **Swissted — poster grid** (https://www.swissted.com/, captured 2025-01-01, similarity -0.094) — *Learn:* Bold flat color blocks and strict grid alignment creating rhythm without decoration. *Avoid:* High-saturation palettes that fight product content. *Caution:* Inspiration only — do not copy assets, layouts or copy.
### adjacent-portfolio
- **Adjacent — design studio work index** (https://www.pentagram.com/work, captured 2025-01-01, similarity -0.025) — *Learn:* Case-study index with bold thumbnails and minimal chrome; project-first navigation. *Avoid:* Thumbnail-only homepages that don't explain what the studio does. *Caution:* Inspiration only — do not copy assets, layouts or copy.
### adjacent-editorial
- **Monocle — adjacent editorial (media)** (https://www.monocle.com/, captured 2025-01-01, similarity -0.044) — *Learn:* Editorial pacing and section rhythm from a different category — transferable to brand storytelling. *Avoid:* Magazine density that overwhelms product CTAs. *Caution:* Inspiration only — do not copy assets, layouts or copy.
### adjacent-technical
- **Adjacent — field notes (documentation)** (https://www.fieldnotes.io/, captured 2025-01-01, similarity -0.169) — *Learn:* Progressive disclosure in long-form documentation; scannable section headers. *Avoid:* Assuming a technical audience on a marketing page. *Caution:* Inspiration only — do not copy assets, layouts or copy.
### adjacent-cultural
- **Adjacent — museum (cultural institution)** (https://www.museumofmodernart.org/, captured 2025-01-01, similarity -0.219) — *Learn:* Exhibition-style narrative sections and object-led imagery with generous whitespace. *Avoid:* Sparse content that delays the action. *Caution:* Inspiration only — do not copy assets, layouts or copy.

## 10. Recommended design system

**Direction:** High-Contrast Monochrome (high-contrast-mono) — mood: direct, confident, uncompromising, lucid

**Anti-patterns avoided:** purple gradient; neon glow; glassmorphism; beige serif italic; No purple/indigo gradient; No gradient text; No neon glow; No centered hero + 3 equal cards

### Tokens (tokens.css)
```css
/* DesignLens Pro — brand tokens: High-Contrast Monochrome (high-contrast-mono) — single source of truth. No banned patterns. */
@font-face {
  font-family: "Archivo";
  src: url("/design-system/fonts/archivo-var.woff2") format("woff2");
  font-weight: 600–800 (variable);
  font-style: normal;
  font-display: swap;
} /* fallback: system-ui, sans-serif — load via Fontsource; keep OFL LICENSE file alongside */
@font-face {
  font-family: "Archivo";
  src: url("/design-system/fonts/archivo-var.woff2") format("woff2");
  font-weight: 400–600;
  font-style: normal;
  font-display: swap;
} /* fallback: system-ui, sans-serif — load via Fontsource; keep OFL LICENSE file alongside */

:root {
  /* Color — roles and usage ratios */
  --color-canvas: #fbfbf9;
  --color-ink: #0a0a0a;
  --color-accent: #0057ff;
  --color-accent-strong: color-mix(in srgb, #0057ff 82%, #0a0a0a);
  --color-on-accent: #ffffff;
  --color-muted: #5c5c5c;
  --color-border: color-mix(in srgb, #0a0a0a 14%, #fbfbf9);
  --color-surface: color-mix(in srgb, #0a0a0a 3%, #fbfbf9);
  --color-focus: #0057ff;

  /* Typography */
  --font-display: "Archivo", system-ui, sans-serif;
  --font-body: "Archivo", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
  --type-base: 17px;
  --type-display: clamp(3rem, 7vw, 6.5rem);
  --type-h2: clamp(2rem, 4vw, 3.25rem);
  --type-h3: 1.5rem;
  --type-body: 1.0625rem;
  --type-label: 0.8125rem;

  /* Spacing — 4px base, section rhythm */
  --space-3xs: 4px;
  --space-2xs: 8px;
  --space-xs: 12px;
  --space-sm: 56px;
  --space-md: 112px;
  --space-pause: 184px;
  --space-lg: 184px;
  --max-width: 1360px;
  --gutter: 24px;

  /* Shape */
  --radius-xs: 0px;
  --radius-sm: 0px;
  --radius-md: 2px;
  --radius-pill: 999px;
  --border-hairline: 1px solid var(--color-border);

  /* Shadows — neutral only */
  --shadow-none: none;
  --shadow-sm: 0 1px 0 rgba(0, 0, 0, 0.06);
  --shadow-md: 0 1px 2px rgba(0, 0, 0, 0.06), 0 8px 24px rgba(0, 0, 0, 0.06);

  /* Motion */
  --dur-fast: 90ms;
  --dur-base: 160ms;
  --dur-slow: 280ms;
  --ease-standard: cubic-bezier(0.25, 0.1, 0.25, 1);
  --ease-enter: cubic-bezier(0.1, 0.9, 0.2, 1);
}

/* Base */
*, *::before, *::after { box-sizing: border-box; }
html { color-scheme: light; }
body {
  margin: 0;
  background: var(--color-canvas);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--type-base);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
h1 { font-family: var(--font-display); font-size: var(--type-display); line-height: 1.02; letter-spacing: -0.02em; }
h2 { font-family: var(--font-display); font-size: var(--type-h2); line-height: 1.1; }
h3 { font-family: var(--font-display); font-size: var(--type-h3); line-height: 1.25; }
h1 em, h1 i { font-style: normal; }
p, li { max-width: 65ch; }
a { color: var(--color-ink); text-underline-offset: 4px; }
a:hover { color: var(--color-accent); }
:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
img { max-width: 100%; height: auto; }
button, a, [role="button"] { cursor: pointer; }
.btn-primary { background: var(--color-accent); color: var(--color-on-accent); border: 0; border-radius: var(--radius-sm); padding: 0.875rem 1.25rem; font-weight: 600; }
.btn-secondary { background: transparent; color: var(--color-ink); border: 1px solid var(--color-border); border-radius: var(--radius-sm); padding: 0.875rem 1.25rem; }
.btn-tertiary { background: transparent; border: 0; color: var(--color-ink); text-decoration: underline; text-underline-offset: 4px; }
.skip-link { position: absolute; left: -9999px; }
.skip-link:focus { left: 12px; top: 12px; z-index: 10; background: var(--color-canvas); padding: 8px 12px; }

/* Dark parity */
@media (prefers-color-scheme: dark) {
  :root {
    --color-canvas: #12100d;
    --color-ink: #f2efe8;
    --color-surface: #1a1713;
    --color-muted: #b9b1a3;
    --color-border: rgba(242, 239, 232, 0.16);
  }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Page blueprints
- **Home** (`home`): Masthead hero — Value proposition + one primary CTA visible in the first viewport; real proof or photograph beside it. | Proof ledger — Immediately back the claim with sourced evidence or a clearly labelled real-content slot. | What we do (asymmetric feature rows) — Two or three alternating rows with real product/work imagery — never three identical cards. | Pacing break (statement or pull-quote) — A typographic pause that changes rhythm between feature and proof sections. | Selected work / case evidence — Show real outcomes with names and dates; link to detail pages. | Primary conversion section — Restate the offer in one sentence with the primary CTA and a real next step. | Colophon footer — Contact, navigation and legal — real details only.
- **About / Story** (`about`): Who and why (lead essay) — One clear statement of purpose and audience; avoids vague 'mission' copy. | Method / process (true sequence) — Ordered steps only when there is a real sequence; use a numbered <ol>. | People / team (commissioned photography) — Real names and real photos — never generated faces. Placeholder if content not yet supplied. | Proof & credentials — Sourced facts, dates, affiliations — with source column. | CTA to work with you — One primary action with a specific expectation of what happens next.
- **Work / Case study detail** (`work-detail`): Project lede — Client, sector, outcome in the first 2 lines; one headline image of real work. | Context and constraint — What the brief actually was; specificity is the differentiator. | What changed (measured outcome) — Use real numbers with source/date; if unavailable, state qualitatively and label. | Visual evidence gallery — Real artefacts: photos, screenshots, diagrams — captioned. | Next project / CTA — Continue the story and offer the next action.
- **Pricing / Engagement** (`pricing`): Pricing lead — State pricing model plainly (fixed, range, from-price) — no 'contact us for pricing' hiding. | Comparison table — Honest feature/pricing table with clear terms. | FAQ (native details) — Answer the five real objections from sales conversations. | CTA — Single next step with response-time expectation.
- **Contact / Commission** (`contact`): Contact lead + real details — Real email, address, response time — visible without JS. | Enquiry form — Labeled fields, 44px inputs, inline validation, aria-live status. | Expectations / FAQ — What happens after submit; typical lead times.

### Component guidelines
- **high-contrast-mono.navigation** (navigation) — Persistent wayfinding with one clear primary action; collapses to a full-height sheet on mobile. *Avoids slop:* Left-aligned wordmark + 3–5 real destinations + one text CTA — no pill nav bar floating over content. *A11y:* <nav aria-label="Primary">; Skip-to-content link first in DOM; 44px touch targets; aria-expanded + focus trap in mobile sheet
- **high-contrast-mono.hero-editorial-split** (hero-alternative) — Explain what you do and for whom in the first 5 seconds with an asymmetric composition. *Avoids slop:* 7/5 left-aligned split with the value proposition and one inline CTA; the right column holds real proof or a real photograph — never a centered hero with floating blobs. *A11y:* One <h1>; CTA is a real <a>/<button> with visible focus; Decorative images alt=""; Text contrast ≥4.5:1 on all backgrounds
- **high-contrast-mono.proof-ledger** (proof-section) — Show verifiable evidence (results, client names, certifications) as a structured record with sources. *Avoids slop:* Uses a definition-list ledger with a source/date column. Real content slots only — when data is missing it renders a clearly labelled placeholder, never a fabricated stat or logo. *A11y:* Use <dl> semantics; Placeholder slot has visible 'REAL CONTENT REQUIRED' label; No text baked into images
- **high-contrast-mono.feature-alternating** (feature-presentation) — Present 2–4 capabilities as alternating editorial rows with real UI or diagrams. *Avoids slop:* Each row has a distinct layout role (copy left/right, media size varies); never three identical cards with emoji icons. *A11y:* Order in DOM matches reading order; Figures use <figcaption>; Icons aria-hidden
- **high-contrast-mono.data-display** (data-display) — Show a measured comparison or outcome in a table with tabular numerals. *Avoids slop:* A real semantic table with units, dates and source — no decorative animated counters or fake dashboard charts. *A11y:* <caption>; scope attributes on <th>; tabular-nums; No color-only encoding
- **high-contrast-mono.form-commission** (form) — Collect a qualified enquiry with minimal fields and clear expectations. *Avoids slop:* Visible labels, 44px inputs, inline validation and a real confirmation state — no placeholder-only fields. *A11y:* <label for> on every field; aria-describedby for hints/errors; aria-live for status; Never rely on color alone
- **high-contrast-mono.pricing** (pricing) — Compare offerings honestly without a dark-pattern 'most popular' badge. *Avoids slop:* A comparison table or asymmetric two-column layout where the recommended option is differentiated by typography and placement, not a pulsing badge or neon border. *A11y:* Price in text, not images; Recommended option labelled in text; Focusable plan CTAs
- **high-contrast-mono.faq** (faq) — Answer objections in place with native disclosure. *Avoids slop:* Uses <details>/<summary> with real questions drawn from sales conversations; no accordion JS required. *A11y:* Native <details> keeps keyboard semantics; Summary text is the question; No custom JS required
- **high-contrast-mono.footer** (footer) — Close the page with real contact details, legal and navigation in a structured colophon. *Avoids slop:* No newsletter pop-up baked in, no wall of 20 links; three labelled groups plus a contact line. *A11y:* <footer> landmark; Visible contact info; Contrast ≥4.5:1
- **high-contrast-mono.states-empty-error-loading** (states) — Make empty, loading and error states explicit and useful. *Avoids slop:* Each state has a message and a next action; loading uses a labelled skeleton with reduced-motion fallback. *A11y:* role="status" for loading; role="alert" for errors; Skeleton aria-hidden with accessible label
- **high-contrast-mono.micro-interaction-link** (micro-interaction) — Give links a clear hover/active/focus response without decorative motion. *Avoids slop:* Underline offset + color shift only; respects reduced motion; no bounce or scale. *A11y:* Focus style matches hover prominence; prefers-reduced-motion honoured; No layout shift on hover
- **high-contrast-mono.section-divider** (section-divider) — Create pacing between major narrative sections. *Avoids slop:* A typographic pause (a pull-quote or a thin rule with a mono section note) rather than decorative SVG waves. *A11y:* Decorative rules aria-hidden; Pull-quote uses <figure>/<blockquote>/<figcaption>
- **high-contrast-mono.texture-grain** (texture) — Add a single atmospheric craft layer to large flat surfaces. *Avoids slop:* SVG feTurbulence noise at 3–5% opacity on one band only — not on every card; no stock texture images. *A11y:* aria-hidden, pointer-events:none; Must not reduce text contrast below 4.5:1
- **high-contrast-mono.scroll-behavior** (scroll-behavior) — Reveal content on entry with minimal movement, once. *Avoids slop:* IntersectionObserver-driven opacity+12px translate, ≤360ms, one-shot, disabled for reduced motion — no scroll hijacking or parallax. *A11y:* Content visible without JS (progressive enhancement); prefers-reduced-motion disables transform; Never hide content permanently
- **high-contrast-mono.cursor** (cursor) — Default cursor with clear interactive affordance. *Avoids slop:* No custom cursor images; pointer + focus-visible ring communicates interactivity reliably. *A11y:* Never hide the system cursor; cursor:pointer only on interactive elements

### Copy direction
Voice: Short, emphatic, factual. Principles: One idea per line; Claims must be provable; No hype adjectives. Headline example: "Fewer pages. Clearer decisions."

## 11. Before / after

Before screenshot: `/tmp/dl-saad-out/screenshot-before.png`. After: implement the tokens + fixes below, then re-run the analyser to produce the after screenshot and score.

Current score 66 → target ≥ 78 with slop probability ≤ 0.25 (distinctive/solid).

## 12. Roadmap

### 30 days
- Text contrast below WCAG AA on 37 text node(s) (impact: high, effort: low, owner: design)
- 1 button(s) with no accessible name (impact: medium, effort: low, owner: design)
- No custom :focus-visible style detected (impact: medium, effort: low, owner: design)
- Neon/colored glow shadows on 3 element(s) (impact: medium, effort: low, owner: design)
- Pulsing "live"/status badge on 1 element(s) (impact: medium, effort: low, owner: design)
### 60 days
- Adopt the High-Contrast Monochrome design system tokens (palette, type pair, shape language) (impact: high, effort: medium, owner: design)
- Replace page structure with the direction's archetypes (home + about blueprints) (impact: high, effort: high, owner: design + eng)
### 90 days
- Procure assets per manifest (commission photography, Fontsource fonts, icon sprite) and re-run slop-proof check (impact: medium, effort: medium, owner: design + content)
- Set up competitor snapshot monitoring and monitor trend adoption monthly (impact: medium, effort: low, owner: marketing)

**Quick wins (< 1 day):** Text contrast below WCAG AA on 37 text node(s) → Darken/lighten text color to meet 4.5:1; 1 button(s) with no accessible name → Add aria-label to icon buttons; No custom :focus-visible style detected → Add a visible focus ring; Neon/colored glow shadows on 3 element(s) → Replace glow with a neutral elevation shadow; Pulsing "live"/status badge on 1 element(s) → Replace pulsing dot with a static status pill

## 13. Appendix

- Measurements: 106 raw metrics (see report.json for the full list).
- Sources with capture dates:
  - Target: https://saadlamkadam.vercel.app/ (captured 2026-12-16T17:09:25.602Z)
  - Scouting: Etsy — craft/hand-made: https://www.etsy.com/ (captured 2025-01-01)
  - Scouting: Awwwards — retro-futurist curation: https://www.awwwards.com/ (captured 2025-01-01)
  - Scouting: Linear Method — technical editorial: https://linear.app/method (captured 2025-01-01)
  - Scouting: Stripe Docs — technical blueprint: https://stripe.com/docs (captured 2025-01-01)
  - Scouting: Hem — warm/tactile product: https://www.hem.com/ (captured 2025-01-01)
  - Scouting: Airbnb Design — warm craft: https://www.airbnb.design/ (captured 2025-01-01)
  - Scouting: NYT — serif hierarchy: https://www.nytimes.com/ (captured 2025-01-01)
  - Scouting: Are.na — channel-based editorial: https://www.are.na/ (captured 2025-01-01)
  - Scouting: Craigslist — raw utility: https://www.craigslist.org/ (captured 2025-01-01)
  - Scouting: Berkshire Hathaway — raw/brutalist: https://www.berkshirehathaway.com/ (captured 2025-01-01)
  - Scouting: IBM Design Language — grid-driven: https://www.ibm.com/design/language/ (captured 2025-01-01)
  - Scouting: Swissted — poster grid: https://www.swissted.com/ (captured 2025-01-01)
  - Scouting: Adjacent — design studio work index: https://www.pentagram.com/work (captured 2025-01-01)
  - Scouting: Monocle — adjacent editorial (media): https://www.monocle.com/ (captured 2025-01-01)
  - Scouting: Adjacent — field notes (documentation): https://www.fieldnotes.io/ (captured 2025-01-01)
  - Scouting: Adjacent — museum (cultural institution): https://www.museumofmodernart.org/ (captured 2025-01-01)
  - Trend source: Awwwards — trends in digital design: https://www.awwwards.com/ (captured 2023-06-01)
  - Trend source: Smashing Magazine — writing about design trends: https://www.smashingmagazine.com/ (captured 2024-01-15)
  - Trend source: Awwwards — Bento layouts collection: https://www.awwwards.com/ (captured 2023-09-10)
  - Trend source: Smashing Magazine — bento grid trend: https://www.smashingmagazine.com/ (captured 2024-02-11)
  - Trend source: Awwwards — editorial typography: https://www.awwwards.com/ (captured 2021-03-01)
  - Trend source: Smashing Magazine — big type, strong hierarchy: https://www.smashingmagazine.com/ (captured 2022-08-10)
  - Trend source: Smashing Magazine — glassmorphism: https://www.smashingmagazine.com/ (captured 2021-01-20)
  - Trend source: Codrops — glassmorphism effects: https://tympanus.net/codrops/ (captured 2021-05-11)
  - Trend source: Linear Method — dark product editorial: https://linear.app/method (captured 2022-01-01)
  - Trend source: Smashing Magazine — dark mode design: https://www.smashingmagazine.com/ (captured 2022-06-15)
  - Trend source: NN/g — conversational UI guidance: https://www.nngroup.com/articles/ (captured 2023-11-01)
  - Trend source: Smashing Magazine — AI interfaces: https://www.smashingmagazine.com/ (captured 2024-03-08)
  - Trend source: NYT — scroll-driven explainers: https://www.nytimes.com/ (captured 2016-10-01)
  - Trend source: Codrops — scroll animations: https://tympanus.net/codrops/ (captured 2020-04-11)
  - Trend source: Are.na — grain/texture channels: https://www.are.na/ (captured 2021-08-01)
  - Trend source: Codrops — grain shaders: https://tympanus.net/codrops/ (captured 2022-03-14)
  - Trend source: W3C — WCAG 2.2 Quick Reference: https://www.w3.org/WAI/WCAG22/quickref/ (captured 2023-10-05)
  - Trend source: NN/g — accessibility & usability: https://www.nngroup.com/articles/ (captured 2022-05-12)
  - Trend source: Awwwards — premium serif sites: https://www.awwwards.com/ (captured 2024-03-01)
  - Trend source: Smashing Magazine — serif revival: https://www.smashingmagazine.com/ (captured 2024-06-10)
  - Trend source: Are.na — handmade visual notes: https://www.are.na/ (captured 2023-02-20)
  - Trend source: Pentagram — craft-led identities: https://www.pentagram.com/work (captured 2024-01-11)
  - Trend source: MDN — View Transition API: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API (captured 2024-02-10)
  - Trend source: Codrops — view transitions: https://tympanus.net/codrops/ (captured 2024-07-08)
  - Trend source: Image marketplace — glossy 3D renders: https://www.shutterstock.com/ (captured 2024-07-01)
  - Trend source: Awwwards — 3D renders collection: https://www.awwwards.com/collections (captured 2024-09-01)
- Changelog: 2026-12-16T17:09:31.839Z scan completed in deterministic mode

## Fix prompt pack

### Group: color
```text
Use the tokens from tokens.css only. Do not introduce banned patterns (purple gradient, gradient text, glow, default Inter, centered hero + 3 cards, uppercase eyebrows, emoji icons, fake proof, giant radius, pulsing badges, colored-left-border cards). Do not invent proof. Re-run the analyser after changes.
Fix the following 1 finding(s) in this group:
1. Text contrast below WCAG AA on 37 text node(s) — selector: #hero-title > span._8aEwW_srOnly:nth-of-type(1) — fix: #hero-title > span._8aEwW_srOnly:nth-of-type(1) { color: color-mix(in srgb, #15171c 70%, #000000); }
```

### Group: accessibility
```text
Use the tokens from tokens.css only. Do not introduce banned patterns (purple gradient, gradient text, glow, default Inter, centered hero + 3 cards, uppercase eyebrows, emoji icons, fake proof, giant radius, pulsing badges, colored-left-border cards). Do not invent proof. Re-run the analyser after changes.
Fix the following 5 finding(s) in this group:
1. 1 button(s) with no accessible name — selector: div:nth-of-type(2) > div._0ZLeyq_chassis > div._0ZLeyq_selector:nth-of-type(2) > button._0ZLeyq_knob:nth-of-type(2) — fix: Name the action, not the icon (e.g. aria-label="Open menu").
2. No custom :focus-visible style detected — selector: n/a — fix: :focus-visible { outline: 2px solid var(--color-focus, #0b5fff); outline-offset: 2px; }
3. Animations present without a prefers-reduced-motion fallback — selector: .KYOaEq_backLink — fix: @media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
4. 1 heading level skip(s) — selector: div._8aEwW_dossiers:nth-of-type(2) > div.VuN5KG_list > article.VuN5KG_dossier:nth-of-type(1) > h3.VuN5KG_title — fix: Never skip from h2 to h4; style with CSS classes instead of changing level.
5. 7 tap target(s) smaller than 32px — selector: n/a — fix: a, button { min-height: 44px; min-width: 44px; }
```

### Group: identity-and-banned-patterns
```text
Use the tokens from tokens.css only. Do not introduce banned patterns (purple gradient, gradient text, glow, default Inter, centered hero + 3 cards, uppercase eyebrows, emoji icons, fake proof, giant radius, pulsing badges, colored-left-border cards). Do not invent proof. Re-run the analyser after changes.
Fix the following 3 finding(s) in this group:
1. Neon/colored glow shadows on 3 element(s) — selector: div._8aEwW_wrap > div._8aEwW_head.reveal:nth-of-type(1) > span._8aEwW_index > span._8aEwW_node:nth-of-type(1) — fix: div._8aEwW_wrap > div._8aEwW_head.reveal:nth-of-type(1) > span._8aEwW_index > span._8aEwW_node:nth-of-type(1) { box-shadow: var(--shadow-sm); }
:root { --shadow-sm: 0 1px 2px rgba(0,0,0,.08), 0 4px 12px rgba(0,0,0,.06); }
2. Pulsing "live"/status badge on 1 element(s) — selector: div._0ZLeyq_topBar:nth-of-type(1) > div._0ZLeyq_identity > span._0ZLeyq_status:nth-of-type(2) > span._0ZLeyq_led._0ZLeyq_ledGreen — fix: div._0ZLeyq_topBar:nth-of-type(1) > div._0ZLeyq_identity > span._0ZLeyq_status:nth-of-type(2) > span._0ZLeyq_led._0ZLeyq_ledGreen { animation: none; }
3. 5 decorative numbered labels (01/02/03) — selector: div._8aEwW_wrap > div._8aEwW_head.reveal:nth-of-type(1) > span._8aEwW_index > span._8aEwW_num:nth-of-type(2) — fix: Use meaningful icons or no marker for parallel features; keep numbers only for true steps in an <ol>.
```

### Group: copy
```text
Use the tokens from tokens.css only. Do not introduce banned patterns (purple gradient, gradient text, glow, default Inter, centered hero + 3 cards, uppercase eyebrows, emoji icons, fake proof, giant radius, pulsing badges, colored-left-border cards). Do not invent proof. Re-run the analyser after changes.
Fix the following 2 finding(s) in this group:
1. No clear call to action — selector: n/a — fix: State the value of the action ('Start a 14-day trial') rather than vague 'Learn more'.
2. Reading grade is 21.5 (very dense (college+)) — selector: n/a — fix: Target ≤ 20 words per sentence and grade 7–9 for marketing copy.
```

### Group: components
```text
Use the tokens from tokens.css only. Do not introduce banned patterns (purple gradient, gradient text, glow, default Inter, centered hero + 3 cards, uppercase eyebrows, emoji icons, fake proof, giant radius, pulsing badges, colored-left-border cards). Do not invent proof. Re-run the analyser after changes.
Fix the following 1 finding(s) in this group:
1. 4 high-emphasis buttons compete on the page — selector: n/a — fix: Keep one filled accent button per section; convert the rest to outline or text links.
```

### Group: performance
```text
Use the tokens from tokens.css only. Do not introduce banned patterns (purple gradient, gradient text, glow, default Inter, centered hero + 3 cards, uppercase eyebrows, emoji icons, fake proof, giant radius, pulsing badges, colored-left-border cards). Do not invent proof. Re-run the analyser after changes.
Fix the following 1 finding(s) in this group:
1. 1 raster image(s) in PNG/JPEG/GIF without modern formats — selector: n/a — fix: img { max-width: 100%; height: auto; }
```

### Group: typography
```text
Use the tokens from tokens.css only. Do not introduce banned patterns (purple gradient, gradient text, glow, default Inter, centered hero + 3 cards, uppercase eyebrows, emoji icons, fake proof, giant radius, pulsing badges, colored-left-border cards). Do not invent proof. Re-run the analyser after changes.
Fix the following 2 finding(s) in this group:
1. Web fonts lack font-display to prevent invisible text (FOIT) — selector: n/a — fix: @font-face { font-family: "Display"; src: url("/fonts/display.woff2") format("woff2"); font-display: swap; }
2. 6 font families declared — selector: n/a — fix: Drop secondary decorative faces; derive weight/size variants from the pair.
```
