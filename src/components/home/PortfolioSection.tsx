import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { projects } from "@/content/home";
import { CATALOG_URL } from "@/content/site";
import { PortfolioGrid } from "./Portfolio";
import { SectionHead } from "./SectionHead";
import styles from "./PortfolioSection.module.css";

export function PortfolioSection({ index = "02" }: { index?: string }) {
  return (
    <section className={styles.section} id="portfolio" aria-labelledby="portfolio-title">
      <div className="container">
        <SectionHead
          index={index}
          eyebrow="Портфолио"
          id="portfolio-title"
          title="Избранные проекты"
          aside={
            <a className="btn btn-ghost btn-sm" href={`${CATALOG_URL}/`} target="_blank" rel="noopener">
              Каталог ELLIS
              <Icon name="arrow-ne" />
            </a>
          }
        />
        <PortfolioGrid items={projects.slice(0, 5)} />
        <div className={styles.more} data-reveal="">
          <Link className="btn btn-light btn-sm" href="/portfolio/">
            Смотреть больше работ
            <Icon name="arrow-e" />
          </Link>
        </div>
      </div>
    </section>
  );
}
