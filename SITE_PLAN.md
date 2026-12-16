# Site plan — what's missing after the fourth scan

**Sources:** `designlens-out/fourth3` (latest, 99/100, 2 polish findings) + live verification of
`https://saadlamkadam.vercel.app` (2026-12-16) + the bundle's technical/legal layers (section 3d).

| Report | Score | Findings | Verdict |
|---|---|---|---|
| third | 97 | 3 | distinctive |
| fourth (run 1) | 96 | 4 | distinctive |
| fourth2 | 99 | 2 (polish) | distinctive |
| **fourth3 (latest)** | **99** | **2 (polish)** | **distinctive** |

The two findings in fourth3 are both already addressed or benign:

| Finding | Status |
|---|---|
| Reading grade 10.2 | borderline band only — content judgement |
| 1 raster image in PNG/JPEG/GIF | **addressed after the scan** — portrait source converted to AVIF (20 KB), optimizer URL is `.avif`, live verify `content-type: image/avif` |

So the score is capped by the **technical layers (70/100)**, which were measured on
`http://localhost:3000` — several "fail" rows are localhost artifacts. Below: what is actually
missing on production, split by whether it is a real gap.

---

## 1. Real gaps on production (not scanner artifacts)

### P1 — `robots.txt` is 404
The scanner can't fetch a robots file, and search engines get no crawl guidance.
- Create `src/app/robots.ts` (Next 16 metadata route) → allow all, point at the sitemap.

### P1 — `sitemap.xml` is 404
Crawlability + GEO layers both want it.
- Create `src/app/sitemap.ts` listing `/`, `/privacy`, `/systems/clawquant`, `/systems/reach-iot`
  with `lastModified`.

### P1 — Accessibility statement page is 404
EAA layer is **partial**: "0 WCAG AA failures, accessibility statement no".
- Add `src/app/accessibility/page.tsx`: conformance target, known limitations, contact, last
  reviewed date, link from colophon.

### P1 — Privacy page does not mention cookies explicitly
The legal layer says "cookie policy no". The `/privacy` page covers data but has no explicit
"cookies" section (Vercel Analytics is cookie-less — say so).
- Add a "Cookies" section to `/privacy`: no cookies set, analytics is aggregate, no consent
  banner required.

### P2 — Core Web Vitals: INP "not measured"
Not a page defect — INP needs a real interaction trace. The scanner reports "NOT PASS" because
all three metrics must be measured.
- Run a Lighthouse (or PageSpeed Insights) pass with interaction; record INP in the repo so the
  next scan can read it, or accept "unknown" as the truthful state.

### P2 — GEO ("AI-search visibility") row flagged fail
Driven by the same missing robots + sitemap; the JSON-LD FAQPage/Organization/Person are on
the page but the GEO check wants the crawler files.
- Closed by the robots + sitemap above. Optionally add `llms.txt` (not required by Google).

### P3 — Palette check (design dimension)
"8 colours · 49/22/29 split · 1 accent hue" — the role-bound palette is by design
(canvas/ink/accent/muted + band tokens + dark parity). Not a defect; could be documented.

### P3 — Typography scale: px-only
"relative scale px-only, 8 distinct sizes" — the `tokens.css` base sizes are px
(`--type-base: 17px` etc.). The bundle direction itself specifies px, so this is a
scanner preference rather than a fault. If we want it green: express the type scale in `rem`
with the same px values at 100% root.

---

## 2. Already fixed / not real gaps (do not spend time)

| Layer row | Report says | Reality on live |
|---|---|---|
| Security | "HTTPS no; headers: none observed" | **fail is a localhost artifact** — live sends HSTS, CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy |
| Analytics | "Vercel Analytics detected" | pass |
| On-page SEO | title 46, meta 132, H1 ×1, schema Person | pass; FAQPage + Organization also live |
| Image/media | "0 legacy, 1 modern" | pass (AVIF source now) |
| Crawlability | "robots/sitemap signal not observed" | the gap above |
| Content quality | H1 "Hello, I'm Saad Lamkadam." | pass |

---

## 3. Motion layer — measured gaps (tiny)

The animation metrics table says **1 animation, 600ms, `ease`**, while GSAP/ScrollTrigger,
Lenis, Three.js and Motion are all detected (the scanner only sees the one CSS transition).

- That one is `.signal-object { transition: opacity 600ms ... }` in `globals.css:126`.
- The motion standard says 100–400ms for UI (page 300–400, max ~800). **600ms sits in
  400–800ms** ("aboveMax: 1" in its band). Changing it to `400ms` moves it into the
  "page" band and removes the only band violation.
- Everything else — durations, easing, transform/opacity only, reduced-motion — passes.

---

## 4. Recommended order

| # | Item | Effort | Effect |
|---|---|---|---|
| 1 | `robots.ts` + `sitemap.ts` | S | closes 2 GEO/crawl rows, real SEO win |
| 2 | `/accessibility` page + footer link | S | closes EAA partial |
| 3 | "Cookies" section in `/privacy` | S | closes privacy partial |
| 4 | `.signal-object` transition 600ms → 400ms | S | clears the motion band |
| 5 | Optionally convert `--type-*` to `rem` | S | clears typography partial |
| 6 | Interaction trace / PSI for INP | S | closes CWV "partial" (truthful) |
| 7 | Re-scan on **production** URL (not localhost) | — | the security row stops failing |

Items 1–4 are the whole real gap; everything else on the report is either addressed, a
localhost artifact, or a deliberate design choice.

## 5. Verification

- `npm run lint`, `npm run build` clean.
- `/robots.txt`, `/sitemap.xml`, `/accessibility` return 200; `/privacy` mentions cookies.
- Re-run DesignLens against `https://saadlamkadam.vercel.app` (not localhost) and confirm the
  security row passes and the two polish findings are gone.
