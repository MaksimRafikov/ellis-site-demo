import type { Metadata } from "next";
import { FinalCta } from "@/components/home/FinalCta";
import { Steps } from "@/components/home/Steps";
import { PageHero } from "@/components/page/PageHero";
import { ServiceRows } from "@/components/page/ServiceRows";
import { RequestButton } from "@/components/request/RequestButton";

export const metadata: Metadata = { title: "Услуги" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Услуги студии"
        eyebrow="Дизайн и ремонт"
        lead="Четыре направления работы — можно заказать одно или вести объект целиком в одной команде."
        image="pf-mustaya"
        imageAlt="Гостиная с арками — дизайн-проект на ул. Мустая Карима"
        crumbs={[{ label: "Услуги" }]}
      >
        <RequestButton>Обсудить проект</RequestButton>
      </PageHero>
      <ServiceRows />
      <Steps index="01" />
      <FinalCta index="02" />
    </>
  );
}
