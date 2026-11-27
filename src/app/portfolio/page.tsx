import type { Metadata } from "next";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { FinalCta } from "@/components/home/FinalCta";
import { PageHero } from "@/components/page/PageHero";
import { PortfolioBrowser } from "@/components/page/PortfolioBrowser";
import { Icon } from "@/components/ui/Icon";
import { CATALOG_URL, catalogLinks } from "@/content/site";
import styles from "./portfolio.module.css";

export const metadata: Metadata = { title: "Портфолио" };

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        title="Портфолио"
        eyebrow="Избранные работы"
        lead="Несколько проектов для знакомства со стилем студии. Полные галереи, планировки и альбомы — в каталоге ELLIS."
        image="pf-8marta"
        imageAlt="Спальня со стеной из камня — коттедж в пос. 8 Марта"
        crumbs={[{ label: "Портфолио" }]}
        size="short"
      />
      <section className={styles.list} aria-label="Проекты">
        <div className="container">
          <PortfolioBrowser />
        </div>
      </section>

      <section className={styles.catalog} aria-labelledby="catalog-title">
        <div className={["container", styles.catalogInner].join(" ")}>
          <div>
            <p className="eyebrow" data-reveal="">
              Каталог ELLIS
            </p>
            <h2 className={styles.catalogTitle} id="catalog-title" data-reveal="">
              Все проекты с галереями, планировками и видео
            </h2>
          </div>
          <ul className={styles.catalogLinks} data-reveal="">
            {catalogLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener">
                  {l.label}
                  <Icon name="arrow-ne" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className={["container", styles.catalogNote].join(" ")}>
          Карточки проектов открываются в каталоге:{" "}
          <a className="link-line" href={CATALOG_URL} target="_blank" rel="noopener">
            ellis.show-me-design.ru
          </a>
        </p>
      </section>

      <BeforeAfter index="01" />
      <FinalCta index="02" />
    </>
  );
}
