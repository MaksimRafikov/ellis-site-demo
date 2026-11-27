import type { MediaId } from "@/lib/media";

/* All copy below is TEMP (approval-stage placeholders) unless noted. */

export const hero = {
  kicker: "Студия ELLIS · Уфа",
  titleLines: ["Дизайн интерьеров и ремонт", "квартир и домов в Уфе"],
  sub: "От концепции до готового интерьера",
  image: "hero" as MediaId,
  imageAlt: "Светлая гостиная с панорамными окнами — дизайн-проект ELLIS, ЖК Новатор",
};

export type Stat = {
  value: string;
  unit?: string;
  label: string;
  /** Not confirmed by the client — rendered with a «временно» mark. */
  placeholder?: boolean;
};

export const stats: Stat[] = [
  { value: "00", unit: "лет", label: "опыта в дизайне и ремонте", placeholder: true },
  // From the client's own catalog banner («750+ реализованных проектов»).
  { value: "750", unit: "+", label: "реализованных проектов" },
  { value: "00 000", unit: "м²", label: "общая площадь объектов", placeholder: true },
  { value: "0", unit: "года", label: "гарантии на работы", placeholder: true },
];

export const founder = {
  eyebrow: "Основатель компании",
  name: "Дмитрий Назин",
  role: "Основатель и руководитель ELLIS",
  image: "founder" as MediaId,
  imageAlt: "Дмитрий Назин, основатель компании ELLIS",
  story: [
    "ELLIS — команда дизайнеров и строителей, которая ведёт объект от первой встречи до передачи ключей.",
    "Один ответственный за проект: дизайн, смета и ремонт согласуются внутри одной команды, а не между подрядчиками.",
    "Каждое решение в проекте проверяется на реализуемость ещё на этапе чертежей.",
    "Лично отвечаю за результат на каждом объекте.",
  ],
};

export type Principle = {
  title: string;
  label: string;
  text: string;
  image: MediaId;
  alt: string;
};

export const principles = {
  eyebrow: "Принципы работы",
  title: "Пять принципов, на которых держится каждый проект",
  lead: "Короткий список того, что остаётся неизменным на любом объекте — от студии до загородного дома.",
  items: [
    {
      title: "Индивидуальный подход",
      label: "Задача",
      text: "Интерьер начинается с образа жизни семьи: сценарии, привычки, хранение. Планировку собираем под вас, а не под шаблон.",
      image: "pr-1",
      alt: "Гостиная с тёмным диваном — ЖК Красинский",
    },
    {
      title: "Дизайн и реализация",
      label: "Одна команда",
      text: "Дизайнер и прораб работают в связке: проект сразу готовят к стройке, а на объекте сохраняют замысел до деталей.",
      image: "pr-2",
      alt: "Реализованная гостиная с арками — ул. Мустая Карима",
    },
    {
      title: "Прозрачность процессов",
      label: "Этапы",
      text: "Понятная смета, график работ и регулярные отчёты с объекта. Вы видите, что сделано и что будет дальше.",
      image: "pr-3",
      alt: "Обеденная зона после ремонта — ЖК Идель Тауэр",
    },
    {
      title: "Контроль качества",
      label: "Приёмка",
      text: "Каждый этап принимаем по чек-листу: скрытые работы фиксируем до закрытия, чистовую отделку — до передачи.",
      image: "pr-4",
      alt: "Готовая кухня-столовая — ЖК Тихая роща",
    },
    {
      title: "Внимание к деталям",
      label: "Финиш",
      text: "Примыкания, свет, фурнитура и раскладка плитки решаются заранее — поэтому интерьер выглядит собранным.",
      image: "pr-5",
      alt: "Санузел с круглым зеркалом — ЖК Символ",
    },
  ] satisfies Principle[],
};

export const midCta = {
  title: "Обсудим ваш будущий интерьер",
  text: "Расскажите об объекте — подготовим предложение по дизайну и ремонту.",
  button: "Оставить заявку",
};

export type ServiceSlug = "design" | "renovation" | "complex" | "extra";

export type Service = {
  slug: ServiceSlug;
  title: string;
  short: string;
  text: string;
  image: MediaId;
  alt: string;
  includes: string[];
};

