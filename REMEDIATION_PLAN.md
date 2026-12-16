# S-Tier Remediation Plan — DesignLens Pro audit of `saadlamkadam.vercel.app`

**Source bundle:** `/private/tmp/dl-saad-out` (report generated 2026-12-16T17:09Z, engine DesignLens Pro 0.1.0, deterministic mode)
**Target codebase:** `Portfolio_SaadLamkadam` (Next.js 16.4.2, React 19.3, `main` @ `1ffdd33`)
**Baseline score:** 66/100 · verdict `generic` · slop probability 7% · risk Medium · 15 findings
**Goal:** ≥ 85/100, 0 critical findings, slop ≤ 0.05, **without discarding the Art Deco identity**

---

## 0. TL;DR

The report is directionally useful but **~half of its cited evidence is wrong**. The analyzer resolved the page
background to `#000000` (it could not see the `--stone: #f7f6f2` surface), so the "37 contrast failures",
"missing focus ring", "unnamed button", "no reduced-motion", "no font-display" and "heading skip" findings are
false positives against both the source and the live HTML.

The real work is:

1. **P0 — Two production routes are visually broken.** `/systems/clawquant` and `/systems/reach-iot` use
   `dossier.module.css`, which references 11 CSS variables that are **never defined** (`--bg-canvas`,
   `--ink-primary`, `--ink-secondary`, `--ink-muted`, `--brass-primary`, `--border-subtle`, `--bg-surface`,
   `--shadow-subtle`, `--font-xs`, `--font-sm`, `--font-md`). Confirmed 0 definitions in the shipped CSS.
2. **P0 — Social card is broken.** `og:image` points at `saadlamkadam-portfolio.up.railway.app` → **404**.
3. **P0 — Mobile has no navigation** below 760px (nav links `display:none`, no menu control).
4. **P1 — Genuine contrast failures the report missed:** brass `#9e7b35` text on light surfaces is
   3.22–3.93:1 (section indices `01–05`, `.facts dt`, dossier badges).
5. **P1 — Genuine slop/identity signals:** pulsing status LED + breathing falcon eye, neon glow shadows on the
   instrument, five decorative `01–05` labels, two competing filled "Open the dossier" buttons, no explicit
   conversion CTA.
6. **P2 — A11y polish:** 25.6px tap targets, missing roving-tabindex keyboard model for tablist/radiogroup,
   no skip link.
7. **P3 — Performance/metadata:** enable AVIF, generate 1200×630 OG image, canonical, remove dead `StackFilter`.

**Do NOT adopt the bundle's recommended "High-Contrast Monochrome / Archivo" system.** It is a full rebrand
that would throw away the vellum/brass/obsidian system and introduce a third visual language. Its `tokens.css`
also contains invalid CSS (`font-weight: 600–800 (variable)`). Treat it as an anti-pattern checklist, not a target.

---

## 1. Evidence reconciliation

Every report finding was checked against `src/` and the live deployment (`curl https://saadlamkadam.vercel.app/`).

