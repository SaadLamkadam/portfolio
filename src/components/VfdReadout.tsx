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
    label: "less manual intervention on hotel energy sites",
    source: "REACH project, 2023–25",
  },
  {
    value: "28%",
    label: "more uptime on the same IoT sensor network",
    source: "REACH project, 2023–25",
  },
  {
    value: "30%",
    label: "shorter processing delays across ministry approval workflows",
    source: "Office of the Prime Minister, 2022–23",
  },
  {
    value: "1,400+",
    label: "employees paid by the automated payroll printing system",
    source: "Metallform Malta, 2019–20",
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
