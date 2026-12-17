"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * GSAP + ScrollTrigger choreography for the home page.
 *
 * Rules (from the motion research + this project's accessibility bar):
 * - No content is hidden without JS: everything renders visible in the server HTML.
 * - prefers-reduced-motion: the whole layer turns off and styles are cleared.
 * - Motion is purposeful: section reveals, a pinned highlight sweep, metric counters,
 *   and a progress rail — no parallax hijacking, no scroll-jacking.
 * - One timeline vocabulary: 0.6s power3.out reveals, 0.9s counters.
 */
export function ScrollChoreography() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    gsap.registerPlugin(ScrollTrigger);

    // Lenis: momentum-based smooth scroll, driven by GSAP's ticker so ScrollTrigger
    // and the scroll position stay in sync. Off for touch and reduced motion.
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      syncTouch: false,
    });
    lenis.on("scroll", () => ScrollTrigger.update());
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Anchor links: let Lenis handle the jump so the smooth scroll matches the rest.
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -72, duration: 1.1 });
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onAnchor);

    const ctx = gsap.context(() => {
      /* 1. Hero: statement + figure rise in, staggered. */
      const heroBits = gsap.utils.toArray<HTMLElement>('[data-anim="hero"]');
      if (heroBits.length) {
        gsap.set(heroBits, { opacity: 0, y: 28 });
        gsap.to(heroBits, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: heroBits[0], start: "top 85%", once: true },
        });
      }

      /* 2. Section reveals: each [data-anim="reveal"] block rises once on entry. */
      gsap.utils.toArray<HTMLElement>('[data-anim="reveal"]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 24,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      /* 3. Proof ledger + results rows: hairline sweep from left, row by row. */
      gsap.utils.toArray<HTMLElement>('[data-anim="row"]').forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(0 100% 0 0)",
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      /* 4. Work band: the instrument slides in from the right as its row enters. */
      const ui = document.querySelector<HTMLElement>('[data-anim="instrument"]');
      if (ui) {
        gsap.from(ui, {
          opacity: 0,
          x: 48,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ui, start: "top 80%", once: true },
        });
      }

      /* 5. Metric counters: the big display values tick up once, on entry. */
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const raw = el.dataset.count ?? "";
        const match = raw.match(/^([\d,.]+)(.*)$/);
        if (!match) return;
        const target = Number(match[1].replace(/,/g, ""));
        if (!Number.isFinite(target)) return;
        const suffix = match[2] ?? "";
        const hasComma = match[1].includes(",");
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 0.9,
          ease: "power2.out",
          onUpdate: () => {
            const n = Math.round(obj.v);
            el.textContent = (hasComma ? n.toLocaleString("en-GB") : String(n)) + suffix;
          },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      /* 6. Pull-quote: words drift in from below as it crosses the viewport. */
      const quote = document.querySelector<HTMLElement>('[data-anim="quote"]');
      if (quote) {
        gsap.from(quote, {
          opacity: 0,
          y: 40,
          scale: 0.98,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: quote, start: "top 85%", once: true },
        });
      }

      /* 6b. Text-mask reveal: the accent copy wipes across the quote as it scrolls. */
      const mask = document.querySelector<HTMLElement>('[data-anim="quote-mask"]');
      if (mask) {
        gsap.fromTo(
          mask,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            ease: "none",
            scrollTrigger: { trigger: mask, start: "top 78%", end: "top 42%", scrub: 0.4 },
          },
        );
      }

      /* 7. Top progress rail: thin accent line tied to scroll position. */
      const rail = document.querySelector<HTMLElement>('[data-anim="rail"]');
      if (rail) {
        gsap.fromTo(
          rail,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left center",
            scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
          },
        );
      }

      /* 8. Magnetic hover on primary CTAs (pointer-fine only). */
      if (window.matchMedia("(pointer: fine)").matches) {
        document.querySelectorAll<HTMLElement>("[data-anim='magnetic']").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
          const onMove = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.18);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.18);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };
          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          // Stored for the cleanup below (gsap.context does not manage DOM listeners).
          (el as HTMLElement & { __cleanup?: () => void }).__cleanup = () => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
          };
        });
      }

      /* 9. Section headings: clip-path wipe from the left as each enters. */
      gsap.utils.toArray<HTMLElement>("h2").forEach((h) => {
        gsap.from(h, {
          clipPath: "inset(0 100% 0 0)",
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: h, start: "top 88%", once: true },
        });
      });

      /* 10. Marquee: scroll-velocity driven. Speeds up, reverses with scroll direction,
       * idles slowly at rest. Paused entirely for reduced motion (the whole effect is off
       * in that path). */
      const marquee = document.querySelector<HTMLElement>("[data-anim='marquee']");
      if (marquee) {
        const inner = marquee.firstElementChild as HTMLElement | null;
        if (inner) {
          const halve = inner.getBoundingClientRect().width / 2;
          let x = 0;
          let lastScroll = window.scrollY;
          let momentum = 0; // eased scroll velocity, decays back to the idle drift
          const base = 0.6; // idle drift, px/frame
          const max = 14; // px/frame cap

          const ticker = () => {
            const scrollY = window.scrollY;
            const delta = scrollY - lastScroll;
            lastScroll = scrollY;
            // Ease toward the current scroll delta so speed ramps smoothly, then decays.
            const target = Math.max(-max, Math.min(max, delta * 0.9));
            momentum += (target - momentum) * 0.16;
            if (Math.abs(momentum) < 0.05) momentum = 0;
            // Scroll down (positive delta) speeds the leftward drift; scroll up reverses it.
            const speed = base + momentum;
            x -= speed;
            // Wrap at half the doubled track so the loop is seamless.
            if (x <= -halve) x += halve;
            if (x > 0) x -= halve;
            gsap.set(inner, { x });
          };
          gsap.ticker.add(ticker);

          marquee.addEventListener("pointerenter", () => gsap.ticker.remove(ticker));
          marquee.addEventListener("pointerleave", () => gsap.ticker.add(ticker));

          (marquee as HTMLElement & { __cleanup?: () => void }).__cleanup = () => {
            gsap.ticker.remove(ticker);
          };
        }
      }
    });

    // Refresh after fonts/images settle so trigger positions are correct.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 600);

    return () => {
      document.removeEventListener("click", onAnchor);
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
      document.querySelectorAll<HTMLElement>("[data-anim='magnetic']").forEach((el) => {
        (el as HTMLElement & { __cleanup?: () => void }).__cleanup?.();
      });
      (document.querySelector("[data-anim='marquee']") as HTMLElement & { __cleanup?: () => void })?.__cleanup?.();
      ctx.revert();
    };
  }, []);

  return null;
}