| # | Report finding | Verified reality | Disposition |
|---|---|---|---|
| 1 | 37 contrast failures, cited `#4a505c on #000000` = 2.59:1 | Nav links sit on `--stone #f7f6f2`: `#4a505c` is **7.49:1**, `#15171c` is **16.58:1**. Cited `#hero-title > .srOnly` is visually hidden. Background resolved to black in analyzer. | **False positive** — but see §3.1 for real failures |
| 2 | 1 button with no accessible name (`_0ZLeyq_knob`) | Live HTML: `<button class="_0ZLeyq_knob" aria-label="Turn to REACH IoT">`. Present in both source (`ProjectInstrument.tsx:97`) and scan snapshot. | **False positive** |
| 3 | No `:focus-visible` style | `globals.css:129-133` defines `:focus-visible`; present in live CSS chunk (`outline:2px solid var(--brass-light); box-shadow:0 0 0 4px var(--ink)`). | **False positive** |
| 4 | Neon glow on 3 elements | Cited `.node` is a solid 3px ring (not glow); footer inset is not glow. **But** real glows exist: `.ledGreen` (`0 0 8px`), `.tube` text-shadow, `.nominal` falcon `drop-shadow`, `.position[aria-checked]` text-shadow. | **Partly true** — fix the real ones |
| 5 | Pulsing status badge | True: `.ledGreen` `pulse 2.4s infinite`; falcon `.nominal` `breathe 4s infinite`. Guarded by reduced-motion, so a11y-safe — but flagged as slop. | **True (design call)** |
| 6 | No clear CTA | Hero primary is `See the work` (anchor); `Get in touch` only in nav; email in section 05. No conversion CTA in first viewport. | **True (partly)** |
| 7 | No reduced-motion fallback | `globals.css:255-287` has both `no-preference` and `reduce` blocks; present in live CSS. Cited `.KYOaEq_backLink` is on dossier routes, not the scanned URL. | **False positive** |
| 8 | Heading skip h1→h3 | Live HTML: h1 → h2(work) → h3 → h2(results) → h2(exp) → h3… → h2(cred) → h3… → h2(contact). Sequential. Analyzer missed all h2s. | **False positive** |
| 9 | 7 tap targets < 32px | True: nav links 40–85×**25.59px**, dossier link 159×**25.59px**. | **True** |
| 10 | 4 competing filled buttons | English/Overview are selected states (`aria-pressed`/`aria-selected`), not CTAs; 2× "Open the dossier" are genuinely competing filled obsidian buttons. | **Partly true** |
| 11 | 5 decorative numbered labels | True: `SectionHead` renders `01–05` (`aria-hidden`). | **True (design call)** |
| 12 | Reading grade 21.5 | Computed on 522 words / 16 "sentences" — list fragments inflate it. Some real 30–40 word paragraphs in `EXPERIENCE`. | **Partly true** |
| 13 | 1 PNG without modern format | Portrait is `next/image` → WebP in prod; source PNG is **819 KB**. `next.config.ts` does not enable AVIF. | **Partly true** |
| 14 | No `font-display` | `next/font` emits `font-display:swap` — 38 occurrences in live CSS. | **False positive** |
| 15 | 6 font families | Counts `* Fallback` families. Real families = 3 (Bricolage Grotesque, Instrument Sans, JetBrains Mono). | **False positive** |

### Defects found outside the report

| Severity | Defect | Evidence |
|---|---|---|
| **P0** | `/systems/clawquant` and `/systems/reach-iot` are unstyled: 11 undefined tokens | `src/app/systems/clawquant/dossier.module.css` + `StackFilter.module.css`; 0 definitions in shipped CSS |
| **P0** | `og:image` / `twitter:image` point to dead Railway host → 404 | `src/app/layout.tsx:32,39,45`; `metadataBase` fallback |
| **P0** | Mobile nav has no menu; all links hidden < 760px | `Header.module.css:74-78` |
| **P1** | Brass `#9e7b35` text fails AA on light surfaces (3.22–3.93:1) | `.index`, `.facts dt`, dossier `.badge` |
| **P1** | `StackFilter` is dead code (never imported) despite TASKS.md Task 1.2 "Completed" | `grep StackFilter src/` → only self-import |
| **P2** | No skip link; no `id="main"` | `page.tsx:120` |
| **P2** | Tablist/radiogroup lack arrow-key roving tabindex and `aria-controls`/`aria-labelledby` | `ProjectInstrument.tsx:84-130` |
| **P3** | `lighthouse-prod-report.json` was captured against `http://localhost:3001/`, not production; TASKS.md calls it "empirical production" | report `finalUrl` |
| **P3** | No canonical link; `--focus` token defined but unused | live HTML; `globals.css:31` |

---

## 2. How the score moves (and why the target is realistic)

Axis weights: identity 22 · typography 14 · color 14 · layout 14 · ux 12 · copy 8 · accessibility 8 · performance 4 · motion 4.
Deductions: **important = 1.76 pts**, **polish = 0.56 pts** per axis (floor 0). Overall = Σ(axis × weight)/100.

