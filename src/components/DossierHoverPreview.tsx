"use client";

import { useEffect } from "react";
import gsap from "gsap";

/**
 * Hover-reveal wiring for the dossier list.
 *
 * Hovering a dossier floats its architecture schematic beside the pointer
 * (the "hover-reveal project list" pattern — it sits where visitors decide).
 * Each card carries its own preview node; this just positions and fades it.
 *
 * Pointer-fine and motion-allowed only; the preview is pointer-events: none.
 */
export function DossierHoverPreview() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    const host = document.querySelector<HTMLElement>("[data-dossier-group]");
    if (!host) return;

    const cards = Array.from(host.querySelectorAll<HTMLElement>("[data-dossier]"));
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      const preview = card.querySelector<HTMLElement>("[data-hover-preview]");
      if (!preview) return;

      gsap.set(preview, { autoAlpha: 0, scale: 0.94, xPercent: -50, yPercent: -50 });
      let shown = false;

      const move = (e: PointerEvent) => {
        // Follow the pointer; keep the preview inside the card's bounds.
        const r = card.getBoundingClientRect();
        const x = Math.min(Math.max(e.clientX - r.left, 120), r.width - 120);
        const y = e.clientY - r.top;
        gsap.set(preview, { x, y });
      };

      const enter = (e: PointerEvent) => {
        move(e);
        shown = true;
        gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "power3.out", overwrite: "auto" });
      };
      const leave = () => {
        if (!shown) return;
        shown = false;
        gsap.to(preview, { autoAlpha: 0, scale: 0.94, duration: 0.25, ease: "power2.in", overwrite: "auto" });
      };
      // Clicking "Open the dossier" renders the schematic in place — hide the floating preview.
      const onClick = () => {
        shown = false;
        gsap.to(preview, { autoAlpha: 0, duration: 0.15, overwrite: "auto" });
      };

      card.addEventListener("pointerenter", enter, { passive: true });
      card.addEventListener("pointermove", move, { passive: true });
      card.addEventListener("pointerleave", leave);
      card.addEventListener("click", onClick);
      cleanups.push(() => {
        card.removeEventListener("pointerenter", enter);
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
        card.removeEventListener("click", onClick);
        gsap.killTweensOf(preview);
      });
    });

    return () => cleanups.forEach((c) => c());
  }, []);

  return null;
}
