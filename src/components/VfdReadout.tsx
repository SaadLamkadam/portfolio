import React from "react";
import styles from "./VfdReadout.module.css";

export type Result = {
  value: string;
  label: string;
  source: string;
};

/**
 * Measured outcomes with a source column. No counters, no glow — the value is real text,
 * sized by the display face, and the source makes each claim checkable.
 */
export const results: Result[] = [
  {
    value: "75%",
    label: "less manual triage on hosted IoT telemetry",
    source: "REACH project, June 2023 to Sep 2025",
  },
  {
    value: "28%",
    label: "lower operational downtime on the same IoT network",
    source: "REACH project, June 2023 to Sep 2025",
  },
  {
    value: "30%",
    label: "shorter processing delays across ministry approval workflows",
    source: "Office of the Prime Minister, Jan to Dec 2022",
  },
  {
    value: "1,400+",
    label: "employees served by automated payroll printing and QA portals",
    source: "Metallform Malta, Apr 2019 to Nov 2020",
  },
];

type ReadoutProps = {
  value: string;
  label: string;
  source: string;
};

export function VfdReadout({ value, label, source }: ReadoutProps) {
  return (
    <div className={styles.readout}>
      <span className={styles.value}>{value}</span>
      <span className={styles.label}>{label}</span>
      <span className={styles.source}>{source}</span>
    </div>
  );
}