| Axis | Now | Main deductions | After plan |
|---|---|---|---|
| Identity | 5.9 | glow 1.76, pulsing 1.76, numbered 0.56 | **10** |
| Typography | 8.9 | font-display 0.56 (FP), families 0.56 (FP) | ~8.9–10 |
| Color | 6.5 | contrast 3.52 (FP; real failures fixed anyway) | **10** |
| Layout | 10 | — | 10 |
| UX | 3.0 | glow, pulsing, CTA, primaries, numbered, readability | **10** |
| Copy | 7.7 | CTA, readability | **10** |
| Accessibility | 0 | 5 important + 4 polish (most FP; fix real ones) | **10** |
| Performance | 9.4 | image formats | **10** |
| Motion | 10 | — | 10 |

Fixing the genuine items (even if the analyzer keeps some false positives) moves the overall score well past the
78 target; a clean re-scan should land **85–95**. Expect two residuals to persist and be documented as analyzer
limitations: font-family count (fallback families are counted) and font-display (not parsed from `next/font`).

---

## 3. Workstreams

### P0 — Broken in production (ship first, same day)

#### 3.1 Token debt on dossier routes
**Files:** `src/app/systems/clawquant/dossier.module.css`, `src/components/StackFilter.module.css`, `src/app/globals.css`

Map legacy names to the real token set (preferred over aliases, so there is one vocabulary):

| Undefined | Replace with |
|---|---|
| `--bg-canvas` | `--stone` |
| `--ink-primary` | `--ink` |
| `--ink-secondary` | `--ink-body` |
| `--ink-muted` | `--ink-2` |
| `--brass-primary` | `--brass` |
| `--border-subtle` | `--frame-line` |
| `--bg-surface` | `--mat` |
| `--shadow-subtle` | new token: `0 1px 0 rgba(0,0,0,0.06)` |
| `--font-xs` / `--font-sm` / `--font-md` | `0.8125rem` / `0.9375rem` / `1.0625rem` |

Also add `--shadow-subtle: 0 1px 0 rgba(0, 0, 0, 0.06);` to `:root` in `globals.css`.
**Acceptance:** `/systems/clawquant` and `/systems/reach-iot` render on `--stone` with `--ink` text; no computed
value is `invalid`; both match the home page's material language.

#### 3.2 OG / social metadata
**File:** `src/app/layout.tsx`
- `metadataBase`: default to `https://saadlamkadam.vercel.app` (or the final custom domain) instead of the dead
  `saadlamkadam-portfolio.up.railway.app`.
- Generate a real 1200×630 card (`public/og/home.png` or `app/opengraph-image.tsx`) using canvas + ink + wordmark
  + real headline text. Keep the portrait as `twitter:image` only if it stays valid.
- Set `twitter.card: "summary_large_image"`, add `alternates: { canonical: "/" }`.
**Acceptance:** `og:image` URL returns 200; validator (opengraph.xyz / LinkedIn Post Inspector) renders the card.

#### 3.3 Mobile navigation
**Files:** `src/components/Header.tsx`, `src/components/Header.module.css`
- Below 760px, replace `display:none` on `.navLink` with a disclosure button:
  `<button aria-expanded aria-controls="mobile-nav" aria-label="Open menu">` opening a full-height sheet.
- Trap focus in the sheet, return focus on close, close on `Escape` and on anchor click.
- Ensure every nav item and the menu button is ≥ 44×44px.
**Acceptance:** keyboard-only and 375px viewport can reach Work / Experience / Credentials / Contact.

---

### P1 — Score-bearing identity & contrast fixes

#### 3.4 Contrast: darken brass for text on light surfaces
**File:** `src/app/globals.css:15`
- Change `--brass: #9e7b35` → **`#7a5c1f`** (computed: 5.75:1 on `--stone`, 5.08:1 on `--stone-2`, 6.22:1 on white).
- Keep `--brass-light: #d6af59` for text on dark (`harbour` 7.59:1, `obsidian` 8.97:1).
- Do not change decorative borders/chevrons; only text-bearing roles need the darker value.
- Optionally remove unused `--focus: #3b82f6` or alias it to `--ink` (current 3.4:1 on stone is below 3:1 for UI).
**Acceptance:** `.index`, `.facts dt`, `.badge`, `.badgeDate` all ≥ 4.5:1 on their actual backgrounds.

