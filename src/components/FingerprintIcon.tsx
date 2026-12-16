import React from "react";

/**
 * Signal mark — the single functional signal colour as a flat geometric glyph.
 * Pure SVG, 1-color, scales cleanly at favicon size (favicon.svg is derived from this shape).
 */
export const FingerprintIcon: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <rect x="2" y="2" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M9 22V13l7-4 7 4v9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" />
    <rect x="14" y="16" width="4" height="6" fill="currentColor" />
  </svg>
);

export default FingerprintIcon;
