import Link from "next/link";
import type { ReactNode } from "react";
import { Img } from "@/components/ui/Img";
import { SplitText } from "@/components/ui/SplitText";
import type { MediaId } from "@/lib/media";
import styles from "./PageHero.module.css";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  title: string;
  eyebrow?: string;
  lead?: string;
  image: MediaId;
  imageAlt: string;
  crumbs: Crumb[];
  size?: "tall" | "short";
  children?: ReactNode;
};

/** Inner-page first screen: full-bleed interior, breadcrumbs, split title. */
export function PageHero({ title, eyebrow, lead, image, imageAlt, crumbs, size = "tall", children }: PageHeroProps) {
  return (
    <section className={[styles.hero, styles[size]].join(" ")} aria-labelledby="page-title">
      <div className={styles.media}>
        <div className={styles.drift} data-parallax="0.12">
          <Img id={image} alt={imageAlt} sizes="100vw" priority />
        </div>
      </div>
      <div className={["container", styles.inner].join(" ")}>
        <nav aria-label="Хлебные крошки" className={styles.crumbs} data-reveal="">
          <ol>
            <li>
              <Link href="/">Главная</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
            ))}
          </ol>
        </nav>
        {eyebrow ? (
          <p className="eyebrow" data-reveal="" style={{ ["--d" as string]: 100 }}>
            {eyebrow}
          </p>
        ) : null}
        <SplitText as="h1" id="page-title" lines={[title]} className={styles.title} delay={150} />
        {lead ? (
          <p className={styles.lead} data-reveal="" style={{ ["--d" as string]: 400 }}>
            {lead}
          </p>
        ) : null}
        {children ? (
          <div className={styles.extra} data-reveal="" style={{ ["--d" as string]: 550 }}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