#### 3.5 Remove glow + pulsing (identity slop signals)
**Files:** `ProjectInstrument.module.css`, `Falcon.module.css`, `VfdReadout.module.css`
- `.ledGreen` / `.ledRed`: drop `box-shadow: 0 0 8px …`; use a static 2px ring or none. Remove the `pulse`
  keyframe and its `@media` block — status is already conveyed by text ("runtime 24/7").
- `.nominal` falcon: drop `drop-shadow` glow and the `breathe` animation; keep flat amber fill.
- `.tube`: drop `text-shadow: 0 0 8px rgba(255,179,71,0.55)`; VFD legibility is fine on `--console-inset`.
- `.position[aria-checked="true"]`: drop `text-shadow`.
**Acceptance:** no `0 0 …px` colored shadows, no infinite animations in instrument; reduced-motion block stays.

#### 3.6 Numbered section labels
**File:** `src/app/page.tsx:87-99` (`SectionHead`)
- Either drop the numeric glyph and keep only the brass node + section slug in mono (e.g. `WORK`, `RESULTS`),
  or remove `.num` entirely. Numbers on parallel sections read as template filler and are flagged as such.
**Acceptance:** no `01–05` decorative labels; section headings still anchor the spine visually.

#### 3.7 Button hierarchy + explicit conversion CTA
**Files:** `src/app/page.tsx:138-151`, `Dossiers.module.css`
- Hero actions: make the primary an explicit conversion action — `Email me` (`mailto:saad.lamkadam@gmail.com`,
  filled obsidian) — with `See the work` and `Download CV (PDF)` as secondary/tertiary.
- Demote dossier "Open the dossier" toggles from filled obsidian to outline (brass hairline, transparent bg);
  keep one filled action per section.
- Selected language / active tab: keep state styling but use a brass underline + text color rather than a filled
  plate, so the analyzer does not read them as competing CTAs.
**Acceptance:** one filled button per viewport section; hero contains a specific next action.

#### 3.8 Copy density
**File:** `src/app/page.tsx` (`EXPERIENCE`, `DOSSIERS`)
- Split the 30–40 word sentences in the four experience entries and two dossier blurbs to ≤ 20 words.
- Do not cut facts, metrics, or stack names.
**Acceptance:** longest sentence ≤ 22 words; Flesch-Kincaid reading grade materially lower (target ≤ 16).

---

### P2 — Accessibility hardening (real issues, not the false positives)

#### 3.9 Tap targets
**Files:** `Header.module.css`, `Dossiers.module.css`, `page.module.css` (`.contactLinks`), `dossier.module.css` (`.backLink`)
- Give nav links, dossier link, contact links and back link `min-height: 44px` with vertical padding/`inline-flex`
  centering; keep visual rhythm by adjusting gap rather than height.
**Acceptance:** all interactive elements ≥ 44×44 (or ≥ 24×24 minimum per WCAG 2.5.8) on 375px and 1440px.

#### 3.10 Keyboard model for tabs & radiogroup
**File:** `src/components/ProjectInstrument.tsx:84-130`
- Roving `tabIndex`: only the active tab/radio is tabbable; `ArrowLeft/ArrowRight/Home/End` move selection.
- Link tabs to the panel: `id` on each tab, `aria-controls`, `aria-labelledby` on the panel; give the tablist a
  labelled region.
- Add `aria-controls` + `id` for the breaker drill status.
**Acceptance:** full keyboard operation of the instrument; no focus loss when switching system/tab.

#### 3.11 Skip link & landmarks
**Files:** `src/app/page.tsx`, `src/app/globals.css`
- Add `<a className={styles.skip} href="#main">Skip to content</a>` as first child of `<body>`/page and
  `id="main"` on `<main>`. Add `.skip` visually-hidden-until-focus styles.
