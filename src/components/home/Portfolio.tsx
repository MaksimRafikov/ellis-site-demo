"use client";

import { useState, type MouseEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { Img } from "@/components/ui/Img";
import { projectKindLabel, type Project } from "@/content/home";
import { CATALOG_URL } from "@/content/site";
import styles from "./Portfolio.module.css";

type PortfolioGridProps = {
  items: Project[];
  layout?: "bento" | "cards";
};

/**
 * Cards flip on hover to show the project specs. On touch screens the first
 * tap flips the card and the second one opens the project in the catalog.
 */
export function PortfolioGrid({ items, layout = "bento" }: PortfolioGridProps) {
  const [flipped, setFlipped] = useState<string | null>(null);

  const onClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const touch = window.matchMedia("(hover: none)").matches;
    if (touch && flipped !== id) {
      e.preventDefault();
      setFlipped(id);
    }
  };

  return (
    <ul className={[styles.grid, styles[layout]].join(" ")}>
      {items.map((p, i) => (
        <li key={p.id} className={styles.cell} data-reveal="" style={{ ["--d" as string]: i * 80 }}>
          <a
            className={[styles.flip, flipped === p.id ? styles.isFlipped : ""].join(" ")}
            href={`${CATALOG_URL}${p.href}`}
            target="_blank"
            rel="noopener"
            onClick={(e) => onClick(e, p.id)}
            aria-label={`${p.title}, ${p.area} м² — ${projectKindLabel[p.kind].toLowerCase()}. Открыть в каталоге`}
          >
            <span className={styles.front}>
              <Img
                id={p.image}
                alt={p.alt}
                sizes={i === 0 && layout === "bento" ? "(min-width: 1024px) 50vw, 90vw" : "(min-width: 1024px) 25vw, 80vw"}
              />
              <span className={styles.tag}>
                <i aria-hidden="true" />
                {projectKindLabel[p.kind]}
              </span>
              <span className={styles.caption}>
                <span className={styles.name}>{p.title}</span>
                <span className={styles.sub}>
                  {p.objectType} · {p.area} м²
                </span>
              </span>
              <span className={styles.arrow} aria-hidden="true">
                <Icon name="arrow-ne" />
              </span>
            </span>

            <span className={styles.back} aria-hidden="true">
              <span className={styles.backHead}>
                <span className={styles.backKind}>{projectKindLabel[p.kind]}</span>
                <span className={styles.backTitle}>{p.title}</span>
              </span>
              <span className={styles.specs}>
                <span>
                  <small>Площадь</small>
                  <b>{p.area} м²</b>
                </span>
                <span>
                  <small>Тип объекта</small>
                  <b>{p.objectType}</b>
                </span>
                <span>
                  <small>В каталоге</small>
                  <b>{p.extras.join(" · ")}</b>
                </span>
              </span>
              <span className={["btn btn-main btn-sm", styles.backBtn].join(" ")}>
                Смотреть проект
                <Icon name="arrow-ne" />
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
