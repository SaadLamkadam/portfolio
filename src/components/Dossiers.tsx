"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { Schematic } from "./Schematic";
import { DossierHoverPreview } from "./DossierHoverPreview";
import styles from "./Dossiers.module.css";

export type Dossier = {
  id: string;
  title: string;
  when: string;
  text: string;
  stack: string;
  details: string[];
  schematic: { title: string; nodes: string[]; gate?: number };
  link?: { href: string; label: string };
};

const SPRING = { type: "spring", stiffness: 450, damping: 28 } as const;

// Project case files that unfold in place; the others dim while one is open.
export function Dossiers({ items }: { items: Dossier[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <div className={styles.list} data-dossier-group>
      <DossierHoverPreview />
      {items.map((d) => {
        const isOpen = open === d.id;
        const dimmed = open !== null && !isOpen;
        return (
          <motion.article
            key={d.id}
            className={styles.dossier}
            data-dossier
            data-cursor={isOpen ? "Close" : "Open"}
            animate={{ opacity: dimmed ? 0.55 : 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
          >
            {/* Floating hover preview: the card's own schematic, revealed on hover. */}
            <div className={styles.hoverPreview} data-hover-preview aria-hidden="true">
              <Schematic
                title={d.schematic.title}
                nodes={d.schematic.nodes}
                gate={d.schematic.gate}
                tone="dark"
              />
            </div>
            <h3 className={styles.title}>{d.title}</h3>
            <p className={styles.when}>{d.when}</p>
            <p className={styles.text}>{d.text}</p>
            <p className={styles.stack}>{d.stack}</p>

            <div className={styles.controls}>
              <button
                type="button"
                className={styles.toggle}
                aria-expanded={isOpen}
                aria-controls={`${d.id}-file`}
                onClick={() => setOpen(isOpen ? null : d.id)}
              >
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={reduceMotion ? { duration: 0 } : SPRING}
                  className={styles.toggleIcon}
                  aria-hidden="true"
                >
                  <Plus size={16} />
                </motion.span>
                {isOpen ? "Close the dossier" : "Open the dossier"}
              </button>
              {d.link && (
                <a href={d.link.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  {d.link.label}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              )}
            </div>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${d.id}-file`}
                  key="file"
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  transition={reduceMotion ? { duration: 0 } : SPRING}
                  className={styles.fileWrap}
                >
                  <div className={styles.file}>
                    <Schematic title={d.schematic.title} nodes={d.schematic.nodes} gate={d.schematic.gate} tone="dark" />
                    <ul className={styles.details}>
                      {d.details.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        );
      })}
    </div>
  );
}