export const services: Service[] = [
  {
    slug: "design",
    title: "Дизайн интерьеров",
    short: "Концепция, планировка, визуализации и рабочие чертежи.",
    text: "Разрабатываем дизайн-проекты квартир и домов: от планировочного решения до полного комплекта чертежей для строителей.",
    image: "svc-design",
    alt: "Кухня-столовая в тёмном дереве — дизайн-проект ЖК Красинский",
    includes: ["Обмерный план", "Планировочные решения", "3D-визуализации", "Рабочие чертежи", "Ведомости материалов"],
  },
  {
    slug: "renovation",
    title: "Ремонт под ключ",
    short: "Черновые и чистовые работы, инженерия, отделка.",
    text: "Выполняем ремонт по готовому проекту: инженерные системы, черновые и чистовые работы, монтаж и уборка.",
    image: "svc-renovation",
    alt: "Гостиная после ремонта — ЖК Идель Тауэр",
    includes: ["Демонтаж и подготовка", "Электрика и сантехника", "Черновая отделка", "Чистовая отделка", "Финальная уборка"],
  },
  {
    slug: "complex",
    title: "Комплексная реализация",
    short: "Дизайн и ремонт в одной команде, один договор.",
    text: "Ведём объект целиком: проект, смета, ремонт и комплектация в одном графике и с одним ответственным.",
    image: "svc-complex",
    alt: "Гостиная-столовая — дизайн-проект ЖК Уфимский Кремль",
    includes: ["Дизайн-проект", "Смета и график", "Ремонт под ключ", "Комплектация", "Авторский надзор"],
  },
  {
    slug: "extra",
    title: "Дополнительные услуги",
    short: "Комплектация, надзор, декорирование.",
    text: "Отдельные услуги для тех, у кого уже есть проект или подрядчик: подбор материалов, мебели и контроль на объекте.",
    image: "svc-extra",
    alt: "Спальня с текстилем — дизайн-проект ЖК Венский лес",
    includes: ["Комплектация", "Авторский надзор", "Подбор мебели и света", "Декорирование", "Консультации"],
  },
];

export type ProjectKind = "design" | "renovation";

export type Project = {
  id: string;
  title: string;
  kind: ProjectKind;
  objectType: "Квартира" | "Дом";
  area: number;
  /** Materials that really exist for this case in the catalog. */
  extras: string[];
  image: MediaId;
  alt: string;
  /** Path on the catalog site. */
  href: string;
};

/** Facts (area, type, materials) mirror `Каталог Ellis/web/src/data/cases.ts`. */
export const projects: Project[] = [
  {
    id: "mustaya-karima-115",
    title: "ул. Мустая Карима",
    kind: "design",
    objectType: "Квартира",
    area: 115,
    extras: ["Планировка", "Есть реализация"],
    image: "pf-mustaya",
    alt: "Гостиная с арками — дизайн-проект на ул. Мустая Карима",
    href: "/design/mustaya-karima-115/",
  },
  {
    id: "remont-tikhaya-roshcha",
    title: "ЖК Тихая роща",
    kind: "renovation",
    objectType: "Квартира",
    area: 100,
    extras: ["Фотоотчёт", "Видеообзор"],
    image: "pf-tikhaya",
    alt: "Гостиная после ремонта — ЖК Тихая роща",
    href: "/renovation/remont-tikhaya-roshcha/",
  },
  {
    id: "ufimsky-kreml-100",
    title: "ЖК Уфимский Кремль",
    kind: "design",
    objectType: "Квартира",
    area: 100,
    extras: ["Планировка", "Альбом PDF"],
    image: "pf-kreml",
    alt: "Интерьер — дизайн-проект ЖК Уфимский Кремль",
    href: "/design/ufimsky-kreml-100/",
  },
  {
    id: "pos-8-marta-185",
    title: "Коттедж в пос. 8 Марта",
    kind: "design",
    objectType: "Дом",
    area: 185,
    extras: ["Планировка", "Альбом PDF"],
    image: "pf-8marta",
    alt: "Спальня со стеной из камня — коттедж в пос. 8 Марта",
    href: "/design/pos-8-marta-185/",
  },
  {
    id: "remont-aristokrat-120",
    title: "ЖК Аристократ",
    kind: "renovation",
    objectType: "Квартира",
    area: 120,
    extras: ["Фотоотчёт"],
    image: "pf-aristokrat",
    alt: "Интерьер после ремонта — ЖК Аристократ",
    href: "/renovation/remont-aristokrat-120/",
  },
  {
    id: "krasinsky-75",
    title: "ЖК Красинский",
    kind: "design",
    objectType: "Квартира",
    area: 75,
    extras: ["Планировка", "Альбом PDF"],
    image: "pf-krasinsky",
    alt: "Спальня в графитовых тонах — ЖК Красинский",
    href: "/design/krasinsky-75/",
  },
];

