"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import FingerprintIcon from "@/components/FingerprintIcon";
import styles from "./Header.module.css";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#credentials", label: "Credentials" },
  { href: "/#contact", label: "Contact" },
];

// On dossier routes the hash must resolve against the home route; on home keep native anchors.
function localHref(pathname: string, hashHref: string) {
  return pathname === "/" ? hashHref.replace("/", "") : hashHref;
}

export const Header: React.FC = () => {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.wordmark} aria-label="Saad Lamkadam — home">
          <FingerprintIcon className={styles.mark} />
          <span>Saad Lamkadam</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.links}>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={localHref(pathname, l.href)} className={styles.link}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={localHref(pathname, "/#contact")} className={styles.cta}>
            Get in touch
          </a>
        </nav>

        <button
          ref={triggerRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.menuBar} aria-hidden="true" />
          <span className={styles.menuBar} aria-hidden="true" />
        </button>
      </div>

      {open && (
        <div ref={panelRef} id="mobile-nav" className={styles.sheet} role="dialog" aria-modal="true" aria-label="Site navigation">
          <ul className={styles.sheetLinks}>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={localHref(pathname, l.href)} className={styles.sheetLink} onClick={close}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={localHref(pathname, "/#contact")} className={styles.sheetCta} onClick={close}>
            Get in touch
          </a>
        </div>
      )}
    </header>
  );
};
