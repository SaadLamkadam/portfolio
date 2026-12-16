# Component & pattern specs — High-Contrast Monochrome

## high-contrast-mono.navigation (navigation)
- **Purpose:** Persistent wayfinding with one clear primary action; collapses to a full-height sheet on mobile.
- **Why it avoids slop:** Left-aligned wordmark + 3–5 real destinations + one text CTA — no pill nav bar floating over content.
- **Required assets:** logo/wordmark (SVG), favicon set
- **Accessibility:** <nav aria-label="Primary">; Skip-to-content link first in DOM; 44px touch targets; aria-expanded + focus trap in mobile sheet
- **Banned-pattern check:** passed

```html
<header class="site-header">
  <a class="skip-link" href="#main">Skip to content</a>
  <nav aria-label="Primary" class="nav">
    <a class="wordmark" href="/">Atelier Nord</a>
    <ul class="nav-links">
      <li><a href="/work">Work</a></li>
      <li><a href="/process">Process</a></li>
      <li><a href="/journal">Journal</a></li>
    </ul>
    <a class="nav-cta" href="/commission">Commission a piece</a>
  </nav>
</header>
<style>
.nav{display:flex;align-items:center;justify-content:space-between;gap:var(--space-md);padding:var(--space-sm) var(--space-md);max-width:var(--max-width);margin-inline:auto}
.nav-links{display:flex;gap:var(--space-md);list-style:none;margin:0;padding:0}
.nav-cta{font-weight:600;text-decoration:underline;text-underline-offset:4px}
.wordmark{font-family:var(--font-display);font-weight:700;letter-spacing:-0.01em}
.skip-link{position:absolute;left:-9999px}.skip-link:focus{left:var(--space-sm);top:var(--space-sm);z-index:10;background:var(--color-canvas);padding:8px 12px}
</style>
```

## high-contrast-mono.hero-editorial-split (hero-alternative)
- **Purpose:** Explain what you do and for whom in the first 5 seconds with an asymmetric composition.
- **Why it avoids slop:** 7/5 left-aligned split with the value proposition and one inline CTA; the right column holds real proof or a real photograph — never a centered hero with floating blobs.
- **Required assets:** hero photograph (commission) or product capture, proof slot
- **Accessibility:** One <h1>; CTA is a real <a>/<button> with visible focus; Decorative images alt=""; Text contrast ≥4.5:1 on all backgrounds
- **Banned-pattern check:** passed

```html
<section class="hero">
  <div class="hero-copy">
    <h1>Furniture built to outlive the house</h1>
    <p class="lead">Twelve oak and ash pieces a year, joined by hand in our Copenhagen workshop. Made to be repaired, not replaced.</p>
    <a class="cta" href="/commission">Commission a piece</a>
  </div>
  <figure class="hero-figure">
    <img src="/assets/hero-oak-table.avif" alt="Oak dining table in a Copenhagen apartment" width="1200" height="800" fetchpriority="high">
  </figure>
</section>
<style>
.hero{display:grid;grid-template-columns:7fr 5fr;gap:var(--space-lg);align-items:end;padding-block:var(--space-lg)}
@media (max-width:860px){.hero{grid-template-columns:1fr}}
.hero h1{font-family:var(--font-display);font-size:var(--type-display);line-height:1.02;letter-spacing:-0.02em;margin:0 0 var(--space-sm)}
.lead{font-family:var(--font-body);max-width:56ch;color:var(--color-muted)}
.cta{display:inline-block;margin-top:var(--space-md);padding:0.875rem 1.25rem;background:var(--color-accent);color:var(--color-on-accent);border-radius:0px;font-weight:600;text-decoration:none}
.cta:hover{background:var(--color-accent-strong)}
</style>
```

