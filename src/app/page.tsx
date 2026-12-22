import React from "react";
import Image from "next/image";
import { Header } from "@/components/Header";
import { ProjectInstrument } from "@/components/ProjectInstrument";
import { Dossiers, type Dossier } from "@/components/Dossiers";
import { results } from "@/components/VfdReadout";
import { ScrollChoreography } from "@/components/ScrollChoreography";
import { SignatureCursor } from "@/components/SignatureCursor";
import { SignalObject } from "@/components/SignalObject";
import { ArrowRight, Download, ArrowUpRight } from "lucide-react";
import styles from "./page.module.css";

const DOSSIERS: Dossier[] = [
  {
    id: "reach",
    title: "REACH IoT telemetry pipeline",
    when: "June 2023 to Sep 2025 · EU-funded, SENS Innovation / Llobeno",
    text: "Backend, Azure hosting, MQTT brokers, and live sensor data for hotel energy systems across Europe.",
    stack: "ASP.NET Core, SQL Server, MQTT, Azure, IIS, Linux/Windows",
    schematic: { title: "REACH telemetry path", nodes: ["Hotel sensors", "MQTT broker", "ASP.NET API", "SQL Server", "Alerts"] },
    details: [
      "Designed backend architecture and database schema for the EU-funded REACH project.",
      "Automated threshold alerting reduced manual triage by 75% and operational downtime by 28%.",
      "Managed Azure infrastructure, Windows and Linux VMs, IIS servers, and custom domain routing.",
      "Secured hosted IoT environments with per-site isolation, IP restrictions, and encryption in transit and at rest.",
    ],
    link: { href: "/systems/reach-iot", label: "Read REACH dossier" },
  },
  {
    id: "sayso",
    title: "Sayso social skill mentor",
    when: "2025 to Current · Private web app",
    text: "Interactive social skill mentor and communication training web application audited at a 99/100 DesignLens Pro score.",
    stack: "Next.js, TypeScript, CSS Modules, Accessibility-first UI",
    schematic: { title: "Sayso learning flow", nodes: ["Onboarding", "Scenarios", "Feedback", "Progress", "A11y Audit"], gate: 4 },
    details: [
      "Built interactive communication coaching flows with accessible semantic markup and responsive layout.",
      "Audited with DesignLens Pro at 99/100 (distinctive) with 1% slop probability and 0 critical findings.",
      "Private repository; architecture walkthrough available on request.",
    ],
  },
  {
    id: "prezzreali",
    title: "PrezzReali.mt Amazon EU to Malta price comparison",
    when: "2024 · Price comparison engine",
    text: "Compares Amazon DE, IT, FR, and ES prices with verified Malta shipping so shoppers see the actual delivered price.",
    stack: "Python, PostgreSQL, Redis, Distributed workers",
    schematic: { title: "PrezzReali data path", nodes: ["Amazon EU", "Session pool", "Workers", "Consensus", "PostgreSQL"], gate: 3 },
    details: [
      "Compares Amazon DE, IT, FR, and ES listings with Malta shipping verification.",
      "Rotating session pools and distributed workers collect prices in parallel.",
      "Consensus validation workers verify each price before publication.",
    ],
    link: { href: "https://prezzreali.mt", label: "Visit prezzreali.mt" },
  },
  {
    id: "telemetry-gateway",
    title: "DotNet MQTT telemetry & integration gateway",
    when: "2026 · Open-source C#/.NET reference",
    text: "ASP.NET Core telemetry ingestion and enterprise integration gateway with idempotent message handling, per-site isolation, threshold alert triage, and atomic MFT outbox exports.",
    stack: "C# / .NET, ASP.NET Core, xUnit, Docker, GitHub Actions CI",
    schematic: { title: "Gateway ingestion path", nodes: ["MQTT / API", "Idempotency", "Alert triage", "Tenant store", "Atomic MFT"], gate: 1 },
    details: [
      "Idempotent ingestion suppresses duplicate deliveries from at-least-once MQTT, ESB, and webhook retries.",
      "Consecutive-breach alert evaluation suppresses transient sensor spikes and enforces strict per-site tenant isolation.",
      "Atomic managed file transfer (MFT) outbox writer produces temporary-renamed batch files with SHA-256 checksum manifests.",
    ],
    link: { href: "https://github.com/SaadLamkadam/dotnet-mqtt-telemetry-gateway", label: "View C#/.NET repository" },
  },
];

