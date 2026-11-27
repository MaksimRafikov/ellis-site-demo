import type { Metadata } from "next";
import { Drum } from "@/components/home/Drum";
import { FinalCta } from "@/components/home/FinalCta";
import { Founder } from "@/components/home/Founder";
import { Principles } from "@/components/home/Principles";
import { SectionHead } from "@/components/home/SectionHead";
import { PageHero } from "@/components/page/PageHero";
import { Img } from "@/components/ui/Img";
import { stats } from "@/content/home";
import type { MediaId } from "@/lib/media";
import styles from "./about.module.css";

export const metadata: Metadata = { title: "О компании" };

const gallery: { id: MediaId; caption: string }[] = [
  { id: "pr-2", caption: "Реализация · ул. Мустая Карима" },
  { id: "about-2", caption: "Ремонт · ЖК Тихая роща" },
  { id: "svc-extra", caption: "Дизайн-проект · ЖК Венский лес" },
  { id: "pr-5", caption: "Дизайн-проект · ЖК Символ" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Студия ELLIS"
        eyebrow="О компании"
        lead="Дизайн интерьеров и ремонт в Уфе. Ведём объект от первой встречи до передачи ключей."
        image="about-1"
        imageAlt="Классическая гостиная — дизайн-проект на ул. Мустая Карима"
        crumbs={[{ label: "О компании" }]}
      />

      <section className={styles.facts} aria-label="Компания в цифрах">
        <div className="container">
          <dl className={styles.stats} data-reveal="">
            {stats.map((s, i) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>
                  <Drum value={s.value} index={i} />
                  {s.unit ? <span>{s.unit}</span> : null}
                  {s.placeholder ? <sup title="Временное значение — уточняется">*</sup> : null}
                </dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>* временные значения — уточняются</p>
        </div>
      </section>

      <Founder withLink={false} />
      <Principles />

      <section className={styles.gallery} aria-labelledby="about-gallery">
        <div className="container">
          <SectionHead index="01" eyebrow="Интерьеры" id="about-gallery" title="Как выглядят наши объекты" />
        </div>
        <ul className={styles.strip}>
          {gallery.map((g, i) => (
            <li key={g.id} className={i % 2 ? styles.low : undefined}>
              <figure className="reveal-media">
                <Img id={g.id} alt={g.caption} sizes="(min-width: 900px) 30vw, 80vw" />
              </figure>
              <p>{g.caption}</p>
            </li>
          ))}
        </ul>
      </section>

      <FinalCta index="02" />
    </>
  );
}
