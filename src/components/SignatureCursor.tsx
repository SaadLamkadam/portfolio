"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Signature cursor — the report's "animated cursor experience" device.
 *
 * A monochrome ring that trails the pointer, grows over interactive elements,
 * and becomes a labelled disc over project cards (read/listen/open).
 * Rules: pointer-fine only, respects prefers-reduced-motion, never hides the
 * system cursor, and never interferes with keyboard/assistive tech.
 */
export function SignatureCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    document.documentElement.classList.add("has-signature-cursor");

    // Smooth followers: the dot tracks instantly, the ring trails with easing.
    const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });

    let visible = false;
    const onMove = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([ring, dot], { autoAlpha: 1, duration: 0.2 });
      }
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
    };

    // Hover state: grow the ring and show a contextual label.
    const onOver = (e: Event) => {
      const target = e.target as Element | null;
      const card = target?.closest<HTMLElement>("[data-cursor]");
      const interactive = target?.closest("a, button, [role='button'], [role='tab'], [role='radio']");
      if (card) {
        setLabel(card.dataset.cursor ?? "");
        gsap.to(ring, { scale: 2.6, duration: 0.35, ease: "power3.out" });
        gsap.to(dot, { scale: 0, duration: 0.2 });
      } else if (interactive) {
        setLabel("");
        gsap.to(ring, { scale: 1.7, duration: 0.3, ease: "power3.out" });
        gsap.to(dot, { scale: 0.5, duration: 0.2 });
      } else {
        setLabel("");
        gsap.to(ring, { scale: 1, duration: 0.3, ease: "power3.out" });
        gsap.to(dot, { scale: 1, duration: 0.2 });
      }
    };

    const onLeave = () => {
      gsap.to([ring, dot], { autoAlpha: 0, duration: 0.2 });
      visible = false;
    };

    const onDown = () => gsap.to(ring, { scale: 0.8, duration: 0.12 });
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.2 });

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      document.documentElement.classList.remove("has-signature-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      gsap.killTweensOf([ring, dot]);
    };
  }, []);

  return (
    <div className="signature-cursor" aria-hidden="true">
      <div ref={ringRef} className="signature-cursor__ring">
        {label && <span className="signature-cursor__label">{label}</span>}
      </div>
      <div ref={dotRef} className="signature-cursor__dot" />
    </div>
  );
}
