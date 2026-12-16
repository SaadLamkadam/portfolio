# Coding-agent prompt pack — High-Contrast Monochrome

## Shared preamble (prefix every prompt)
You are implementing a page for saadlamkadam.vercel.app using the DesignLens Pro bundle. Non-negotiables:
- Import tokens from /design-system/tokens.css; use CSS variables only (no raw hex, no default Tailwind palette).
- Follow the "High-Contrast Monochrome" direction: direct, confident, uncompromising, lucid. Display font Archivo; body Archivo.
- Never use banned patterns: purple gradient, neon glow, glassmorphism, beige serif italic, No purple/indigo gradient, No gradient text, No neon glow, No centered hero + 3 equal cards.
- Real content slots are labelled; do not fabricate people, logos, testimonials or metrics.
- Accessibility: one h1, landmarks, visible labels, focus-visible ring, 44px targets, reduced-motion support.
- Reuse component recipes from /design-system/components.md; keep markup semantic.

## Prompt: Home
Implement the `home` page in order:
- Section 1: Masthead hero — Value proposition + one primary CTA visible in the first viewport; real proof or photograph beside it.
- Section 2: Proof ledger — Immediately back the claim with sourced evidence or a clearly labelled real-content slot.
- Section 3: What we do (asymmetric feature rows) — Two or three alternating rows with real product/work imagery — never three identical cards.
- Section 4: Pacing break (statement or pull-quote) — A typographic pause that changes rhythm between feature and proof sections.
- Section 5: Selected work / case evidence — Show real outcomes with names and dates; link to detail pages.
- Section 6: Primary conversion section — Restate the offer in one sentence with the primary CTA and a real next step.
- Section 7: Colophon footer — Contact, navigation and legal — real details only.
Use the reference snippets in /design-system/components.md (Statement hero, Index/footer, Inverted band, Feature list, Split proof, Statement hero, Statement hero). Run the analyser on the result; it must pass with no critical findings.

## Prompt: About / Story
Implement the `about` page in order:
- Section 1: Who and why (lead essay) — One clear statement of purpose and audience; avoids vague 'mission' copy.
- Section 2: Method / process (true sequence) — Ordered steps only when there is a real sequence; use a numbered <ol>.
- Section 3: People / team (commissioned photography) — Real names and real photos — never generated faces. Placeholder if content not yet supplied.
- Section 4: Proof & credentials — Sourced facts, dates, affiliations — with source column.
- Section 5: CTA to work with you — One primary action with a specific expectation of what happens next.
Use the reference snippets in /design-system/components.md (Statement hero, Inverted band, Feature list, Index/footer, Statement hero). Run the analyser on the result; it must pass with no critical findings.

## Prompt: Work / Case study detail
Implement the `work-detail` page in order:
- Section 1: Project lede — Client, sector, outcome in the first 2 lines; one headline image of real work.
- Section 2: Context and constraint — What the brief actually was; specificity is the differentiator.
- Section 3: What changed (measured outcome) — Use real numbers with source/date; if unavailable, state qualitatively and label.
- Section 4: Visual evidence gallery — Real artefacts: photos, screenshots, diagrams — captioned.
- Section 5: Next project / CTA — Continue the story and offer the next action.
Use the reference snippets in /design-system/components.md (Statement hero, Inverted band, Index/footer, Split proof, Statement hero). Run the analyser on the result; it must pass with no critical findings.

## Prompt: Pricing / Engagement
Implement the `pricing` page in order:
- Section 1: Pricing lead — State pricing model plainly (fixed, range, from-price) — no 'contact us for pricing' hiding.
- Section 2: Comparison table — Honest feature/pricing table with clear terms.
- Section 3: FAQ (native details) — Answer the five real objections from sales conversations.
- Section 4: CTA — Single next step with response-time expectation.
Use the reference snippets in /design-system/components.md (Statement hero, Split proof, Index/footer, Statement hero). Run the analyser on the result; it must pass with no critical findings.

## Prompt: Contact / Commission
Implement the `contact` page in order:
- Section 1: Contact lead + real details — Real email, address, response time — visible without JS.
- Section 2: Enquiry form — Labeled fields, 44px inputs, inline validation, aria-live status.
- Section 3: Expectations / FAQ — What happens after submit; typical lead times.
Use the reference snippets in /design-system/components.md (Statement hero, Inverted band, Index/footer). Run the analyser on the result; it must pass with no critical findings.
