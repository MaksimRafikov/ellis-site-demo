"use client";

import Link from "next/link";
import { useState } from "react";
import { RequestButton } from "@/components/request/RequestButton";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { Img } from "@/components/ui/Img";
import { services, type Service } from "@/content/home";
import { SectionHead } from "./SectionHead";
import styles from "./Services.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

export function Services({ index = "01" }: { index?: string }) {
  const [opened, setOpened] = useState<Service | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className={styles.services} id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHead
          index={index}
          eyebrow="Услуги"
          id="services-title"
          title="Наши услуги"
          aside={
            <Link className="btn btn-ghost btn-sm" href="/services/">
              Все услуги
              <Icon name="arrow-e" />
            </Link>
          }
        />
        <ul className={styles.grid}>
          {services.map((s, i) => (
            <li key={s.slug} className={styles.card} data-reveal="" style={{ ["--d" as string]: i * 90 }}>
              <div className={styles.media}>
                <Img id={s.image} alt={s.alt} sizes="(min-width: 1100px) 25vw, (min-width: 640px) 50vw, 100vw" />
                <span className={styles.num}>{pad(i + 1)}</span>
                <button
                  type="button"
                  className={styles.chip}
                  onClick={() => {
                    setOpened(s);
                    setIsOpen(true);
                  }}
                >
                  Что входит
                  <Icon name="plus" />
                </button>
              </div>
              <div className={styles.body}>
                <h3 className={styles.title}>
                  <Link href={`/services/${s.slug}/`}>{s.title}</Link>
                </h3>
                <p className={styles.text}>{s.text}</p>
                <div className={styles.actions}>
                  <RequestButton className="btn btn-main btn-sm" service={s.title} view="form">
                    Оставить заявку
                  </RequestButton>
                  <Link className={["link-line", styles.more].join(" ")} href={`/services/${s.slug}/`}>
                    Подробнее
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={isOpen} onClose={() => setIsOpen(false)} labelledBy="svc-dialog-title" className={styles.dialog}>
        {opened ? (
          <div>
            <div className={styles.detailMedia}>
              <Img id={opened.image} alt="" sizes="30rem" />
            </div>
            <p className="eyebrow">Что входит</p>
            <h2 className={styles.detailTitle} id="svc-dialog-title">
              {opened.title}
            </h2>
            <ol className={styles.includes}>
              {opened.includes.map((item, i) => (
                <li key={item} style={{ ["--i" as string]: i }}>
                  <span>{pad(i + 1)}</span>
                  {item}
                </li>
              ))}
            </ol>
            <div className={styles.detailActions}>
              <Link className="btn btn-ghost btn-sm" href={`/services/${opened.slug}/`} onClick={() => setIsOpen(false)}>
                Подробнее об услуге
              </Link>
            </div>
          </div>
        ) : null}
      </Dialog>
    </section>
  );
}
