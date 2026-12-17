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
    when: "2023 – 2025 · EU-funded, Sens Innovation / Llobeno",
    text: "Backend, schema and live sensor data for hotel energy systems across Europe.",
    stack: "ASP.NET Core, SQL Server, REST APIs, GDPR hardening",
    schematic: { title: "REACH telemetry path", nodes: ["Hotel sensors", "Stream proc.", "ASP.NET API", "SQL Server", "Alerts"] },
    details: [
      "Designed the backend and database schema for the EU-funded REACH project.",
      "Processed live sensor data from hotel sites, running 24/7.",
      "Automated alerting cut manual work by 75% and lifted uptime by 28%.",
      "Strict GDPR compliance across stored telemetry.",
    ],
  },
  {
    id: "prezzreali",
    title: "PrezzReali.mt retail intelligence",
    when: "2024 · Distributed scraping",
    text: "Automated price monitoring across Maltese shops, so shoppers compare real shelf prices.",
    stack: "Node.js, Puppeteer, PostgreSQL, Redis",
    schematic: { title: "PrezzReali data path", nodes: ["Retail portals", "Session pool", "Workers", "Consensus", "PostgreSQL"], gate: 3 },
    details: [
      "Rotating session pools keep scraping reliable against anti-bot measures.",
      "Distributed workers collect prices in parallel across portals.",
      "A consensus check verifies each price before it is published.",
    ],
    link: { href: "https://prezzreali.mt", label: "Visit prezzreali.mt" },
  },
];

const EXPERIENCE = [
  {
    years: "2023–25",
    role: "Full-stack developer & IoT engineer",
    org: "Sens Innovation Ltd / Llobeno Ltd · Gżira",
    text: "Ran IoT energy pipelines 24/7 across hotel sites. Stack: ASP.NET, SQL Server and REST APIs. Led the EU-funded REACH project: backend design, schema and live sensor data under GDPR.",
  },
  {
    years: "2022–23",
    role: "Digital developer & automation specialist",
    org: "Office of the Prime Minister, Servizz.gov · Valletta",
    text: "Built citizen services across Malta and Gozo. Automated approvals with Power Automate and Power Apps. Worked with Treasury (CFR) and MITA on auditable data fixes.",
  },
  {
    years: "2020–21",
    role: "Full-stack software engineer",
    org: "Avantech Software Ltd (Canon) · San Ġwann",
    text: "Built C# and .NET Web API apps for banks and wealth clients. Integrated the Identity Malta Public Registry through the Therefore API.",
  },
  {
    years: "2019–20",
    role: "Full-stack developer",
    org: "Metallform Malta Ltd · Ħal Far",
    text: "Built medical-device QA software and internal portals in C# and WinForms. Automated payroll printing for 1,400+ staff across three warehouses.",
  },
];

const CERTIFICATIONS = [
  { name: "IBM AI Developer & Data Science Professional", detail: "Machine-learning pipelines, neural networks and generative AI. 2024." },
  { name: "Google Project Management Professional", detail: "6 ECTS equivalent, Agile/Scrum and governance. Coursera 2024." },
  { name: "Google IT Support Professional Certificate", detail: "240 hours, Linux administration and networking. 2024." },
  { name: "Microsoft Power Platform & RPA Automation", detail: "Accredited CPE: Power Apps, Power Automate cloud and desktop RPA. KPMG Academy." },
  { name: "GDPR for Data Protection Officers", detail: "MQF Level 4 (1 ECTS). Jobsplus / MFHEA, 2024." },
  { name: "Maltese Language & Culture Integration", detail: "Distinction (85%). University of Malta / Ministry for Justice." },
];

const FACTS = [
  { term: "Work rights", value: "EU family member, unrestricted EU/EEA work rights." },
  { term: "Languages", value: "English (C2), Italian (B2), Maltese (B1), French and Arabic (native)." },
  { term: "Primary stack", value: "Python, C# / .NET, TypeScript, FastAPI, PostgreSQL, Docker." },
  { term: "Education", value: "BSc Software Development in progress, UoPeople · 91/180 ECTS, MCAST." },
];

const NAV_SECTIONS = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#credentials", label: "Credentials" },
];

const STACK = [
  "Python 3.12",
  "C# / .NET",
  "TypeScript",
  "FastAPI",
  "ASP.NET Core",
  "SQL Server",
  "PostgreSQL",
  "Docker",
  "Power Automate",
  "GDPR",
  "Bybit UTA",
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
              Senior full-stack and IoT engineer in Gżira, Malta. Seven years building backends that cannot stop:
              hotel energy telemetry, government workflows and a 24/7 trading engine.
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
              <h3 className={styles.featureTitle}>ClawQuant trade execution engine</h3>
              <p className={styles.when}>2024 – present · Algorithmic trading and risk</p>
              <p className={styles.workText}>
                A 24/7 engine for crypto perpetuals. Deterministic circuit breakers, strict drawdown stops and
                sub-second dispatch. Every order passes a risk gate before it reaches the exchange.
              </p>
              <p className={styles.stack}>Python 3.12, FastAPI, AsyncIO, Docker, Bybit UTA</p>
              <a href="https://github.com/SaadLamkadam" target="_blank" rel="noopener noreferrer" className={styles.darkLink}>
                GitHub profile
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
          <figcaption>— Saad Lamkadam</figcaption>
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
                Download the one-page PDF, with the same metrics and dates.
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
                Public repositories and the ClawQuant open-source slice.
              </span>
            </a>
            <a href="#contact" className={styles.takeAwayLink}>
              <span className={styles.takeAwayValue}>Contact</span>
              <span className={styles.takeAwayLabel}>
                Email or call. I reply within two working days.
              </span>
            </a>
          </div>
        </section>

        {/* 6. Experience + credentials. */}
        <section id="experience" className={styles.experience} aria-labelledby="exp-title">
          <SectionHead id="exp-title">Seven years, four teams</SectionHead>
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
            <a href="tel:+35699971955" className={styles.secondary}>
              Call +356 9997 1955
            </a>
          </div>
          <ul className={styles.contactLinks}>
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
