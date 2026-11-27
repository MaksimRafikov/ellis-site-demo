"use client";

import { useEffect, useRef, useState } from "react";
import { Img } from "@/components/ui/Img";
import { principles } from "@/content/home";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import styles from "./Principles.module.css";

const { items } = principles;
const N = items.length;
/** Track lengths in viewport heights. */
const INTRO_VH = 80;
const STEP_VH = 85;
const TAIL_VH = 30;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Desktop: the section pins; a full-screen interior shrinks into the card,
 * then each scroll step switches the principle (image wipe + text swap).
 * Phone / tablet / reduced motion: a swipeable row of cards.
 */
export function Principles() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      setPinned(true);
      const stage = track.querySelector<HTMLElement>(`.${styles.stage}`)!;
      const intro = track.querySelector<HTMLElement>(`.${styles.intro}`)!;
      const introImg = intro.querySelector("img")!;
      const box = track.querySelector<HTMLElement>(`.${styles.media}`)!;
      const side = track.querySelector<HTMLElement>(`.${styles.side}`)!;
      const body = track.querySelector<HTMLElement>(`.${styles.body}`)!;

      const insets = () => {
        const s = stage.getBoundingClientRect();
        const b = box.getBoundingClientRect();
        return `inset(${b.top - s.top}px ${s.right - b.right}px ${s.bottom - b.bottom}px ${b.left - s.left}px round 12px)`;
      };

      const vh = () => window.innerHeight / 100;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: () => `+=${INTRO_VH * vh()}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      tl.fromTo(intro, { clipPath: "inset(0px 0px 0px 0px round 0px)" }, { clipPath: insets, ease: "power2.inOut", duration: 1 }, 0)
        .fromTo(introImg, { scale: 1.08 }, { scale: 1, ease: "power2.inOut", duration: 1 }, 0)
        .fromTo(side, { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, ease: "power2.out", duration: 0.45 }, 0.55)
        .fromTo(body, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, ease: "power2.out", duration: 0.35 }, 0.65)
        .set(intro, { autoAlpha: 0 }, 1);

      const steps = ScrollTrigger.create({
        trigger: track,
        start: () => `top+=${INTRO_VH * vh()} top`,
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => setActive(Math.min(N - 1, Math.floor(self.progress * N * 0.9999))),
        onLeaveBack: () => setActive(0),
      });

      return () => {
        steps.kill();
        tl.kill();
        setPinned(false);
      };
    });

    return () => mm.revert();
  }, []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    if (!pinned) {
      setActive(i);
      return;
    }
    const vh = window.innerHeight / 100;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const stepLen = (track.offsetHeight - window.innerHeight - INTRO_VH * vh) / N;
    window.scrollTo({ top: top + INTRO_VH * vh + stepLen * (i + 0.35), behavior: "smooth" });
  };

  return (
    <section className={styles.pr} id="principles" aria-labelledby="pr-title">
      <div
        ref={trackRef}
        className={[styles.track, pinned ? styles.isPinned : ""].join(" ")}
        style={{ ["--track" as string]: `${100 + INTRO_VH + N * STEP_VH + TAIL_VH}vh` }}
      >
        <div className={styles.stage}>
          <div className={["container", styles.layout].join(" ")}>
            <div className={styles.side}>
              <p className="eyebrow">{principles.eyebrow}</p>
              <h2 className={styles.title} id="pr-title">
                {principles.title}
              </h2>
              <p className="lead">{principles.lead}</p>
              <ol className={styles.list}>
                {items.map((p, i) => (
                  <li key={p.title}>
                    <button
                      type="button"
                      className={i === active ? styles.on : undefined}
                      aria-current={i === active ? "step" : undefined}
                      onClick={() => goTo(i)}
                    >
                      <span className={styles.n}>{pad(i + 1)}</span>
                      {p.title}
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            <article className={styles.card} aria-live="polite">
              <div className={styles.media}>
                {items.map((p, i) => (
                  <div
                    key={p.image}
                    className={[styles.frame, i <= active ? styles.shown : ""].join(" ")}
                    style={{ zIndex: i + 1 }}
                    aria-hidden={i !== active}
                  >
                    <Img id={p.image} alt={p.alt} sizes="(min-width: 1024px) 46vw, 100vw" />
                  </div>
                ))}
                <span className={styles.count} aria-hidden="true">
                  {pad(active + 1)} <i>/ {pad(N)}</i>
                </span>
              </div>
              <div className={styles.body}>
                {items.map((p, i) => (
                  <div key={p.title} className={[styles.text, i === active ? styles.textOn : ""].join(" ")} aria-hidden={i !== active}>
                    <p className={styles.meta}>
                      <span>{pad(i + 1)}</span>
                      {p.label}
                    </p>
                    <h3 className={styles.cardTitle}>{p.title}</h3>
                    <p className={styles.cardText}>{p.text}</p>
                  </div>
                ))}
                <div className={styles.progress} aria-hidden="true">
                  {items.map((p, i) => (
                    <i key={p.title} className={i <= active ? styles.progOn : undefined} />
                  ))}
                </div>
              </div>
            </article>
          </div>

          <div className={styles.intro} aria-hidden="true">
            <Img id={items[0].image} alt="" sizes="100vw" />
          </div>
        </div>
      </div>

      {/* Phone / tablet: swipeable cards */}
      <div className={styles.mob}>
        <div className="container">
          <p className="eyebrow" data-reveal="">
            {principles.eyebrow}
          </p>
          <h2 className={styles.title} data-reveal="">
            {principles.title}
          </h2>
          <p className="lead" data-reveal="">
            {principles.lead}
          </p>
        </div>
        <MobileCards />
      </div>
    </section>
  );
}

function MobileCards() {
  const railRef = useRef<HTMLOListElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const onScroll = () => {
      const card = rail.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.offsetWidth + parseFloat(getComputedStyle(rail).columnGap || "0");
      setCurrent(Math.max(0, Math.min(N - 1, Math.round(rail.scrollLeft / step))));
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => rail.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <ol ref={railRef} className={styles.rail} aria-label="Принципы работы">
        {items.map((p, i) => (
          <li key={p.title} className={styles.mCard}>
            <div className={styles.mMedia}>
              <Img id={p.image} alt={p.alt} sizes="85vw" />
              <span className={styles.mNum}>{pad(i + 1)}</span>
            </div>
            <p className={styles.meta}>
              <span>{pad(i + 1)}</span>
              {p.label}
            </p>
            <h3 className={styles.cardTitle}>{p.title}</h3>
            <p className={styles.cardText}>{p.text}</p>
          </li>
        ))}
      </ol>
      <div className={["container", styles.dots].join(" ")} aria-hidden="true">
        {items.map((p, i) => (
          <i key={p.title} className={i === current ? styles.dotOn : undefined} />
        ))}
      </div>
    </>
  );
}
