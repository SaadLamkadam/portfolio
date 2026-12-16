import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Accessibility — Saad Lamkadam",
  description:
    "Accessibility statement for saadlamkadam.vercel.app: WCAG 2.2 AA target, keyboard support, reduced motion, known limitations.",
};

const REVIEWED = "16 December 2026";

export default function AccessibilityPage() {
  return (
    <div className="privacy-page">
      <Header />
      <main id="main" className="privacy-main">
        <article className="privacy-article">
          <h1>Accessibility</h1>
          <p className="privacy-lead">
            I want anyone to be able to read this portfolio. It aims to meet WCAG 2.2 level AA and follows the
            European Accessibility Act. This statement is reviewed on {REVIEWED}.
          </p>

          <h2>What has been done</h2>
          <ul>
            <li>Semantic landmarks and a single h1 per page, with headings in sequential order.</li>
            <li>A skip-to-content link is the first focusable element on every page.</li>
            <li>Every interactive element has a visible focus ring, and every target is at least 44×44px.</li>
            <li>Text meets a 4.5:1 contrast ratio against its background, in light and dark colour schemes.</li>
            <li>Motion is off for anyone who prefers reduced motion — the cursor ring, 3D object, marquee and reveals all turn off.</li>
            <li>The dossier tabs and system selector support arrow keys, Home and End, and are labelled for screen readers.</li>
            <li>Icons are hidden from assistive technology; images carry alt text.</li>
          </ul>

          <h2>Known limitations</h2>
          <ul>
            <li>
              The Three.js wireframe behind the portrait is decorative and marked aria-hidden; it does not carry
              information. It is disabled on touch devices and for reduced motion.
            </li>
            <li>
              The custom cursor ring is an addition on desktop only. The system cursor is never hidden, and it is
              off for touch and reduced motion.
            </li>
            <li>
              The CV is a PDF. If you need it as HTML, email me and I will send a text version.
            </li>
          </ul>

          <h2>Feedback</h2>
          <p>
            If something here is hard to use, tell me and I will fix it:{" "}
            <a href="mailto:saad.lamkadam@gmail.com?subject=Accessibility">saad.lamkadam@gmail.com</a>. I reply within
            two working days.
          </p>

          <p className="privacy-back">
            <Link href="/">← Back to the portfolio</Link>
          </p>
        </article>
      </main>
    </div>
  );
}
