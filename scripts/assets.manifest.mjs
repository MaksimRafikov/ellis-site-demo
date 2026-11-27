/**
 * Every image on the demo site comes from the existing Ellis catalog
 * (`Каталог Ellis/web/public`). Change a `src` here and rerun `npm run assets`.
 *
 * - `src`    path inside the catalog public folder
 * - `crop`   optional { left, top, width, height } in source pixels
 * - `frame`  { video, t } — still taken from a catalog video at `t` seconds
 * - `widths` responsive variants; capped at the source width
 */
export const images = [
  // Hero + preloader
  { id: "hero", src: "cases/design/novator/gallery/01.jpg", widths: [828, 1280, 1600, 1920] },
  { id: "splash-1", src: "cases/design/ufimsky-kreml-100/cover.jpg", widths: [560] },
  { id: "splash-2", src: "cases/design/pos-8-marta-185/gallery/43.jpg", widths: [560] },
  { id: "splash-3", src: "cases/design/mustaya-karima-115/gallery/16.jpg", widths: [560] },

  // Founder (cropped from the catalog home banner, no baked-in text)
  {
    id: "founder",
    src: "home/hero-mobile.webp",
    crop: { left: 0, top: 488, width: 941, height: 900 },
    widths: [640, 941],
  },

  // Principles
  { id: "pr-1", src: "cases/design/krasinsky-75/gallery/28.jpg", widths: [640, 1024, 1421] },
  { id: "pr-2", src: "cases/renovation/mustaya-karima-115/gallery/19.jpg", widths: [640, 1024] },
  { id: "pr-3", src: "cases/renovation/idel-tower/gallery/19.jpg", widths: [640, 1024] },
  { id: "pr-4", src: "cases/renovation/tikhaya-roshcha/gallery/20.jpg", widths: [640, 1024] },
  { id: "pr-5", src: "cases/design/simvol-100/gallery/37.jpg", widths: [640, 1024] },

  // Services
  { id: "svc-design", src: "cases/design/krasinsky-75/gallery/31.jpg", widths: [640, 1280, 1455] },
  { id: "svc-renovation", src: "cases/renovation/idel-tower/gallery/29.jpg", widths: [640, 1280, 1920] },
  { id: "svc-complex", src: "cases/design/ufimsky-kreml-100/gallery/05.jpg", widths: [640, 1280, 1920] },
  { id: "svc-extra", src: "cases/design/venskiy-les/gallery/16.jpg", widths: [640, 1280, 1793] },

  // Portfolio
  { id: "pf-mustaya", src: "cases/design/mustaya-karima-115/gallery/16.jpg", widths: [640, 1280, 1920] },
  { id: "pf-kreml", src: "cases/design/ufimsky-kreml-100/cover.jpg", widths: [640, 1280] },
  { id: "pf-tikhaya", src: "cases/renovation/tikhaya-roshcha/gallery/21.jpg", widths: [640, 1280] },
  { id: "pf-krasinsky", src: "cases/design/krasinsky-75/gallery/10.jpg", widths: [640, 1280] },
  { id: "pf-8marta", src: "cases/design/pos-8-marta-185/gallery/43.jpg", widths: [640, 1280] },
  { id: "pf-aristokrat", src: "cases/renovation/aristokrat-120/gallery/43.jpg", widths: [640, 1280] },

  // Before / after: real stills from the Sverdlova renovation video (same camera angle)
  { id: "ba-tv-before", frame: { video: "cases/renovation/sverdlova-100/before-after.mp4", t: 17.45 }, widths: [608] },
  { id: "ba-tv-after", frame: { video: "cases/renovation/sverdlova-100/before-after.mp4", t: 17.9 }, widths: [608] },
  { id: "ba-bath-before", frame: { video: "cases/renovation/sverdlova-100/before-after.mp4", t: 2.0 }, widths: [608] },
  { id: "ba-bath-after", frame: { video: "cases/renovation/sverdlova-100/before-after.mp4", t: 2.6 }, widths: [608] },

  // Media posters
  { id: "reel-venskiy", src: "cases/renovation/venskiy-les/review-poster.jpg", widths: [480] },
  { id: "reel-sofyi", src: "cases/renovation/sofyi-perovskoy-43/review-poster.jpg", widths: [480] },
  { id: "reel-tau54", src: "cases/renovation/tau-haus-54/review-poster.jpg", widths: [480] },
  { id: "reel-mendeleeva", src: "cases/renovation/mendeleeva/before-after-poster.jpg", widths: [480] },

  // CTA / inner pages
  { id: "ask", src: "cases/design/central-park/gallery/06.jpg", widths: [640, 1280, 1920] },
  { id: "about-1", src: "cases/design/mustaya-karima-115/gallery/20.jpg", widths: [640, 1280] },
  { id: "about-2", src: "cases/renovation/tikhaya-roshcha/gallery/01.jpg", widths: [640, 1280] },
];

/** Short review clips copied as-is (all under 3 MB). */
export const videos = [
  { id: "reel-venskiy", src: "cases/renovation/venskiy-les/review.mp4" },
  { id: "reel-sofyi", src: "cases/renovation/sofyi-perovskoy-43/review.mp4" },
  { id: "reel-tau54", src: "cases/renovation/tau-haus-54/review.mp4" },
  { id: "reel-mendeleeva", src: "cases/renovation/mendeleeva/before-after.mp4" },
];
