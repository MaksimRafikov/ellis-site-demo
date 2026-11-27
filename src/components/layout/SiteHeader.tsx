"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useRequest } from "@/components/request/RequestProvider";
import { services } from "@/content/home";
import { nav, site } from "@/content/site";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const { open: openRequest } = useRequest();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!menuOpen) return;
    root.classList.add("is-locked");
    const first = menuRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && menuRef.current) {
        const items = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a, button"));
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.classList.remove("is-locked");
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isCurrent = (href: string) => href !== "/" && !href.includes("#") && pathname.startsWith(href);

  return (
    <>
      <header className={[styles.header, scrolled ? styles.scrolled : ""].join(" ")} data-header>
        <div className={styles.inner}>
          <Link href="/" className={styles.logo} aria-label="ELLIS — на главную">
            <span className="wordmark" />
          </Link>

          <nav className={styles.nav} aria-label="Основная навигация">
            <ul>
              {nav.map((item) =>
                item.href === "/services/" ? (
                  <li
                    key={item.href}
                    className={dropOpen ? styles.dropOpen : undefined}
                    onMouseEnter={() => setDropOpen(true)}
                    onMouseLeave={() => setDropOpen(false)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) setDropOpen(false);
                    }}
                  >
                    <Link href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      className={styles.dropToggle}
                      aria-expanded={dropOpen}
                      aria-controls="services-drop"
                      aria-label="Открыть список услуг"
                      onClick={() => setDropOpen((v) => !v)}
                    >
                      <svg viewBox="0 0 10 6" aria-hidden="true">
                        <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
                      </svg>
                    </button>
                    <div className={styles.drop} id="services-drop">
                      <ul>
                        {services.map((s, i) => (
                          <li key={s.slug}>
                            <Link href={`/services/${s.slug}/`} tabIndex={dropOpen ? 0 : -1} onClick={() => setDropOpen(false)}>
                              <span className={styles.dropN}>{String(i + 1).padStart(2, "0")}</span>
                              <span>
                                <b>{s.title}</b>
                                <small>{s.short}</small>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className={styles.actions}>
            <a className={styles.phone} href={site.phone.href}>
              {site.phone.display}
            </a>
            <span className={styles.msg}>
              <button
                type="button"
                className="icon-btn"
                aria-label="Написать в WhatsApp"
                onClick={() => openRequest({ view: "messenger" })}
              >
                <Icon name="whatsapp" />
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label="Написать в Telegram"
                onClick={() => openRequest({ view: "messenger" })}
              >
                <Icon name="telegram" />
              </button>
            </span>
            <button type="button" className={styles.cta} onClick={() => openRequest()}>
              Оставить заявку
            </button>
            <a className={["icon-btn", styles.phoneIco].join(" ")} href={site.phone.href} aria-label={`Позвонить ${site.phone.display}`}>
              <Icon name="phone" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className={styles.menuBtn}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className="visually-hidden">Открыть меню</span>
              <span className={styles.burger} aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        className={[styles.menu, menuOpen ? styles.menuOpen : ""].join(" ")}
        role="dialog"
        aria-modal="true"
        aria-label="Меню"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className={styles.menuTop}>
          <Link href="/" className={styles.logo} aria-label="ELLIS — на главную">
            <span className="wordmark" />
          </Link>
          <button
            type="button"
            className={styles.menuClose}
            onClick={() => {
              setMenuOpen(false);
              toggleRef.current?.focus();
            }}
          >
            <span className="visually-hidden">Закрыть меню</span>
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Мобильная навигация">
          <ul className={styles.menuLinks}>
            {nav.map((item, i) => (
              <li key={item.href} style={{ ["--i" as string]: i }}>
                <Link href={item.href} onClick={() => setMenuOpen(false)} aria-current={isCurrent(item.href) ? "page" : undefined}>
                  <span className={styles.menuN}>{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className={["btn btn-main", styles.menuCta].join(" ")}
          onClick={() => {
            setMenuOpen(false);
            openRequest();
          }}
        >
          Оставить заявку
          <Icon name="arrow-ne" />
        </button>
        <div className={styles.menuContacts}>
          <a href={site.phone.href}>{site.phone.display}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <p>{site.address}</p>
        </div>
      </div>
    </>
  );
}
