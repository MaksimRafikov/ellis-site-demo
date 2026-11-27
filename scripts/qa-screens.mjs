#!/usr/bin/env node
/**
 * Screenshot matrix for visual QA.
 *   node scripts/qa-screens.mjs [baseUrl] [--ref] [--only=1440x900,390x844] [--hero-only]
 * Output: qa/<site>/<viewport>/<shot>.jpg
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const isRef = args.includes("--ref");
const heroOnly = args.includes("--hero-only");
const base = isRef ? "https://bestoremonto.ru" : (args.find((a) => a.startsWith("http")) ?? "http://localhost:3210");
const only = args.find((a) => a.startsWith("--only="))?.slice(7).split(",");

const VIEWPORTS = [
  [1920, 1080],
  [1440, 900],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [430, 932],
  [390, 844],
  [375, 812],
].filter(([w, h]) => !only || only.includes(`${w}x${h}`));

const OURS = {
  pages: ["/services/", "/services/design/", "/about/", "/portfolio/", "/contacts/"],
  sections: ["#about", "#principles", "#services", "#portfolio", "#before-after", "#process", "#media", "#contact", "footer"],
};
const REF = { pages: [], sections: ["#cinema", "#principles", "#work-we-do", "#recent-work", "#process", "#reels", "#ask", "footer"] };

const site = isRef ? "ref" : "ours";
const plan = isRef ? REF : OURS;
// Bundled headless shell if installed, otherwise the system Chrome.
const browser = await chromium.launch().catch(() => chromium.launch({ channel: "chrome" }));
const issues = [];

for (const [w, h] of VIEWPORTS) {
  const dir = path.join("qa", site, `${w}x${h}`);
  mkdirSync(dir, { recursive: true });
  const mobile = w < 768;
  const context = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
    isMobile: mobile,
    hasTouch: mobile,
  });
  await context.addInitScript(() => {
    try {
      sessionStorage.setItem("ellisSplash", "1");
      sessionStorage.setItem("bestoSplash", "1");
    } catch {}
  });
  const page = await context.newPage();
  page.on("console", (m) => m.type() === "error" && issues.push(`${w}x${h} console: ${m.text().slice(0, 160)}`));
  page.on("pageerror", (e) => issues.push(`${w}x${h} pageerror: ${e.message}`));

  await page.goto(base + "/", { waitUntil: "load", timeout: 60000 });
  await page.waitForTimeout(2600);
  await page.screenshot({ path: path.join(dir, "00-hero.jpg"), type: "jpeg", quality: 70 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 0) issues.push(`${w}x${h} horizontal overflow ${overflow}px on /`);

  if (!heroOnly) {
    let i = 1;
    for (const sel of plan.sections) {
      const ok = await page.evaluate((s) => {
        const el = document.querySelector(s);
        if (!el) return false;
        const top = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo(0, s === "#principles" ? top + window.innerHeight * 1.6 : top);
        return true;
      }, sel);
      if (!ok) continue;
      await page.waitForTimeout(1700);
      await page.screenshot({ path: path.join(dir, `${String(i++).padStart(2, "0")}-${sel.replace(/\W/g, "")}.jpg`), type: "jpeg", quality: 70 });
    }
    for (const p of plan.pages) {
      await page.goto(base + p, { waitUntil: "load", timeout: 60000 });
      await page.waitForTimeout(1600);
      const name = p.replace(/\//g, "_").replace(/^_|_$/g, "");
      await page.screenshot({ path: path.join(dir, `p-${name}.jpg`), type: "jpeg", quality: 70 });
      const of = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (of > 0) issues.push(`${w}x${h} horizontal overflow ${of}px on ${p}`);
    }
  }
  await context.close();
  console.log(`${site} ${w}x${h} done`);
}
await browser.close();
console.log(issues.length ? issues.join("\n") : "no console errors / overflow");