- Ensure the dossier pages keep one `<main>` (they do).

---

### P3 — Performance, metadata, hygiene

#### 3.12 Images
**Files:** `next.config.ts`, `public/`
- Add `images: { formats: ["image/avif", "image/webp"] }`.
- Re-encode the 819 KB portrait source (`public/saad_lamkadam_portrait.png`) to a sane source (e.g. 1200px AVIF/WebP
  or compressed PNG) and keep `width/height/sizes` in `page.tsx:163-170`.
- Add the 1200×630 OG asset from §3.2.

#### 3.13 Dead code & docs
- Either wire `StackFilter` into `#work` above the feature (after §3.1 token fix) or delete `StackFilter.tsx` +
  `StackFilter.module.css` and correct `TASKS.md` Task 1.2.
- Re-run Lighthouse against the **deployed URL** (not `localhost:3001`) and replace `lighthouse-prod-report.json`;
  update the TASKS.md "empirical production" claim accordingly.
- Remove the stray `.DS_Store` files from the working tree if they are untracked noise.

#### 3.14 Fonts
- Keep the three-family system (display/body/mono); do **not** consolidate to Archivo. The analyzer's count
  includes generated `* Fallback` families; document as a known false positive.

---

## 4. Execution order

| Order | Item | Effort | Blocks |
|---|---|---|---|
| 1 | 3.1 dossier tokens | S | 3.13 |
| 2 | 3.2 OG metadata | S | — |
| 3 | 3.3 mobile nav | M | — |
| 4 | 3.4 brass contrast | S | — |
| 5 | 3.5 glow + pulse | S | — |
| 6 | 3.6 numbered labels | S | — |
| 7 | 3.7 CTA + button hierarchy | S | — |
| 8 | 3.8 copy density | S | — |
| 9 | 3.9 tap targets | S | — |
| 10 | 3.10 keyboard model | M | — |
| 11 | 3.11 skip link | S | — |
| 12 | 3.12 images / AVIF | S | — |
| 13 | 3.13 dead code + docs | S | 1 |
| 14 | Re-scan + Lighthouse + axe | M | all |

Items 1–9 are the minimum viable pass that should clear every *real* P0/P1 finding and lift the score past target.

---

## 5. Verification protocol (definition of done)

1. `npm run lint` and `npm run build` clean.
2. Contrast script over the token pairs: every text role ≥ 4.5:1, every UI/focus indicator ≥ 3:1.
3. Keyboard pass: skip link, mobile sheet, instrument tabs/radiogroup, dossier toggles, all focus rings visible on
   both light and dark surfaces.
4. Viewport pass at 375 / 768 / 1440: nav reachable at all widths; no horizontal scroll.
5. `axe-core` on `/`, `/systems/clawquant`, `/systems/reach-iot`: 0 serious/critical.
6. Lighthouse against the **production URL**: Accessibility 100, SEO 100, Best Practices 100, Performance ≥ 95.
7. Re-run DesignLens Pro against production:
   - overall **≥ 85**, slop probability **≤ 0.05**, **0 critical** findings;
   - document the two expected false-positive residuals (font-family count, font-display).
8. Confirm social card renders (OG debugger) and `/systems/*` pages are styled on production.

---

## 6. Risks and non-goals

- **Rebrand risk:** adopting the bundle's High-Contrast Monochrome palette/type would invalidate the site's
  coherent Art Deco identity and create a third visual system. **Explicit non-goal.**
- **Analyzer false positives:** the scanner resolves `body` background to black and misses `next/font`'s
  `font-display` and the h2 layer. Do not contort the markup to satisfy those; fix what is real and record the rest.
- **Scope creep:** the dossier pages and `StackFilter` are adjacent but necessary because they are already shipped
  and visibly broken.
- **Regression guard:** keep the Art Deco tokens (`--stone`, `--brass*`, `--obsidian`, `--harbour`) as the single
  vocabulary; any new token must be added to `:root` and referenced by name only.
