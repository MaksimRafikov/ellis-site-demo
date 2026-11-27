// Global tokens/base first so component CSS modules always come after them.
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";
import { ScrollFx } from "@/components/fx/ScrollFx";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { RequestProvider } from "@/components/request/RequestProvider";
import { asset, basePath } from "@/lib/media";

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--font-onest",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ELLIS — дизайн интерьеров и ремонт квартир и домов в Уфе",
    template: "%s — ELLIS",
  },
  description: "Демонстрационная версия сайта ELLIS: дизайн интерьеров и ремонт от концепции до готового интерьера.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  icons: { icon: asset("/brand/mark.png") },
};

export const viewport: Viewport = {
  themeColor: "#090d11",
  width: "device-width",
  initialScale: 1,
};

/* Runs before paint: marks JS, decides whether the once-per-visit splash plays. */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var p=location.pathname.slice(${JSON.stringify(
  basePath,
)}.length)||'/';if(p==='/'&&!sessionStorage.getItem('ellisSplash')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('splash-on')}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ru"
      className={onest.variable}
      style={{ ["--logo-url" as string]: `url(${asset("/brand/ellis-logo.png")})` } as CSSProperties}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          К содержанию
        </a>
        <RequestProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </RequestProvider>
        <ScrollFx />
      </body>
    </html>
  );
}
