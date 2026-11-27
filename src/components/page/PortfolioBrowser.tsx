"use client";

import { useState } from "react";
import { PortfolioGrid } from "@/components/home/Portfolio";
import { projects, type ProjectKind } from "@/content/home";
import styles from "./PortfolioBrowser.module.css";

type Filter = "all" | ProjectKind;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "design", label: "Дизайн-проекты" },
  { id: "renovation", label: "Реализованные объекты" },
];

export function PortfolioBrowser() {
  const [filter, setFilter] = useState<Filter>("all");
  const items = filter === "all" ? projects : projects.filter((p) => p.kind === filter);

  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label="Тип проекта">
        {FILTERS.map((f) => {
          const count = f.id === "all" ? projects.length : projects.filter((p) => p.kind === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={filter === f.id ? styles.on : undefined}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
              <sup>{count}</sup>
            </button>
          );
        })}
      </div>
      <div key={filter} className={styles.fade}>
        <PortfolioGrid items={items} layout="cards" />
      </div>
    </>
  );
}