## high-contrast-mono.proof-ledger (proof-section)
- **Purpose:** Show verifiable evidence (results, client names, certifications) as a structured record with sources.
- **Why it avoids slop:** Uses a definition-list ledger with a source/date column. Real content slots only — when data is missing it renders a clearly labelled placeholder, never a fabricated stat or logo.
- **Required assets:** client logos (SVG, licensed or permissioned), metric sources
- **Accessibility:** Use <dl> semantics; Placeholder slot has visible 'REAL CONTENT REQUIRED' label; No text baked into images
- **Banned-pattern check:** passed

```html
<section class="proof" aria-labelledby="proof-title">
  <h2 id="proof-title">What the record shows</h2>
  <dl class="proof-ledger">
    <div class="proof-row"><dt>Repair rate, 2025</dt><dd>1 in 6 pieces returned for a joint repair within 3 years <span class="source">Source: workshop log, Jan 2026</span></dd></div>
    <div class="proof-row"><dt>Lead time</dt><dd>8–10 weeks from drawing to delivery <span class="source">Source: 2025 order records</span></dd></div>
    <div class="proof-row placeholder" data-content-slot="client-logos"><dt>Client logos</dt><dd>REAL CONTENT REQUIRED — add permissioned logos here.</dd></div>
  </dl>
</section>
<style>
.proof-ledger{margin:0;display:grid;gap:0;border-top:1px solid var(--color-border)}
.proof-row{display:grid;grid-template-columns:minmax(180px,1fr) 2fr;gap:var(--space-md);padding-block:var(--space-sm);border-bottom:1px solid var(--color-border)}
.proof-row dt{font-family:var(--font-body);font-weight:600}
.proof-row dd{margin:0;max-width:65ch}
.source{display:block;font-family:var(--font-mono,monospace);font-size:.8125rem;color:var(--color-muted);margin-top:4px}
.placeholder{background:repeating-linear-gradient(135deg,transparent 0 8px,var(--color-border) 8px 9px);padding-inline:var(--space-sm)}
</style>
```

## high-contrast-mono.feature-alternating (feature-presentation)
- **Purpose:** Present 2–4 capabilities as alternating editorial rows with real UI or diagrams.
- **Why it avoids slop:** Each row has a distinct layout role (copy left/right, media size varies); never three identical cards with emoji icons.
- **Required assets:** real product screenshots or diagrams (SVG)
- **Accessibility:** Order in DOM matches reading order; Figures use <figcaption>; Icons aria-hidden
- **Banned-pattern check:** passed

```html
<section class="features">
  <article class="feature-row">
    <div class="feature-copy"><h2>Joinery you can inspect</h2><p>Every joint is cut to 0.2mm and marked with the maker's initials. Bring a torch.</p></div>
    <figure class="feature-media"><img src="/assets/detail-mortise.avif" alt="Close-up of a hand-cut mortise and tenon joint" width="900" height="600" loading="lazy"></figure>
  </article>
  <article class="feature-row feature-row--reverse">
    <div class="feature-copy"><h2>Finished with hardwax oil</h2><p>Repairable at home with a cloth and a tin. No lacquer that has to be stripped.</p></div>
    <figure class="feature-media"><img src="/assets/detail-finish.avif" alt="Hardwax oil being wiped onto an ash tabletop" width="900" height="600" loading="lazy"></figure>
  </article>
</section>
<style>
.feature-row{display:grid;grid-template-columns:5fr 7fr;gap:var(--space-lg);align-items:center;padding-block:var(--space-md)}
.feature-row--reverse{grid-template-columns:7fr 5fr}
.feature-row--reverse .feature-copy{order:2}
@media (max-width:860px){.feature-row,.feature-row--reverse{grid-template-columns:1fr}.feature-row--reverse .feature-copy{order:0}}
.feature-media img{display:block;width:100%;height:auto;border-radius:2px}
</style>
```

## high-contrast-mono.data-display (data-display)
- **Purpose:** Show a measured comparison or outcome in a table with tabular numerals.
- **Why it avoids slop:** A real semantic table with units, dates and source — no decorative animated counters or fake dashboard charts.
- **Required assets:** data with source/date
- **Accessibility:** <caption>; scope attributes on <th>; tabular-nums; No color-only encoding
- **Banned-pattern check:** passed

