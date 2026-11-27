import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/home/FinalCta";
import { PortfolioGrid } from "@/components/home/Portfolio";
import { SectionHead } from "@/components/home/SectionHead";
import { Steps } from "@/components/home/Steps";
import { PageHero } from "@/components/page/PageHero";
import { RequestButton } from "@/components/request/RequestButton";
import { Icon } from "@/components/ui/Icon";
import { projects, services, type Project, type ServiceSlug } from "@/content/home";
import styles from "./service.module.css";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return { title: service?.title ?? "Услуга" };
}

function relatedProjects(slug: ServiceSlug): Project[] {
  switch (slug) {
    case "design":
      return projects.filter((p) => p.kind === "design").slice(0, 3);
    case "renovation":
      return projects.filter((p) => p.kind === "renovation").slice(0, 3);
    case "complex":
    case "extra":
      return projects.slice(0, 3);
    default: {
      const unreachable: never = slug;
      return unreachable;
    }
  }
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = services.findIndex((s) => s.slug === slug);
  if (index < 0) notFound();
  const service = services[index];
  const others = services.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero
        title={service.title}
        eyebrow={`Услуга ${pad(index + 1)} / ${pad(services.length)}`}
        lead={service.short}
        image={service.image}
        imageAlt={service.alt}
        crumbs={[{ label: "Услуги", href: "/services/" }, { label: service.title }]}
      >
        <RequestButton service={service.title} view="form">
          Оставить заявку
        </RequestButton>
      </PageHero>

      <section className={styles.intro} aria-labelledby="svc-about">
        <div className={["container", styles.introGrid].join(" ")}>
          <div>
            <p className="eyebrow" data-reveal="">
              Об услуге
            </p>
            <h2 className={styles.introTitle} id="svc-about" data-reveal="">
              {service.text}
            </h2>
          </div>
          <ol className={styles.includes}>
            {service.includes.map((item, i) => (
              <li key={item} data-reveal="" style={{ ["--d" as string]: i * 70 }}>
                <span>{pad(i + 1)}</span>
                <b>{item}</b>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.projects} aria-labelledby="svc-projects">
        <div className="container">
          <SectionHead index="01" eyebrow="Портфолио" id="svc-projects" title="Проекты по направлению" />
          <PortfolioGrid items={relatedProjects(service.slug)} layout="cards" />
        </div>
      </section>

      <Steps index="02" />

      <section className={styles.others} aria-label="Другие услуги">
        <div className="container">
          <ul className={styles.otherList}>
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`}>
                  <span>{s.title}</span>
                  <Icon name="arrow-e" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta index="03" />
    </>
  );
}
