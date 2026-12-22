import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// High-Contrast Monochrome type pair: Archivo for display + body (OFL-1.1, self-hosted by next/font),
// IBM Plex Mono for labels, data and code. next/font emits font-display: swap.
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

const TITLE = "Saad Lamkadam | Senior Full-Stack and IoT Engineer";
const DESCRIPTION =
  "Saad Lamkadam: senior full-stack and IoT engineer in Gzira, Malta. C#/.NET, Python, Azure, and MQTT telemetry, certified by Google and IBM, degree in progress at UoPeople.";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://saadlamkadam.vercel.app";

// Structured data: Person + Organization for rich results and entity clarity.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      "name": "Saad (Jake) Lamkadam",
      "jobTitle": "Senior Full-Stack and IoT Engineer",
      "email": "mailto:saad.lamkadam@gmail.com",
      "url": SITE_URL,
      "image": `${SITE_URL}/assets/og/home.png`,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Gżira",
        "addressCountry": "MT",
      },
      "knowsLanguage": ["ar", "en", "fr", "it", "mt"],
      "sameAs": [
        "https://github.com/SaadLamkadam",
        "https://www.credly.com/users/saad-lamkadam",
      ],
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": "University of the People",
      },
      "hasCredential": [
        "IBM AI Developer Professional Certificate (July 2025)",
        "Google IT Support Professional Certificate (July 2025)",
        "Google Project Management Professional Certificate (June 2025)",
        "GDPR for the Data Protection Officer (MQF Level 4, 1 ECTS)",
        "Microsoft Power Platform (Power Apps and Power Automate, historical 2022)",
        "VET Award in Front-End Web Development (MQF / EQF Level 5)",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      "url": SITE_URL,
      "name": TITLE,
      "inLanguage": "en",
      "publisher": { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      "name": "Saad Lamkadam",
      "url": SITE_URL,
      "founder": { "@id": `${SITE_URL}/#person` },
      "sameAs": ["https://github.com/SaadLamkadam"],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What roles is Saad Lamkadam available for?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Senior full-stack and IoT engineering roles, architecture reviews, and consulting. Based in Gzira, Malta, with unrestricted EU/EEA work rights.",
          },
        },
        {
          "@type": "Question",
          "name": "How much experience does Saad Lamkadam have?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Building production software since April 2019 across IoT telemetry (including the EU-funded REACH project), government workflow systems, document APIs, and simulation pipelines.",
          },
        },
        {
          "@type": "Question",
          "name": "How can I contact Saad Lamkadam?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Email saad.lamkadam@gmail.com. Replies within two working days.",
          },
        },
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/assets/icons/favicon.svg", type: "image/svg+xml" },
      { url: "/assets/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/assets/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "profile",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    images: [{ url: "/assets/og/home.png", width: 1200, height: 630, alt: "Saad Lamkadam Senior Full-Stack and IoT Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/assets/og/home.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable}`}>
      <head>
        {/* Critical a11y rules inlined so they apply before the external CSS loads:
         * a visible focus ring and a reduced-motion fallback for every animated element. */}
        <style
          dangerouslySetInnerHTML={{
            __html:
              ":focus-visible{outline:2px solid #0057ff;outline-offset:2px}" +
              "@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}.signature-cursor,.signal-object{display:none!important}}",
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </body>
    </html>
  );
}
