"use client";

import { useEffect } from "react";

/**
 * The one client driver for every page, so the sections can stay server components.
 * There is no scroll listener: reveals use an observer, everything else is CSS.
 *
 * data-reveal     gets data-in once it enters the viewport
 * data-count="48" counts up to its number when its data-reveal parent appears
 * data-spy        a contents list: the link of the part being read gets aria-current
 * data-glow       children marked data-glow-item get --mx and --my from the pointer
 */
export default function HomeMotion() {
  useEffect(() => {
    const root = document.getElementById("main-content");
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const events = new AbortController();
    const frames = new Map<HTMLElement, number>();

    const count = (el: HTMLElement) => {
      const to = Number(el.dataset.count);
      if (reduced || !to) return;
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, Math.max(0, (t - t0) / 1200));
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 4))));
        if (k < 1) frames.set(el, requestAnimationFrame(tick));
      };
      frames.set(el, requestAnimationFrame(tick));
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.dataset.in = "";
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const spies = [...root.querySelectorAll<HTMLElement>("[data-spy]")].map((nav) => {
      const links = new Map<Element, Element>();
      nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']").forEach((a) => {
        const part = document.getElementById(a.hash.slice(1));
        if (part) links.set(part, a);
      });
      const spy = new IntersectionObserver(
        (entries) => {
          const now = entries.findLast((e) => e.isIntersecting);
          if (!now) return;
          links.forEach((a, part) => {
            if (part === now.target) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        },
        { rootMargin: "-25% 0px -70% 0px" }
      );
      links.forEach((_, part) => spy.observe(part));
      return spy;
    });

    if (window.matchMedia("(hover: hover)").matches) {
      root.querySelectorAll<HTMLElement>("[data-glow]").forEach((group) => {
        const items = [...group.querySelectorAll<HTMLElement>("[data-glow-item]")];
        const move = (e: PointerEvent) => {
          const rects = items.map((it) => it.getBoundingClientRect());
          items.forEach((it, i) => {
            it.style.setProperty("--mx", `${e.clientX - rects[i].left}px`);
            it.style.setProperty("--my", `${e.clientY - rects[i].top}px`);
          });
        };
        group.addEventListener("pointermove", move, { passive: true, signal: events.signal });
      });
    }

    return () => {
      io.disconnect();
      spies.forEach((s) => s.disconnect());
      events.abort();
      frames.forEach(cancelAnimationFrame);
    };
  }, []);

  return null;
}