const EXPERIENCE = [
  {
    years: "Sep 2025 to Current",
    role: "Full-stack and systems engineer (independent projects)",
    org: "Independent Engineering and Systems Architecture · Gzira",
    text: "Engineered distributed simulation pipelines, guardrails, and regression test suites. Built ClawQuant (over 140 strategies tested, 26 in graveyard, paper simulation only, no profit claims) and Sayso (social skill mentor, 99/100 DesignLens score).",
  },
  {
    years: "June 2023 to Sep 2025",
    role: "Full-stack developer and IoT engineer",
    org: "SENS Innovation Ltd / Llobeno Ltd · Gzira",
    text: "Engineered 24/7 telemetry with ASP.NET Core, SQL Server, and MQTT brokers; automated alerting cut manual triage by 75% and downtime by 28%. Led EU-funded REACH backend architecture and managed Azure infrastructure, VMs, IIS, and per-site security isolation.",
  },
  {
    years: "Jan to Dec 2022",
    role: "Digital developer and automation specialist",
    org: "Office of the Prime Minister, Servizz.gov · Valletta",
    text: "Cut processing delays by 30% across Malta and Gozo with citizen-facing digital services and automated workflows using Power Automate and Power Apps. Partnered with CFR and MITA on audit rollback routines.",
  },
  {
    years: "Nov 2020 to Jan 2022",
    role: "Junior full-stack software engineer",
    org: "Avantech Software Ltd (Canon) · San Gwann",
    text: "Built document and workflow modules using C#, .NET Web API, and AngularJS integrated with the Therefore API. Delivered automated registry workflows for Identity Malta and banking clients.",
  },
  {
    years: "Apr 2019 to Nov 2020",
    role: "Junior full-stack developer",
    org: "Metallform Malta Ltd · Hal Far",
    text: "Served 1,400+ employees across 3 warehouses with automated payroll check printing and medical device QA monitoring portals using C#, ASP.NET, and WinForms.",
  },
];

const CERTIFICATIONS = [
  { name: "IBM AI Developer Professional Certificate", detail: "IBM / Coursera, July 2025 (part of 21 verified Google and IBM Credly badges)." },
  { name: "Google IT Support Professional Certificate", detail: "5 ECTS equivalent, Systems and Operations. Google / Coursera, July 2025." },
  { name: "Google Project Management Professional Certificate", detail: "6 ECTS equivalent, Agile Delivery and Stakeholder Governance. Google / Coursera, June 2025." },
  { name: "GDPR for the Data Protection Officer", detail: "MQF Level 4, 1 ECTS. Jobsplus / MFHEA, January 2024." },
  { name: "Microsoft Power Platform: Power Apps and Power Automate", detail: "KPMG Learning Academy, July 2022 (historical certification, not current primary focus)." },
  { name: "VET Award in Front-End Web Development", detail: "MQF / EQF Level 5. ICE Malta, 2022." },
];

const FACTS = [
  { term: "Work rights", value: "Unrestricted EU/EEA right to work (no visa or permit sponsorship required)." },
  { term: "Languages", value: "Arabic (mother tongue), English (C2), French (C2), Italian (B1, B2 reading), Maltese (B1)." },
  { term: "Primary stack", value: "C# / .NET, ASP.NET Core, Python, FastAPI, SQL Server, PostgreSQL, Azure, GCP, MQTT, Docker." },
  { term: "Education", value: "Degree in progress at University of the People (UoPeople). MCAST BSc (Hons) Software Development, 91 of 180 ECTS (2018 to 2022). ICE Malta Level 5 (2022)." },
];

const NAV_SECTIONS = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#credentials", label: "Credentials" },
];

const STACK = [
  "C# / .NET",
  "ASP.NET Core",
  "REST APIs",
  "SQL Server",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Microsoft Azure",
  "GCP",
  "MQTT",
  "Docker",
  "Git",
  "Linux",
  "CI/CD",
];

function SectionHead({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <div className={styles.sectionHead}>
      <h2 id={id} className={styles.h2}>
        {children}
      </h2>
    </div>
  );
}

