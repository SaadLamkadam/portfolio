import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Privacy — Saad Lamkadam",
  description:
    "How saadlamkadam.vercel.app handles your data: no cookies, no tracking, aggregate-only analytics.",
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="privacy-page">
      <Header />
      <main id="main" className="privacy-main">
        <article className="privacy-article">
          <h1>Privacy</h1>
          <p className="privacy-lead">
            This site is a personal portfolio. It does not use cookies, does not build a profile of you, and does
            not share data with advertisers.
          </p>

          <h2>What is collected</h2>
          <ul>
            <li>
              <strong>Aggregate page views.</strong> Hosting analytics count visits and referrers without
              identifying individuals. No cookies are set.
            </li>
            <li>
              <strong>Server logs.</strong> The hosting provider records standard request data (IP address, user
              agent, requested path) for security and abuse prevention.
            </li>
          </ul>

          <h2>What is not collected</h2>
          <ul>
            <li>No advertising or third-party tracking scripts.</li>
            <li>No contact-form submissions — the site has none; email is a direct mailto link.</li>
            <li>No cross-site profiling.</li>
          </ul>

          <h2>Your choices</h2>
          <p>
            You can browse with a content blocker or private window and the page works the same. If you email me,
            I keep the correspondence only as long as needed to reply.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy: <a href="mailto:saad.lamkadam@gmail.com">saad.lamkadam@gmail.com</a>.
          </p>

          <p className="privacy-back">
            <Link href="/">← Back to the portfolio</Link>
          </p>
        </article>
      </main>
    </div>
  );
}
