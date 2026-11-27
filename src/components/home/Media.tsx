"use client";

import { useEffect, useRef, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { mediaSrc, videoSrc } from "@/lib/media";
import { media, type Reel } from "@/content/home";
import { SectionHead } from "./SectionHead";
import styles from "./Media.module.css";

/** Previews loop muted only while on screen; a click opens the clip with sound. */
export function Media({ index = "05" }: { index?: string }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [opened, setOpened] = useState<Reel | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const videos = Array.from(list.querySelectorAll("video"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            if (!v.src) v.src = v.dataset.src ?? "";
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        }
      },
      { threshold: 0.4 },
    );
    videos.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  return (
    <section className={styles.media} id="media" aria-labelledby="media-title">
      <div className="container">
        <SectionHead index={index} eyebrow={media.eyebrow} id="media-title" title={media.title} lead={media.lead} />

        <div className={styles.profile} data-reveal="">
          <span className={styles.avatar} aria-hidden="true">
            <span className="wordmark" />
          </span>
          <div className={styles.who}>
            <b>ELLIS</b>
            <span>Дизайн и ремонт · Уфа</span>
          </div>
          <p className={styles.placeholder}>Ссылки на соцсети появятся после согласования</p>
          <span className={["btn btn-ghost btn-sm", styles.all].join(" ")} aria-disabled="true">
            Все видео
            <Icon name="arrow-ne" />
          </span>
        </div>

        <ul ref={listRef} className={styles.list}>
          {media.reels.map((r, i) => (
            <li key={r.id} className={styles.item} data-reveal="" style={{ ["--d" as string]: i * 90 }}>
              <button
                type="button"
                className={styles.card}
                onClick={() => {
                  setOpened(r);
                  setIsOpen(true);
                }}
                aria-label={`Смотреть видео: ${r.title}, ${r.place}`}
              >
                <video
                  className={styles.video}
                  data-src={videoSrc(r.video)}
                  poster={mediaSrc(r.poster)}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                  tabIndex={-1}
                />
                <span className={styles.play} aria-hidden="true">
                  <Icon name="play" />
                </span>
                <span className={styles.meta}>
                  <span className={styles.title}>{r.title}</span>
                  <span className={styles.place}>
                    {r.place} · {r.duration}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={isOpen} onClose={() => setIsOpen(false)} labelledBy="reel-title" variant="media">
        {opened ? (
          <div className={styles.player}>
            <h2 className="visually-hidden" id="reel-title">
              {opened.title}, {opened.place}
            </h2>
            {isOpen ? (
              <video src={videoSrc(opened.video)} poster={mediaSrc(opened.poster)} controls autoPlay playsInline />
            ) : null}
          </div>
        ) : null}
      </Dialog>
    </section>
  );
}