export default function Home() {
  return (
    <div id="top" className={styles.page}>
      <span className={styles.scrollRail} data-anim="rail" aria-hidden="true" />
      <SignatureCursor />
      <Header />

      <main id="main" className={styles.main}>
        <ScrollChoreography />
        {/* 1. Masthead hero — 7/5 asymmetric split, one primary CTA in the first viewport. */}
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <h1 id="hero-title" className={styles.heroTitle} data-anim="hero">
              Hello, I’m Saad Lamkadam.
            </h1>
            <p className={styles.statement} data-anim="hero">
              Senior full-stack and IoT engineer in Gzira, Malta. Building and securing hosted telemetry platforms,
              citizen-facing digital services, and document and workflow systems with C#/.NET, Python, Azure, and MQTT.
              Certified by Google and IBM; degree in progress at UoPeople.
            </p>
            <div className={styles.actions} data-anim="hero">
              <a href="#contact" className={styles.primary} data-anim="magnetic">
                Get in touch
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="#work" className={styles.secondary}>
                See the work
              </a>
              <a href="/Saad_Lamkadam_Europass_CV.pdf" download="Saad_Lamkadam_Europass_CV.pdf" className={styles.tertiary}>
                Download CV (PDF)
                <Download size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className={styles.heroFigure} data-anim="hero">
            <div className={styles.heroFigureMedia}>
              <SignalObject />
              <Image
                src="/saad_lamkadam_portrait.avif"
                alt="Portrait of Saad Lamkadam"
                width={800}
                height={800}
                priority
                sizes="(max-width: 860px) 100vw, 40vw"
              />
            </div>
            <figcaption>Gżira, Malta · unrestricted EU/EEA work rights</figcaption>
          </figure>
        </section>

        {/* 2. Proof ledger — sourced evidence, no fabricated stats. */}
        <section className={styles.proof} aria-labelledby="proof-title">
          <SectionHead id="proof-title">What the record shows</SectionHead>
          <dl className={styles.ledger} data-anim="reveal">
            {results.map((r) => (
              <div key={r.label} className={styles.ledgerRow} data-anim="row">
                <dt>{r.label}</dt>
                <dd>
                  <span className={styles.ledgerValue} data-count={r.value}>
                    {r.value}
                  </span>
                  <span className={styles.source}>Source: {r.source}.</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 3. What I do — alternating editorial rows. */}
        <section id="work" className={styles.work} aria-labelledby="work-title" data-cursor-band>
          <SectionHead id="work-title">Systems in production</SectionHead>

          <article className={styles.featureRow} data-anim="reveal">
            <div className={styles.featureCopy}>
              <h3 className={styles.featureTitle}>ClawQuant paper risk engine</h3>
              <p className={styles.when}>2024 to present · Paper-trading simulation only, no profit claims</p>
              <p className={styles.workText}>
                An event-driven paper-trading simulation and risk engine on GCP Cloud Run. Evaluates over 140 candidate
                strategies with 26 retired in a documented strategy graveyard, deterministic drawdown circuit breakers,
                and automated Telegram/Discord risk alerting. Private repository.
              </p>
              <p className={styles.stack}>Python, FastAPI, Docker, GCP Cloud Run</p>
              <a href="/systems/clawquant" className={styles.darkLink}>
                Read ClawQuant dossier
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <div className={styles.featureUi} data-anim="instrument">
              <ProjectInstrument />
            </div>
          </article>

          <div className={styles.dossiers} data-anim="reveal">
            <Dossiers items={DOSSIERS} />
          </div>
        </section>

        {/* 4. Pacing break — typographic pause with a scroll-scrubbed text-mask reveal. */}
        <figure className={styles.pullQuote} data-anim="quote">
          <blockquote className={styles.quoteText}>
            <span className={styles.quoteBase}>Backends that cannot stop. Built to be measured, not a demo.</span>
            <span className={styles.quoteMask} data-anim="quote-mask" aria-hidden="true">
              Backends that cannot stop. Built to be measured, not a demo.
            </span>
          </blockquote>
          <figcaption>Saad Lamkadam</figcaption>
        </figure>

        {/* 4b. Stack marquee — a continuous band of the tools used in production. */}
        <div className={styles.marquee} data-anim="marquee" aria-hidden="true">
          <div className={styles.marqueeTrack}>
            {[...STACK, ...STACK, ...STACK, ...STACK].map((s, i) => (
              <span key={`${s}-${i}`} className={styles.marqueeItem}>
                {s}
                <span className={styles.marqueeDot}>.</span>
              </span>
            ))}
          </div>
        </div>

        {/* 5. Quick actions — one click to the PDF, GitHub and the contact details. */}
        <section id="education" className={styles.results} aria-labelledby="results-title" data-cursor-band>
          <SectionHead id="results-title">Take it with you</SectionHead>
          <div className={styles.takeAway} data-anim="reveal">
            <a
              href="/Saad_Lamkadam_Europass_CV.pdf"
              download="Saad_Lamkadam_Europass_CV.pdf"
              className={styles.takeAwayLink}
            >
              <span className={styles.takeAwayValue}>CV</span>
              <span className={styles.takeAwayLabel}>
                Download the official Europass PDF, with the same verified metrics and dates.
              </span>
            </a>
            <a
              href="https://github.com/SaadLamkadam"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.takeAwayLink}
            >
              <span className={styles.takeAwayValue}>GitHub</span>
              <span className={styles.takeAwayLabel}>
                Public repositories on github.com/SaadLamkadam.
              </span>
            </a>
            <a href="#contact" className={styles.takeAwayLink}>
              <span className={styles.takeAwayValue}>Contact</span>
              <span className={styles.takeAwayLabel}>
                Email saad.lamkadam@gmail.com. Replies within two working days.
              </span>
            </a>
          </div>
        </section>

        {/* 6. Experience + credentials. */}
        <section id="experience" className={styles.experience} aria-labelledby="exp-title">
          <SectionHead id="exp-title">Since 2019, five chapters</SectionHead>
          <ol className={styles.ledgerList} data-anim="reveal">
            {EXPERIENCE.map((e) => (
              <li key={e.years} className={styles.expRow}>
                <span className={styles.years}>{e.years}</span>
                <div>
                  <h3 className={styles.role}>{e.role}</h3>
                  <p className={styles.plate}>{e.org}</p>
                </div>
                <p className={styles.expText}>{e.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="credentials" className={styles.credentials} aria-labelledby="cred-title">
          <SectionHead id="cred-title">Credentials and work rights</SectionHead>
          <div className={styles.credGrid} data-anim="reveal">
            <ul className={styles.certs}>
              {CERTIFICATIONS.map((c) => (
                <li key={c.name}>
                  <h3 className={styles.certName}>{c.name}</h3>
                  <p className={styles.certDetail}>{c.detail}</p>
                </li>
              ))}
            </ul>
            <dl className={styles.facts}>
              {FACTS.map((f) => (
                <div key={f.term}>
                  <dt>{f.term}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
              <div>
                <dt>Verification</dt>
                <dd>
                  <a
                    href="https://www.credly.com/users/saad-lamkadam"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.darkLink}
                  >
                    Verify 21 Google and IBM badges on Credly
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 7. Primary conversion section — restate the offer with one next step. */}
        <section id="contact" className={styles.conversion} aria-labelledby="contact-title">
          <h2 id="contact-title" className={styles.h2}>
            Have a backend that cannot stop?
          </h2>
          <p className={styles.conversionLead}>
            I take engineering roles, architecture reviews and consulting work. Write to me and I reply within two
            working days.
          </p>
          <div className={styles.actions}>
            <a href="mailto:saad.lamkadam@gmail.com" className={styles.primary} data-anim="magnetic">
              Get in touch
            </a>
          </div>
          <ul className={styles.contactLinks}>
            <li>
              <a href="https://github.com/SaadLamkadam" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://www.credly.com/users/saad-lamkadam" target="_blank" rel="noopener noreferrer">
                Credly
              </a>
            </li>
            <li>
              <a href="/Saad_Lamkadam_Europass_CV.pdf" download="Saad_Lamkadam_Europass_CV.pdf">
                CV (PDF)
              </a>
            </li>
          </ul>
        </section>
      </main>

      {/* 8. Colophon footer — real details only. */}
      <footer className={styles.colophon} data-cursor-band>
        <div className={styles.colophonGrid}>
          <div>
            <p className={styles.colophonName}>Saad (Jake) Lamkadam</p>
            <address className={styles.colophonAddress}>
              Gżira, Malta
              <br />
              <a href="mailto:saad.lamkadam@gmail.com">saad.lamkadam@gmail.com</a>
            </address>
          </div>
          <nav aria-label="Footer">
            <h2 className={styles.colophonHeading}>Sections</h2>
            <ul>
              {NAV_SECTIONS.map((s) => (
                <li key={s.href}>
                  <a href={s.href}>{s.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className={styles.colophonHeading}>Elsewhere</h2>
            <ul>
              <li>
                <a href="https://github.com/SaadLamkadam" target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://credly.com/users/saad-lamkadam" target="_blank" rel="noopener noreferrer">
                  Credly
                </a>
              </li>
              <li>
                <a href="/Saad_Lamkadam_Europass_CV.pdf" download="Saad_Lamkadam_Europass_CV.pdf">
                  CV (PDF)
                </a>
              </li>
              <li>
                <a href="/privacy">Privacy</a>
              </li>
              <li>
                <a href="/accessibility">Accessibility</a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
