"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Schematic } from "./Schematic";
import styles from "./ProjectInstrument.module.css";

type SystemKey = "clawquant" | "reach";
type TabKey = "overview" | "schematic" | "extra";

const SYSTEM_ORDER: SystemKey[] = ["clawquant", "reach"];
const TAB_ORDER: TabKey[] = ["overview", "schematic", "extra"];
const FADE = { duration: 0.22, ease: [0.16, 1, 0.3, 1] } as const;
const TRIP_MS = 3200;

// Only facts already stated on the page; the risk test is labelled as a browser simulation.
const SYSTEMS = {
  clawquant: {
    name: "ClawQuant",
    id: "clawquant · prod",
    title: "Autonomous execution on Bybit perpetuals",
    specs: [
      ["signal loop", "< 150 ms"],
      ["execution", "maker-only"],
      ["risk exit", "conformal gate"],
    ],
    schematic: { title: "ClawQuant order path", nodes: ["Tick stream", "Signal eval", "Risk gate", "Order router"], gate: 2 },
    extraTab: "Risk test",
  },
  reach: {
    name: "REACH IoT",
    id: "reach · hotels",
    title: "Energy telemetry across hotel sites, 24/7",
    specs: [
      ["manual work", "−75%"],
      ["uptime", "+28%"],
      ["compliance", "GDPR"],
    ],
    schematic: { title: "REACH telemetry path", nodes: ["Sensors", "Stream proc.", "ASP.NET API", "SQL Server", "Alerts"] },
    extraTab: "Stack",
  },
} as const;

export const ProjectInstrument: React.FC = () => {
  const [system, setSystem] = useState<SystemKey>("clawquant");
  const [tab, setTab] = useState<TabKey>("overview");
  const [tripped, setTripped] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const systemRefs = useRef<Record<SystemKey, HTMLButtonElement | null>>({ clawquant: null, reach: null });
  const tabRefs = useRef<Record<TabKey, HTMLButtonElement | null>>({ overview: null, schematic: null, extra: null });
  const reduceMotion = useReducedMotion();
  const s = SYSTEMS[system];

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const selectSystem = (next: SystemKey) => {
    setSystem(next);
    setTab("overview");
    setTripped(false);
  };

  const tripBreaker = () => {
    setTripped(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setTripped(false), TRIP_MS);
  };

  // Roving tabindex: arrows move selection, only the current item is in the tab order.
  const onSystemKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const i = SYSTEM_ORDER.indexOf(system);
    let next: SystemKey | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = SYSTEM_ORDER[(i + 1) % SYSTEM_ORDER.length];
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = SYSTEM_ORDER[(i - 1 + SYSTEM_ORDER.length) % SYSTEM_ORDER.length];
    if (e.key === "Home") next = SYSTEM_ORDER[0];
    if (e.key === "End") next = SYSTEM_ORDER[SYSTEM_ORDER.length - 1];
    if (next) {
      e.preventDefault();
      selectSystem(next);
      systemRefs.current[next]?.focus();
    }
  };

  const onTabKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const i = TAB_ORDER.indexOf(tab);
    let next: TabKey | null = null;
    if (e.key === "ArrowRight") next = TAB_ORDER[(i + 1) % TAB_ORDER.length];
    if (e.key === "ArrowLeft") next = TAB_ORDER[(i - 1 + TAB_ORDER.length) % TAB_ORDER.length];
    if (e.key === "Home") next = TAB_ORDER[0];
    if (e.key === "End") next = TAB_ORDER[TAB_ORDER.length - 1];
    if (next) {
      e.preventDefault();
      setTab(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div className={`${styles.chassis} ${tripped ? styles.isTripped : ""}`} data-ui>
      <div className={styles.topBar}>
        <span className={styles.instrumentId}>{s.id}</span>
        <span className={styles.status} role="status" aria-live="polite">
          <span className={`${styles.led} ${tripped ? styles.ledAlert : styles.ledOk}`} aria-hidden="true" />
          {tripped ? "breaker tripped · orders blocked" : "runtime 24/7"}
        </span>
      </div>

      <div className={styles.selector} role="radiogroup" aria-label="Choose the system shown">
        {SYSTEM_ORDER.map((key) => (
          <button
            key={key}
            ref={(el) => {
              systemRefs.current[key] = el;
            }}
            type="button"
            role="radio"
            aria-checked={system === key}
            tabIndex={system === key ? 0 : -1}
            className={`${styles.position} ${system === key ? styles.positionActive : ""}`}
            onClick={() => selectSystem(key)}
            onKeyDown={onSystemKey}
          >
            {SYSTEMS[key].name}
          </button>
        ))}
      </div>

      <div className={styles.tabsRack} role="tablist" aria-label={`${s.name} details`}>
        {TAB_ORDER.map((t) => (
          <button
            key={t}
            ref={(el) => {
              tabRefs.current[t] = el;
            }}
            id={`tab-${t}`}
            type="button"
            role="tab"
            aria-selected={tab === t}
            aria-controls="instrument-panel"
            tabIndex={tab === t ? 0 : -1}
            onClick={() => setTab(t)}
            onKeyDown={onTabKey}
            className={`${styles.tab} ${tab === t ? styles.tabActive : ""}`}
          >
            {t === "overview" ? "Overview" : t === "schematic" ? "Schematic" : s.extraTab}
          </button>
        ))}
      </div>

      <div
        id="instrument-panel"
        className={styles.screen}
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${system}-${tab}`}
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={reduceMotion ? { duration: 0 } : FADE}
            className={styles.screenContent}
          >
            {tab === "overview" && (
              <>
                <p className={styles.screenTitle}>{s.title}</p>
                <dl className={styles.specGrid}>
                  {s.specs.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}

            {tab === "schematic" && (
              <>
                <p className={styles.screenTitle}>{s.schematic.title}</p>
                <Schematic {...s.schematic} tone="light" />
                {system === "clawquant" && (
                  <pre className={styles.log}>
                    <code>{`[state] equity floor: protected\n[order] DUAL-PROD-BTCUSDT-1729432000214`}</code>
                  </pre>
                )}
              </>
            )}

            {tab === "extra" && system === "clawquant" && (
              <>
                <p className={styles.screenTitle}>Circuit-breaker drill</p>
                <p className={styles.screenNote}>
                  A browser simulation with no connection to the live engine. On a volatility cascade the breaker
                  trips and no order leaves the router until conditions reset.
                </p>
                <div className={styles.simRow}>
                  <button type="button" onClick={tripBreaker} className={styles.simButton} disabled={tripped}>
                    {tripped ? "Breaker tripped…" : "Run simulated breaker trip"}
                  </button>
                  <span className={styles.simStatus} aria-live="polite">
                    {tripped ? "Orders blocked" : "Gate nominal"}
                  </span>
                </div>
              </>
            )}

            {tab === "extra" && system === "reach" && (
              <>
                <p className={styles.screenTitle}>Production stack</p>
                <ul className={styles.stackList}>
                  {["ASP.NET Core", "SQL Server", "REST APIs", "GDPR hardening"].map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
