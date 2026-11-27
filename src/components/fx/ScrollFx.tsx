"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const REVEAL = "[data-reveal], [data-split], .reveal-media";

/**
 * Page-wide scroll effects, re-armed on every route:
 * - one-shot reveals: adds `.is-in` when an element enters the viewport
 * - `[data-parallax="0.12"]`: element drifts against the scroll by that share of its height
 */
export function ScrollFx() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(REVEAL)).filter(
      (el) => !el.classList.contains("is-in") && !el.closest("[data-reveal-manual]"),
    );

    if (reduced) {
      nodes.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      // threshold 0: clip-path masks report an intersection ratio of 0
      { rootMargin: "0px 0px -12% 0px", threshold: 0 },
    );
    nodes.forEach((el) => io.observe(el));

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax) || 0.1;
        gsap.fromTo(
          el,
          { yPercent: -amount * 100 },
          {
            yPercent: amount * 100,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      io.disconnect();
      ctx.revert();
      window.removeEventListener("load", refresh);
    };
  }, [pathname]);

  return null;
}