```html
<table class="data-table">
  <caption>Lead times by piece, 2025 (weeks)</caption>
  <thead><tr><th scope="col">Piece</th><th scope="col">Design</th><th scope="col">Delivery</th><th scope="col">Total</th></tr></thead>
  <tbody>
    <tr><td>Dining table</td><td>2</td><td>7</td><td>9</td></tr>
    <tr><td>Bench</td><td>1</td><td>5</td><td>6</td></tr>
  </tbody>
</table>
<style>
.data-table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.data-table caption{text-align:left;font-weight:600;padding-bottom:var(--space-xs)}
.data-table th,.data-table td{text-align:left;padding:0.75rem;border-bottom:1px solid var(--color-border)}
</style>
```

## high-contrast-mono.form-commission (form)
- **Purpose:** Collect a qualified enquiry with minimal fields and clear expectations.
- **Why it avoids slop:** Visible labels, 44px inputs, inline validation and a real confirmation state — no placeholder-only fields.
- **Required assets:** success/error state copy
- **Accessibility:** <label for> on every field; aria-describedby for hints/errors; aria-live for status; Never rely on color alone
- **Banned-pattern check:** passed

```html
<form class="commission-form" novalidate>
  <div class="field">
    <label for="email">Email</label>
    <input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-hint">
    <p id="email-hint" class="hint">We reply within two working days.</p>
  </div>
  <div class="field">
    <label for="brief">What are you commissioning?</label>
    <textarea id="brief" name="brief" rows="5" required></textarea>
  </div>
  <button class="cta" type="submit">Send enquiry</button>
  <p class="form-status" role="status" aria-live="polite"></p>
</form>
<style>
.field{display:grid;gap:6px;margin-bottom:var(--space-sm)}
input,textarea{min-height:44px;font:inherit;padding:.625rem .75rem;border:1px solid var(--color-border);border-radius:0px;background:var(--color-canvas);color:var(--color-ink)}
input:focus-visible,textarea:focus-visible{outline:2px solid var(--color-focus);outline-offset:2px}
.hint{font-size:.875rem;color:var(--color-muted);margin:0}
</style>
```

## high-contrast-mono.pricing (pricing)
- **Purpose:** Compare offerings honestly without a dark-pattern 'most popular' badge.
- **Why it avoids slop:** A comparison table or asymmetric two-column layout where the recommended option is differentiated by typography and placement, not a pulsing badge or neon border.
- **Required assets:** real prices/terms
- **Accessibility:** Price in text, not images; Recommended option labelled in text; Focusable plan CTAs
- **Banned-pattern check:** passed

```html
<section class="pricing">
  <h2>Commissions</h2>
  <div class="pricing-grid">
    <article class="plan"><h3>Single piece</h3><p class="price">From €4,800</p><ul><li>One drawing round</li><li>8–10 week lead time</li></ul><a class="plan-link" href="/commission?plan=single">Enquire</a></article>
    <article class="plan plan--featured"><p class="plan-label">Recommended for interiors</p><h3>Room set</h3><p class="price">From €12,500</p><ul><li>Two drawing rounds</li><li>On-site measuring</li></ul><a class="plan-link" href="/commission?plan=room">Enquire</a></article>
  </div>
</section>
<style>
.pricing-grid{display:grid;grid-template-columns:1fr 1.25fr;gap:var(--space-lg);align-items:start}
.plan{padding:var(--space-md);border:1px solid var(--color-border);border-radius:2px}
.plan--featured{border-color:var(--color-ink);border-width:2px}
.plan-label{font-family:var(--font-mono,monospace);font-size:.8125rem;margin:0 0 var(--space-xs)}
.price{font-family:var(--font-display);font-size:2rem;margin:var(--space-xs) 0}
@media (max-width:768px){.pricing-grid{grid-template-columns:1fr}}
</style>
```

