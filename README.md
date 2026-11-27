# ELLIS — демонстрационный сайт

Интерактивный прототип корпоративного сайта ELLIS (дизайн интерьеров и ремонт, Уфа) для согласования с заказчиком. Отдельный проект: каталог `ellis.show-me-design.ru` не затрагивается, карточки проектов ведут в него.

- Демо: https://maksimrafikov.github.io/ellis-site-demo/ (закрыто от индексации: `noindex` + `robots.txt`)
- Стек: Next.js 16 (App Router, статический экспорт), React 19, TypeScript, CSS Modules, GSAP + ScrollTrigger
- Шрифт: Onest (подключается и хостится через `next/font` при сборке)

## Запуск

```bash
npm install
npm run dev            # http://localhost:3000
npm run lint
npm run build          # статическая сборка в out/
```

Сборка под подпапку (как на GitHub Pages):

```powershell
$env:NEXT_PUBLIC_BASE_PATH = "/ellis-site-demo"; npm run build
```

Для размещения в корне домена переменную не задавайте. Папку `out/` можно залить на любой статический хостинг.

## Где что менять

| Что | Файл |
| --- | --- |
| Цвета, шрифт, размеры, отступы, кнопки | `src/app/globals.css` (блок `:root`) |
| Тексты главной, услуги, проекты, этапы, видео | `src/content/home.ts` |
| Телефоны, почта, адрес, меню, соцсети, ссылки на каталог | `src/content/site.ts` |
| Фотографии | `scripts/assets.manifest.mjs` → `npm run assets` |
| Секции главной и их порядок | `src/app/page.tsx` |
| Внутренние страницы | `src/app/{services,about,portfolio,contacts}/` |

Временные материалы помечены `TEMP` в `src/content/*.ts`. Цифры без подтверждения рендерятся со звёздочкой «временное значение».

### Фотографии

Все изображения берутся из каталога ELLIS (`../Каталог Ellis/web/public`). В `scripts/assets.manifest.mjs` у каждого кадра указан `id`, исходник и нужные ширины. `npm run assets`:

- собирает WebP нужных ширин в `public/media/<id>-<w>.webp`;
- обновляет `src/content/media.generated.json` (размеры для `width/height`, srcset);
- копирует короткие видео в `public/media/video/` и логотип в `public/brand/`.

Нужны Node 20+, `ffmpeg` в PATH (кадры «до / после» берутся из видео). Путь к каталогу можно переопределить: `ELLIS_CATALOG_PUBLIC=...`.

В разметке картинка подключается по `id`: `<Img id="pf-mustaya" alt="…" sizes="…" />`.

## Структура

```
src/
  app/                 страницы (главная, услуги, услуга/[slug], о компании, портфолио, контакты)
  components/
    layout/            шапка, подвал, заставка
    home/              секции главной (Hero, Founder, Principles, Services, Portfolio, BeforeAfter, Steps, Media, FinalCta…)
    page/              блоки внутренних страниц
    request/           окно заявки и форма (демо-режим)
    fx/ScrollFx.tsx    появления при прокрутке и параллакс
    ui/                Img, Icon, SplitText, Dialog
  content/             временный контент
  lib/                 media helpers, gsap, useReducedMotion
scripts/
  prepare-assets.mjs   подготовка медиа
  qa-screens.mjs       матрица скриншотов (Playwright)
```

### Анимации

- `data-reveal` — элемент проявляется при прокрутке (задержка: `style="--d: 120"` в мс).
- `.reveal-media` — фото раскрывается маской снизу и «оседает» из лёгкого увеличения.
- `SplitText` — заголовок поднимается по буквам из-под маски слова.
- `data-parallax="0.08"` — параллакс обёртки картинки (картинка должна быть выше рамки).
- Сцены: заставка (`layout/Splash`), sticky-блок принципов (`home/Principles`), шкала этапов (`home/Steps`).
- `prefers-reduced-motion`: заставка, сцены и автопроигрывание отключаются, контент показывается сразу.

## Форма заявки

`src/components/request/` — двухшаговое окно: «мессенджер» (выбор темы → демо-экран) или «контакты» (имя, телефон, услуга, площадь, комментарий, согласие). Валидация локальная, данные никуда не отправляются и не сохраняются. Подключение отправки — в `RequestForm.onSubmit`.

## QA

```bash
npx playwright install chromium-headless-shell
npm run dev -- -p 3210
node scripts/qa-screens.mjs http://localhost:3210          # наш сайт, 8 разрешений
node scripts/qa-screens.mjs --ref --hero-only              # референс для сравнения
```

Скриншоты появляются в `qa/` (в git не попадают). Отобранные скриншоты и сравнения с референсом (слева BESTOREMONTO, справа ELLIS) лежат в `docs/screens/`.

Референс отклоняет headless-Chrome с флагом `--ref` периодически (`ERR_CONNECTION_CLOSED`) — его удобнее снимать через обычный браузер.

## Публикация

`.github/workflows/pages.yml` собирает сайт с `NEXT_PUBLIC_BASE_PATH=/<имя репозитория>` и публикует `out/` на GitHub Pages при пуше в `main`.
