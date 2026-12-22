import React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Schematic } from "@/components/Schematic";
import { ArrowLeft, ExternalLink, ShieldCheck, Cpu, Terminal, GitBranch } from "lucide-react";
import styles from "./dossier.module.css";

export const metadata = {
  title: "ClawQuant Paper Risk Engine Dossier | Saad Lamkadam",
  description:
    "Architectural deep dive: paper-trading simulation and risk engine with over 140 strategies evaluated, 26 documented in a strategy graveyard, and deterministic drawdown guardrails.",
};

export default function ClawQuantDossier() {
  return (
    <div className={styles.page}>
      <Header />

      <main id="main" className={styles.main}>
        <div className={styles.container}>
          <Link href="/#work" className={styles.backLink}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Return to Systems Index</span>
          </Link>

          <header className={styles.header}>
            <div className={styles.badgeRow}>
              <span className={styles.badge}>PAPER SIMULATION ONLY · NO PROFIT CLAIMS</span>
              <span className={styles.badgeDate}>2024 TO PRESENT</span>
            </div>
            <h1 className={styles.title}>ClawQuant Paper Risk Engine</h1>
            <p className={styles.lead}>
              Event-driven paper-trading simulation and risk engine built on Python, FastAPI, Docker, and GCP Cloud Run.
              Evaluated over 140 candidate strategies with 26 retired in a documented strategy graveyard, guarded by
              deterministic maximum-drawdown circuit breakers and automated alerting. Private repository; paper simulation only, no profit claims.
            </p>
          </header>

          <div className={styles.schematicBox}>
            <h2 className={styles.boxTitle}>
              <GitBranch size={16} className={styles.boxIcon} aria-hidden="true" />
              <span>Data Pipeline & Risk Invariant Topology</span>
            </h2>
            <div className={styles.schematicWrapper}>
              <Schematic
                nodes={["Tick Stream", "Signal Eval", "Risk Gate (E1)", "Order Router", "Paper Fill Sim"]}
                gate={2}
                title="ClawQuant Deterministic Execution Path"
              />
            </div>
          </div>

          <div className={styles.specsGrid}>
            <div className={styles.specCard}>
              <h3 className={styles.cardHeading}>
                <ShieldCheck size={16} className={styles.cardIcon} aria-hidden="true" />
                <span>Deterministic Risk Gates</span>
              </h3>
              <p className={styles.cardText}>
                Every order intent must pass through an immutable pre-trade gate. If equity drawdown breaches
                3.5% or bid/ask spread exceeds 12 bps, the deterministic circuit breaker immediately halts simulated order routing.
              </p>
            </div>

            <div className={styles.specCard}>
              <h3 className={styles.cardHeading}>
                <Cpu size={16} className={styles.cardIcon} aria-hidden="true" />
                <span>Sub-150ms Execution Loop</span>
              </h3>
              <p className={styles.cardText}>
                Built on Python 3.12, AsyncIO event loops, and zero-allocation message parsing. WebSocket orderbook
                ticks are evaluated in under 4ms, routing limit maker orders with sub-150ms round-trip latency.
              </p>
            </div>

            <div className={styles.specCard}>
              <h3 className={styles.cardHeading}>
                <Terminal size={16} className={styles.cardIcon} aria-hidden="true" />
                <span>Atomic State Persistence</span>
              </h3>
              <p className={styles.cardText}>
                Double-entry order journaling ensures zero state loss across unexpected process restarts. State writes
                execute via atomic `.tmp` file renames to prevent partial corruption during power outages.
              </p>
            </div>
          </div>

          <div className={styles.codeSection}>
            <h2 className={styles.boxTitle}>
              <Terminal size={16} className={styles.boxIcon} aria-hidden="true" />
              <span>Deterministic Gate Invariant (Sanitized Core)</span>
            </h2>
            <pre className={styles.codeBlock}>
              <code>{`# ClawQuant Deterministic Gate Invariant (Core Evaluation Loop)
def evaluate_order(intent: OrderIntent, thresholds: RiskThresholds) -> tuple[bool, str]:
    # Invariant 1: Hard Drawdown Ceiling
    drawdown = (intent.peak_equity - intent.current_equity) / intent.peak_equity
    if drawdown >= thresholds.max_drawdown_pct:
        return False, "GATE_BREACH_MAX_DRAWDOWN"

    # Invariant 2: Spread Cascade Anomaly
    spread_bps = ((intent.ask - intent.bid) / intent.mid_price) * 10000.0
    if spread_bps > thresholds.max_spread_bps:
        return False, "GATE_BREACH_SPREAD_BLOWOUT"

    # Invariant 3: Velocity Throttling
    if (time.time() * 1000.0 - intent.last_order_ts) < thresholds.min_interval_ms:
        return False, "GATE_THROTTLE_VELOCITY"

    return True, "GATE_NOMINAL_EXECUTE"`}</code>
            </pre>
          </div>

          <footer className={styles.dossierFooter}>
            <a
              href="https://github.com/SaadLamkadam"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaButton}
            >
              <span>See GitHub profile</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </footer>
        </div>
      </main>
    </div>
  );
}
