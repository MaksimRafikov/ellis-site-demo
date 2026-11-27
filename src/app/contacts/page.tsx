import type { Metadata } from "next";
import { PageHero } from "@/components/page/PageHero";
import { RequestForm } from "@/components/request/RequestForm";
import { Icon } from "@/components/ui/Icon";
import { Img } from "@/components/ui/Img";
import { site } from "@/content/site";
import styles from "./contacts.module.css";

export const metadata: Metadata = { title: "Контакты" };

export default function ContactsPage() {
  return (
    <>
      <PageHero
        title="Контакты"
        eyebrow="Связаться с ELLIS"
        lead="Позвоните, напишите или оставьте заявку — менеджер ответит и уточнит детали проекта."
        image="pr-4"
        imageAlt="Кухня-столовая после ремонта — ЖК Тихая роща"
        crumbs={[{ label: "Контакты" }]}
        size="short"
      />
      <section className={styles.section} aria-label="Контактная информация и форма">
        <div className={["container", styles.grid].join(" ")}>
          <div className={styles.info}>
            <ul className={styles.list}>
              <li data-reveal="">
                <span className={styles.label}>
                  <Icon name="phone" />
                  Телефон
                </span>
                <a className={styles.big} href={site.phone.href}>
                  {site.phone.display}
                </a>
                <a className={styles.small} href={site.phoneAlt.href}>
                  {site.phoneAlt.display}
                </a>
              </li>
              <li data-reveal="" style={{ ["--d" as string]: 80 }}>
                <span className={styles.label}>
                  <Icon name="mail" />
                  Почта
                </span>
                <a className={styles.big} href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              <li data-reveal="" style={{ ["--d" as string]: 160 }}>
                <span className={styles.label}>
                  <Icon name="pin" />
                  Адрес
                </span>
                <p className={styles.big}>{site.address}</p>
                <p className={styles.small}>{site.hours}</p>
              </li>
            </ul>
            <figure className={["reveal-media", styles.photo].join(" ")}>
              <Img id="pr-3" alt="Обеденная зона после ремонта — ЖК Идель Тауэр" sizes="(min-width: 900px) 40vw, 100vw" />
              <figcaption>Место для карты или фото офиса</figcaption>
            </figure>
          </div>
          <div className={styles.formCard} data-reveal="">
            <p className="eyebrow">Заявка</p>
            <h2 className={styles.formTitle}>Расскажите о вашем объекте</h2>
            <p className={styles.demo}>Демо-режим: форма проверяет поля, но ничего не отправляет и не сохраняет.</p>
            <RequestForm />
          </div>
        </div>
      </section>
    </>
  );
}
