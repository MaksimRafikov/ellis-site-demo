import Link from "next/link";
import { RequestButton } from "@/components/request/RequestButton";
import { catalogLinks, nav, site, socials } from "@/content/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <span className={["wordmark", styles.ghost].join(" ")} aria-hidden="true" />
      <div className={["container", styles.grid].join(" ")}>
        <div className={styles.lead}>
          <Link href="/" className={styles.logo} aria-label="ELLIS — на главную">
            <span className="wordmark" />
          </Link>
          <p className={styles.about}>
            Дизайн интерьеров и ремонт квартир и домов в Уфе — от концепции до готового интерьера.
          </p>
          <RequestButton className="btn btn-light btn-sm">Обсудить проект</RequestButton>
        </div>

        <nav className={styles.col} aria-label="Разделы сайта">
          <p className={styles.h}>Разделы</p>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <Link className="link-line" href={n.href}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <p className={styles.h}>Контакты</p>
          <ul>
            <li>
              <a className="link-line" href={site.phone.href}>
                {site.phone.display}
              </a>
            </li>
            <li>
              <a className="link-line" href={site.phoneAlt.href}>
                {site.phoneAlt.display}
              </a>
            </li>
            <li>
              <a className="link-line" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li className={styles.small}>{site.address}</li>
          </ul>
        </div>

        <div className={styles.col}>
          <p className={styles.h}>Каталог работ</p>
          <ul>
            {catalogLinks.map((n) => (
              <li key={n.href}>
                <a className="link-line" href={n.href}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <p className={[styles.h, styles.hGap].join(" ")}>Соцсети</p>
          <ul className={styles.socials}>
            {socials.map((n) => (
              <li key={n.label}>
                <a href={n.href} aria-disabled="true" title="Ссылка появится после согласования">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={["container", styles.bottom].join(" ")}>
        <p>© 2026 ELLIS · {site.legal}</p>
        <p className={styles.bottomLinks}>
          <a className="link-line" href={site.privacyUrl}>
            Политика конфиденциальности
          </a>
          <span>Демонстрационная версия сайта</span>
        </p>
      </div>
    </footer>
  );
}
