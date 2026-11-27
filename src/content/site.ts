/**
 * Site-wide content. Everything marked TEMP is placeholder copy for the
 * approval stage — replace after the client signs off.
 */
export const CATALOG_URL = "https://ellis.show-me-design.ru";

export const site = {
  name: "ELLIS",
  tagline: "Дизайн интерьеров и ремонт квартир и домов в Уфе",
  city: "Уфа",
  phone: { display: "+7 (919) 152-72-35", href: "tel:+79191527235" },
  phoneAlt: { display: "+7 (917) 499-16-61", href: "tel:+79174991661" },
  email: "Ellis-studio@yandex.ru",
  /** TEMP: address for written requests from the catalog legal page; confirm the showroom address. */
  address: "г. Уфа, ул. Коммунистическая, 107, офис 3",
  /** TEMP: working hours are not confirmed. */
  hours: "Ежедневно, время уточняется",
  legal: "ИП Назин Дмитрий Витальевич · ИНН 027503239129 · ОГРНИП 322028000037078",
  privacyUrl: `${CATALOG_URL}/privacy/`,
} as const;

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Услуги", href: "/services/" },
  { label: "Портфолио", href: "/portfolio/" },
  { label: "О компании", href: "/about/" },
  { label: "Как мы работаем", href: "/#process" },
  { label: "Контакты", href: "/contacts/" },
];

export const catalogLinks: NavItem[] = [
  { label: "Дизайн-проекты", href: `${CATALOG_URL}/design/` },
  { label: "Реализованные ремонты", href: `${CATALOG_URL}/renovation/` },
  { label: "Весь каталог", href: `${CATALOG_URL}/` },
];

/** TEMP: social accounts are not provided yet — links stay inert. */
export const socials: NavItem[] = [
  { label: "Telegram", href: "#" },
  { label: "ВКонтакте", href: "#" },
  { label: "YouTube", href: "#" },
];
