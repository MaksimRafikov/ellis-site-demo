"use client";

import { useEffect, useRef, useState } from "react";
import { Img } from "@/components/ui/Img";
import type { MediaId } from "@/lib/media";
import styles from "./Splash.module.css";

/** Logo letter slices in source pixels of the 1000-px-wide wordmark. */
const LETTERS: [number, number][] = [
  [0, 240],
  [240, 430],
  [430, 620],
  [620, 705],
  [705, 1000],
];
const CARDS: { id: MediaId; r: number }[] = [
  { id: "splash-1", r: -6 },
  { id: "splash-2", r: 4 },
  { id: "splash-3", r: -2 },
];
const COUNT_MS = 2600;
const CARD_STEP = 260;
const FIRST_CARD = 420;

export const SPLASH_DONE_EVENT = "ellis:splash-done";

/**
 * Once per visit: letters → a stack of project frames → the hero frame
 * opens to full screen and hands over to the first screen.
 * Any click, key, wheel or touch jumps to the end.
 */
export function Splash() {
  const ref = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (!el || !root.classList.contains("splash-on")) {
      setActive(false);
      window.dispatchEvent(new Event(SPLASH_DONE_EVENT));
      return;
    }
    try {
      sessionStorage.setItem("ellisSplash", "1");
    } catch {
      /* private mode */
    }

    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    const cards = el.querySelectorAll<HTMLElement>("[data-card]");
    const t0 = performance.now();
    let finishing = false;
    let opened = false;
    let raf = 0;

    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / COUNT_MS);
      if (countRef.current) countRef.current.textContent = String(Math.round(100 * (1 - (1 - k) ** 2)));
      if (k < 1 && !finishing) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    requestAnimationFrame(() => el.classList.add(styles.isIn));
    cards.forEach((c, i) => at(FIRST_CARD + i * CARD_STEP, () => c.classList.add(styles.isOn)));

    const done = () => {
      if (countRef.current) countRef.current.textContent = "100";
      el.classList.add(styles.isDone);
      root.classList.remove("splash-on");
      window.dispatchEvent(new Event(SPLASH_DONE_EVENT));
      off();
      window.setTimeout(() => setActive(false), 700);
    };
    const open = () => {
      if (opened) return;
      opened = true;
      el.classList.add(styles.isOpen);
      at(80, () => el.classList.add(styles.isGrow));
      at(1250, done);
    };
    at(FIRST_CARD + cards.length * CARD_STEP + 250, open);

    const skip = (ev: Event) => {
      if (ev.cancelable) ev.preventDefault();
      ev.stopImmediatePropagation();
      if (finishing) return;
      finishing = true;
      timers.forEach(clearTimeout);
      cards.forEach((c) => c.classList.add(styles.isOn));
      open();
    };
    const evs = ["click", "keydown", "wheel", "touchstart"] as const;
    evs.forEach((n) => window.addEventListener(n, skip, { passive: false, capture: true }));
    function off() {
      evs.forEach((n) => window.removeEventListener(n, skip, { capture: true }));
    }

    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      off();
    };
  }, []);

  if (!active) return null;

  return (
    <div ref={ref} className={styles.splash} aria-hidden="true">
      <div className={styles.stack}>
        {CARDS.map((c) => (
          <Img
            key={c.id}
            id={c.id}
            alt=""
            sizes="22vw"
            priority
            data-card=""
            className={styles.card}
            style={{ ["--r" as string]: `${c.r}deg` }}
          />
        ))}
      </div>
      {/* Same srcset/sizes as the hero image: the browser picks the same file, so the hand-over shows no jump. */}
      <Img id="hero" alt="" sizes="100vw" priority className={styles.full} />
      <p className={styles.mark}>
        {LETTERS.map(([l, r], i) => (
          <span
            key={l}
            style={{
              ["--l" as string]: l / 1000,
              ["--w" as string]: (r - l) / 1000,
              ["--i" as string]: i,
            }}
          />
        ))}
      </p>
      <p className={styles.tag}>Дизайн интерьеров и ремонт · Уфа</p>
      <p className={styles.count}>
        <span ref={countRef}>0</span>
        <i>%</i>
      </p>
    </div>
  );
}
