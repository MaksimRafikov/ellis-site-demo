import Link from "next/link";
import { RequestButton } from "@/components/request/RequestButton";
import { Icon } from "@/components/ui/Icon";
import { Img } from "@/components/ui/Img";
import { services } from "@/content/home";
import styles from "./ServiceRows.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

export function ServiceRows() {
  return (
    <section className={styles.rows} aria-label="Список услуг">
      <div className="container">
        {services.map((s, i) => (
          <article key={s.slug} className={[styles.row, i % 2 ? styles.flip : ""].join(" ")} aria-labelledby={`svc-${s.slug}`}>
            <figure className={["reveal-media", styles.photo].join(" ")}>
              <div className={styles.drift} data-parallax="0.08">
                <Img id={s.image} alt={s.alt} sizes="(min-width: 900px) 55vw, 100vw" />
              </div>
            </figure>
            <div className={styles.copy}>
              <p className={styles.num} data-reveal="">
                {pad(i + 1)}
                <span>/ {pad(services.length)}</span>
              </p>
              <h2 className={styles.title} id={`svc-${s.slug}`} data-reveal="">
                <Link href={`/services/${s.slug}/`}>{s.title}</Link>
              </h2>
              <p className={styles.text} data-reveal="" style={{ ["--d" as string]: 100 }}>
                {s.text}
              </p>
              <ul className={styles.includes} data-reveal="" style={{ ["--d" as string]: 180 }}>
                {s.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className={styles.actions} data-reveal="" style={{ ["--d" as string]: 260 }}>
                <RequestButton className="btn btn-main btn-sm" service={s.title} view="form">
                  Оставить заявку
                </RequestButton>
                <Link className="btn btn-ghost btn-sm" href={`/services/${s.slug}/`}>
                  Подробнее
                  <Icon name="arrow-e" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