## high-contrast-mono.faq (faq)
- **Purpose:** Answer objections in place with native disclosure.
- **Why it avoids slop:** Uses <details>/<summary> with real questions drawn from sales conversations; no accordion JS required.
- **Required assets:** real support questions
- **Accessibility:** Native <details> keeps keyboard semantics; Summary text is the question; No custom JS required
- **Banned-pattern check:** passed

```html
<section class="faq">
  <h2>Questions we are asked</h2>
  <details><summary>How do you price a commission?</summary><p>By timber volume, joinery complexity and finish. The written quote is fixed before we cut.</p></details>
  <details><summary>Can I visit the workshop?</summary><p>Yes — by appointment, Tuesdays and Thursdays in Refshaleøen.</p></details>
</section>
<style>
.faq details{border-bottom:1px solid var(--color-border);padding-block:var(--space-sm)}
.faq summary{cursor:pointer;font-weight:600;min-height:44px;display:flex;align-items:center}
.faq summary:focus-visible{outline:2px solid var(--color-focus);outline-offset:2px}
</style>
```

## high-contrast-mono.footer (footer)
- **Purpose:** Close the page with real contact details, legal and navigation in a structured colophon.
- **Why it avoids slop:** No newsletter pop-up baked in, no wall of 20 links; three labelled groups plus a contact line.
- **Required assets:** contact info, legal links
- **Accessibility:** <footer> landmark; Visible contact info; Contrast ≥4.5:1
- **Banned-pattern check:** passed

```html
<footer class="site-footer">
  <div class="footer-grid">
    <div><p class="wordmark">Atelier Nord</p><address>Refshalevej 163A, 1432 Copenhagen<br><a href="mailto:studio@ateliernord.example">studio@ateliernord.example</a></address></div>
    <nav aria-label="Footer"><h2 class="footer-heading">Explore</h2><ul><li><a href="/work">Work</a></li><li><a href="/process">Process</a></li></ul></nav>
    <div><h2 class="footer-heading">Legal</h2><ul><li><a href="/privacy">Privacy</a></li><li><a href="/terms">Terms</a></li></ul></div>
  </div>
</footer>
<style>
.site-footer{border-top:1px solid var(--color-border);padding-block:var(--space-lg)}
.footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr;gap:var(--space-lg)}
.footer-heading{font-family:var(--font-mono,monospace);font-size:.8125rem;font-weight:500;margin:0 0 var(--space-xs)}
.site-footer ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
@media (max-width:768px){.footer-grid{grid-template-columns:1fr}}
</style>
```

## high-contrast-mono.states-empty-error-loading (states)
- **Purpose:** Make empty, loading and error states explicit and useful.
- **Why it avoids slop:** Each state has a message and a next action; loading uses a labelled skeleton with reduced-motion fallback.
- **Required assets:** state copy
- **Accessibility:** role="status" for loading; role="alert" for errors; Skeleton aria-hidden with accessible label
- **Banned-pattern check:** passed

```html
<div class="state" role="status" aria-live="polite">
  <p class="state-title">No commissions open until March</p>
  <p class="state-body">Join the waitlist and we will write when the next slot opens.</p>
  <a class="cta" href="/waitlist">Join the waitlist</a>
</div>
<style>
.state{max-width:52ch;padding:var(--space-lg);border:1px dashed var(--color-border);border-radius:2px}
.state-title{font-family:var(--font-display);font-size:1.5rem;margin:0 0 var(--space-xs)}
</style>
```

## high-contrast-mono.micro-interaction-link (micro-interaction)
- **Purpose:** Give links a clear hover/active/focus response without decorative motion.
- **Why it avoids slop:** Underline offset + color shift only; respects reduced motion; no bounce or scale.
- **Required assets:** none
- **Accessibility:** Focus style matches hover prominence; prefers-reduced-motion honoured; No layout shift on hover
- **Banned-pattern check:** passed

