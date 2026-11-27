"use client";

import { useEffect, useRef } from "react";
import { RequestButton } from "@/components/request/RequestButton";
import { SPLASH_DONE_EVENT } from "@/components/layout/Splash";
import { Icon } from "@/components/ui/Icon";
import { Img } from "@/components/ui/Img";
import { SplitText } from "@/components/ui/SplitText";
import { hero, stats } from "@/content/home";
import { gsap } from "@/lib/gsap";
import { Drum } from "./Drum";
import styles from "./Hero.module.css";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const withSplash = root.classList.contains("splash-on");
    if (withSplash) el.classList.add(styles.afterSplash);

    const start = () => requestAnimationFrame(() => el.classList.add(styles.isIn, "is-in"));
    if (withSplash) window.addEventListener(SPLASH_DONE_EVENT, start, { once: true });
    else start();

    const ctx = gsap.context(() => {
      if (reduced) return;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
      tl.to(`.${styles.media}`, { yPercent: 18, ease: "none" }, 0)
        .to(`.${styles.ui}`, { yPercent: -12, opacity: 0.1, ease: "none" }, 0)
        .to(`.${styles.dock}`, { opacity: 0, ease: "none", duration: 0.6 }, 0);
    }, el);

    return () => {
      window.removeEventListener(SPLASH_DONE_EVENT, start);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={ref} className={styles.hero} aria-label="Первый экран" data-reveal-manual>
      <div className={styles.media}>
        <Img id={hero.image} alt={hero.imageAlt} priority sizes="100vw" className={styles.img} />
      </div>
      <div className={styles.ui}>
        <p className={styles.kicker}>{hero.kicker}</p>
        <SplitText
          as="h1"
          lines={hero.titleLines}
          className={styles.title}
          lineClassNames={["", styles.l2]}
          trigger="parent"
          delay={120}
        />
        <p className={styles.sub}>{hero.sub}</p>
        <div className={styles.acts}>
          <RequestButton>Обсудить проект</RequestButton>
          <a className="btn btn-ghost" href="#portfolio">
            Смотреть портфолио
            <Icon name="arrow-e" />
          </a>
        </div>
      </div>
      <div className={styles.dock}>
        {/* Phones: the set is repeated once and the ribbon scrolls by half its width. */}
        <div className={styles.ticker}>
          <StatList />
          <StatList duplicate />
        </div>
        <p className={styles.note}>* временные значения — уточняются</p>
      </div>
    </section>
  );
}

function StatList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <dl className={[styles.stats, duplicate ? styles.dup : ""].join(" ")} aria-hidden={duplicate || undefined}>
      {stats.map((s, i) => (
        <div key={s.label} className={styles.stat} style={{ ["--i" as string]: i }}>
          <dt>{s.label}</dt>
          <dd>
            <Drum value={s.value} index={i} />
            {s.unit ? <span className={styles.unit}>{s.unit}</span> : null}
            {s.placeholder ? (
              <sup className={styles.tmp} title="Временное значение — уточняется">
                *
              </sup>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}
