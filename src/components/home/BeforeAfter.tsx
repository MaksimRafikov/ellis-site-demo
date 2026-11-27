"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { Img } from "@/components/ui/Img";
import { beforeAfter, type BeforeAfterPair } from "@/content/home";
import { CATALOG_URL } from "@/content/site";
import { SectionHead } from "./SectionHead";
import styles from "./BeforeAfter.module.css";

export function BeforeAfter({ index = "03" }: { index?: string }) {
  const [current, setCurrent] = useState(beforeAfter.pairs[0].id);
  return (
    <section className={styles.ba} id="before-after" aria-labelledby="ba-title">
      <div className={["container", styles.layout].join(" ")}>
        <div className={styles.side}>
          <SectionHead index={index} eyebrow={beforeAfter.eyebrow} id="ba-title" title={beforeAfter.title} lead={beforeAfter.text} />
          <div className={styles.tabs} role="tablist" aria-label="Помещение">
            {beforeAfter.pairs.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={current === p.id}
                className={current === p.id ? styles.tabOn : undefined}
                onClick={() => setCurrent(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className={styles.hint} data-reveal="">
            <Icon name="chevrons" />
            Потяните границу, чтобы сравнить
          </p>
          <a className={["link-line", styles.more].join(" ")} href={`${CATALOG_URL}${beforeAfter.href}`} target="_blank" rel="noopener" data-reveal="">
            Объект в каталоге
            <Icon name="arrow-ne" width={16} height={16} />
          </a>
        </div>
        <div className={styles.pairs}>
          {beforeAfter.pairs.map((p, i) => (
            <Compare key={p.id} pair={p} active={current === p.id} delay={i * 150} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Compare({ pair, active, delay }: { pair: BeforeAfterPair; active: boolean; delay: number }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const target = useRef(50);
  const shown = useRef(50);
  const dragging = useRef(false);
  const raf = useRef(0);
  const [value, setValue] = useState(50);

  const loop = () => {
    const d = target.current - shown.current;
    shown.current += Math.abs(d) < 0.05 ? d : d * 0.22;
    boxRef.current?.style.setProperty("--p", `${shown.current}%`);
    if (shown.current !== target.current) raf.current = requestAnimationFrame(loop);
    else raf.current = 0;
  };
  const go = (v: number) => {
    target.current = Math.max(0, Math.min(100, v));
    setValue(Math.round(target.current));
    if (!raf.current) raf.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let timers: number[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const seq: [number, number][] = [
          [delay + 500, 28],
          [delay + 1300, 70],
          [delay + 2100, 50],
        ];
        timers = seq.map(([t, v]) => window.setTimeout(() => !dragging.current && go(v), t));
      },
      { threshold: 0.5 },
    );
    io.observe(box);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fromEvent = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return ((e.clientX - r.left) / r.width) * 100;
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 4;
    const map: Record<string, number> = {
      ArrowLeft: target.current - step,
      ArrowRight: target.current + step,
      Home: 0,
      End: 100,
    };
    if (e.key in map) {
      e.preventDefault();
      go(map[e.key]);
    }
  };

  return (
    <figure className={[styles.pair, active ? styles.active : ""].join(" ")} data-reveal="" style={{ ["--d" as string]: delay }}>
      <div
        ref={boxRef}
        className={styles.compare}
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          go(fromEvent(e));
        }}
        onPointerMove={(e) => dragging.current && go(fromEvent(e))}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <Img id={pair.after} alt={`${pair.label} после ремонта`} sizes="(min-width: 1024px) 26vw, 90vw" draggable={false} />
        <div className={styles.before}>
          <Img id={pair.before} alt={`${pair.label} до ремонта`} sizes="(min-width: 1024px) 26vw, 90vw" draggable={false} />
        </div>
        <span className={[styles.label, styles.labelBefore].join(" ")}>До</span>
        <span className={[styles.label, styles.labelAfter].join(" ")}>После</span>
        <div
          className={styles.handle}
          role="slider"
          tabIndex={0}
          aria-label={`Сравнение «до / после»: ${pair.label}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          aria-valuetext={`${value}% — до ремонта`}
          onKeyDown={onKey}
        >
          <span className={styles.knob}>
            <Icon name="chevrons" />
          </span>
        </div>
      </div>
      <figcaption className={styles.caption}>{pair.label}</figcaption>
    </figure>
  );
}