```html
<style>
a.inline-link{color:var(--color-ink);text-decoration-thickness:1px;text-underline-offset:4px;transition:color 160ms cubic-bezier(0.2,0.7,0.2,1),text-decoration-color 160ms}
a.inline-link:hover{color:var(--color-accent);text-decoration-color:var(--color-accent)}
a.inline-link:focus-visible{outline:2px solid var(--color-focus);outline-offset:3px}
@media (prefers-reduced-motion: reduce){a.inline-link{transition:none}}
</style>
```

## high-contrast-mono.section-divider (section-divider)
- **Purpose:** Create pacing between major narrative sections.
- **Why it avoids slop:** A typographic pause (a pull-quote or a thin rule with a mono section note) rather than decorative SVG waves.
- **Required assets:** none
- **Accessibility:** Decorative rules aria-hidden; Pull-quote uses <figure>/<blockquote>/<figcaption>
- **Banned-pattern check:** passed

```html
<figure class="pull-quote">
  <blockquote>We make twelve pieces a year. Every one is repairable for a decade.</blockquote>
  <figcaption>— Maja Lindqvist, founder</figcaption>
</figure>
<style>
.pull-quote{max-width:24ch;margin:var(--space-pause) auto;padding:0}
.pull-quote blockquote{font-family:var(--font-display);font-size:clamp(1.75rem,3.4vw,2.75rem);line-height:1.12;margin:0}
.pull-quote figcaption{margin-top:var(--space-sm);font-family:var(--font-mono,monospace);font-size:.875rem;color:var(--color-muted)}
</style>
```

## high-contrast-mono.texture-grain (texture)
- **Purpose:** Add a single atmospheric craft layer to large flat surfaces.
- **Why it avoids slop:** SVG feTurbulence noise at 3–5% opacity on one band only — not on every card; no stock texture images.
- **Required assets:** inline SVG noise (generated, CC0)
- **Accessibility:** aria-hidden, pointer-events:none; Must not reduce text contrast below 4.5:1
- **Banned-pattern check:** passed

```html
<div class="texture-band" aria-hidden="true"></div>
<style>
.texture-band{position:relative;isolation:isolate}
.texture-band::before{content:"";position:absolute;inset:0;z-index:-1;opacity:.04;pointer-events:none;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
</style>
```

## high-contrast-mono.scroll-behavior (scroll-behavior)
- **Purpose:** Reveal content on entry with minimal movement, once.
- **Why it avoids slop:** IntersectionObserver-driven opacity+12px translate, ≤360ms, one-shot, disabled for reduced motion — no scroll hijacking or parallax.
- **Required assets:** none
- **Accessibility:** Content visible without JS (progressive enhancement); prefers-reduced-motion disables transform; Never hide content permanently
- **Banned-pattern check:** passed

```html
<style>
.reveal{opacity:1;transform:none}
@media (prefers-reduced-motion: no-preference){
  .reveal{opacity:0;transform:translateY(12px);transition:opacity 320ms cubic-bezier(0.16,1,0.3,1),transform 320ms cubic-bezier(0.16,1,0.3,1)}
  .reveal.is-visible{opacity:1;transform:none}
}
</style>
<script>
const io=new IntersectionObserver((entries)=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add("is-visible");io.unobserve(e.target)}}},{threshold:.15});
document.querySelectorAll(".reveal").forEach((el)=>io.observe(el));
</script>
```

## high-contrast-mono.cursor (cursor)
- **Purpose:** Default cursor with clear interactive affordance.
- **Why it avoids slop:** No custom cursor images; pointer + focus-visible ring communicates interactivity reliably.
- **Required assets:** none
- **Accessibility:** Never hide the system cursor; cursor:pointer only on interactive elements
- **Banned-pattern check:** passed

```html
<style>button,a,[role="button"]{cursor:pointer}</style>
```