export const projectKindLabel: Record<ProjectKind, string> = {
  design: "Дизайн-проект",
  renovation: "Реализованный объект",
};

export type BeforeAfterPair = { id: string; label: string; before: MediaId; after: MediaId };

export const beforeAfter = {
  eyebrow: "Реализация",
  title: "Было — стало",
  text: "Ремонт квартиры на ул. Свердлова, 100 м². Кадры из видеообзора объекта: один ракурс до начала работ и после.",
  href: "/renovation/remont-sverdlova-100/",
  pairs: [
    { id: "tv", label: "ТВ-зона в гостиной", before: "ba-tv-before", after: "ba-tv-after" },
    { id: "bath", label: "Санузел", before: "ba-bath-before", after: "ba-bath-after" },
  ] satisfies BeforeAfterPair[],
};

export const steps = {
  eyebrow: "Как мы работаем",
  title: "От первого звонка до готового интерьера",
  lead: "Восемь этапов, на каждом из которых понятно, что происходит с проектом и что вы получаете.",
  items: [
    { title: "Знакомство", text: "Созваниваемся или встречаемся, узнаём об объекте и ваших ожиданиях, договариваемся о выезде на замер." },
    { title: "Обсуждение задачи", text: "Разбираем сценарии жизни, состав семьи, хранение и бюджет. Фиксируем техническое задание." },
    { title: "Разработка концепции", text: "Готовим планировочные решения и стилистику, показываем референсы и первые визуализации." },
    { title: "Согласование проекта", text: "Дорабатываем детали, утверждаем визуализации и выпускаем рабочие чертежи для стройки." },
    { title: "Подготовка сметы", text: "Считаем работы и материалы по проекту, составляем график и согласуем порядок оплаты." },
    { title: "Реализация", text: "Ведём ремонт по графику: инженерия, черновые и чистовые работы, регулярные фотоотчёты." },
    { title: "Контроль качества", text: "Принимаем каждый этап по чек-листу, скрытые работы фиксируем до закрытия." },
    { title: "Передача объекта", text: "Проводим финальную уборку, вместе проходим объект и передаём ключи и документацию." },
  ],
};

export type Reel = { id: string; title: string; place: string; duration: string; poster: MediaId; video: string };

export const media = {
  eyebrow: "Медиа",
  title: "Объекты на видео",
  lead: "Обзоры готовых интерьеров и процесс работ. Раздел для будущих роликов и экспертного контента студии.",
  // Durations measured from the files (ffprobe).
  reels: [
    { id: "venskiy", title: "Обзор ремонта", place: "ЖК Венский лес", duration: "0:18", poster: "reel-venskiy", video: "reel-venskiy" },
    { id: "sofyi", title: "Обзор ремонта", place: "ул. Софьи Перовской", duration: "0:20", poster: "reel-sofyi", video: "reel-sofyi" },
    { id: "tau54", title: "Обзор ремонта", place: "ЖК Тау Хаус", duration: "0:27", poster: "reel-tau54", video: "reel-tau54" },
    { id: "mendeleeva", title: "До и после", place: "ул. Менделеева", duration: "0:19", poster: "reel-mendeleeva", video: "reel-mendeleeva" },
  ] satisfies Reel[],
};

export const finalCta = {
  eyebrow: "Обсудим ваш объект",
  title: "Давайте создадим ваш интерьер",
  text: "Оставьте заявку — менеджер уточнит детали и предложит формат работы под ваш объект.",
  button: "Обсудить проект",
  image: "ask" as MediaId,
  imageAlt: "Гостиная с обеденной зоной — дизайн-проект «Центральный парк»",
  caption: "Дизайн-проект · Центральный парк",
};
