"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { steps } from "@/content/home";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { SectionHead } from "./SectionHead";
import styles from "./Steps.module.css";

const STEP_MS = 5200;
const N = steps.items.length;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Line with dots: each stage holds STEP_MS while the fill creeps toward the
 * next dot. Autoplay runs only while the block is on screen and pauses on
 * hover/focus or by the pause button.
 */
export function Steps({ index = "04" }: { index?: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [userPlay, setUserPlay] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [progress, setProgress] = useState(0);

  const reduced = useReducedMotion();
  const playing = userPlay ?? !reduced;
  const running = playing && visible && !hovered;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    const start = performance.now() - progress * STEP_MS;
    const tick = (now: number) => {
      const k = (now - start) / STEP_MS;
      if (k >= 1) {
        setProgress(0);
        setActive((a) => (a + 1) % N);
        return;
      }
      setProgress(k);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // progress is read once at (re)start so a pause resumes where it stopped
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, active]);

  const select = useCallback((i: number) => {
    setActive((i + N) % N);
    setProgress(0);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    const dot = rail?.children[active] as HTMLElement | undefined;
    if (!rail || !dot || rail.scrollWidth <= rail.clientWidth) return;
    rail.scrollTo({ left: dot.offsetLeft - rail.clientWidth / 2 + dot.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  const fill = N > 1 ? ((active + (active < N - 1 ? progress : 0)) / (N - 1)) * 100 : 0;

  return (
    <section
      ref={rootRef}
      className={styles.steps}
      id="process"
      aria-labelledby="steps-title"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) setHovered(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHovered(false);
      }}
    >
      <div className="container">
        <SectionHead
          index={index}
          eyebrow={steps.eyebrow}
          id="steps-title"
          title={steps.title}
          lead={steps.lead}
          aside={
            <div className={styles.controls}>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setUserPlay(!playing)}
                aria-label={playing ? "Остановить автопросмотр" : "Запустить автопросмотр"}
              >
                <Icon name={playing ? "pause" : "play"} />
              </button>
              <button type="button" className="icon-btn" onClick={() => select(active - 1)} aria-label="Предыдущий этап">
                <Icon name="arrow-w" />
              </button>
              <button type="button" className="icon-btn" onClick={() => select(active + 1)} aria-label="Следующий этап">
                <Icon name="arrow-e" />
              </button>
            </div>
          }
        />

        <div className={styles.timeline} data-reveal="">
          <ol ref={railRef} className={styles.rail} role="tablist" aria-label="Этапы работы" style={{ ["--fill" as string]: `${fill}%` }}>
            <li className={styles.line} aria-hidden="true">
              <i />
            </li>
            {steps.items.map((s, i) => (
              <li key={s.title} className={styles.stop}>
                <button
                  type="button"
                  role="tab"
                  id={`step-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="step-panel"
                  className={[styles.dot, i === active ? styles.on : "", i < active ? styles.done : ""].join(" ")}
                  onClick={() => select(i)}
                >
                  <span className={styles.ring} aria-hidden="true" />
                  <span className={styles.stopN}>{pad(i + 1)}</span>
                  <span className={styles.stopT}>{s.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.panel} id="step-panel" role="tabpanel" aria-labelledby={`step-tab-${active}`} data-reveal="">
          <span className={styles.ghost} aria-hidden="true">
            {pad(active + 1)}
          </span>
          <div className={styles.panelInner} key={active}>
            <span className={styles.panelN}>{pad(active + 1)}</span>
            <div>
              <h3 className={styles.panelTitle}>{steps.items[active].title}</h3>
              <p className={styles.panelText}>{steps.items[active].text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
