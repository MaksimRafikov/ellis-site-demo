#!/usr/bin/env node
/**
 * Builds web-ready media from the Ellis catalog:
 *   public/media/<id>-<w>.webp, public/media/video/<id>.mp4, public/brand/*
 *   src/content/media.generated.json  (intrinsic sizes + available widths)
 *
 * Catalog location: ELLIS_CATALOG_PUBLIC or ../Каталог Ellis/web/public
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { images, videos } from "./assets.manifest.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog =
  process.env.ELLIS_CATALOG_PUBLIC ?? path.resolve(root, "..", "Каталог Ellis", "web", "public");
const outDir = path.join(root, "public", "media");
const videoDir = path.join(outDir, "video");
const brandDir = path.join(root, "public", "brand");
const QUALITY = 78;

if (!existsSync(catalog)) {
  console.error(`Catalog not found: ${catalog}\nSet ELLIS_CATALOG_PUBLIC.`);
  process.exit(1);
}
for (const dir of [outDir, videoDir, brandDir]) mkdirSync(dir, { recursive: true });

const tmp = mkdtempSync(path.join(tmpdir(), "ellis-frames-"));

function grabFrame(video, t) {
  const out = path.join(tmp, `${path.basename(video, ".mp4")}-${t}.png`);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", String(t), "-i", path.join(catalog, video), "-frames:v", "1", out]);
  return out;
}

const manifest = {};
for (const item of images) {
  const input = item.frame ? grabFrame(item.frame.video, item.frame.t) : path.join(catalog, item.src);
  let base = sharp(input).rotate();
  if (item.crop) base = base.extract(item.crop);
  const buffer = await base.toBuffer();
  const meta = await sharp(buffer).metadata();
  const widths = [...new Set(item.widths.map((w) => Math.min(w, meta.width)))].sort((a, b) => a - b);
  for (const w of widths) {
    await sharp(buffer)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(path.join(outDir, `${item.id}-${w}.webp`));
  }
  manifest[item.id] = { w: meta.width, h: meta.height, widths };
  process.stdout.write(`${item.id} ${meta.width}x${meta.height} → ${widths.join(",")}\n`);
}

for (const v of videos) {
  copyFileSync(path.join(catalog, v.src), path.join(videoDir, `${v.id}.mp4`));
}

const logo = path.join(catalog, "ellis-logo.png");
copyFileSync(logo, path.join(brandDir, "ellis-logo.png"));
await sharp(logo)
  .extract({ left: 0, top: 50, width: 260, height: 260 })
  .resize(180, 180, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(brandDir, "mark.png"));

writeFileSync(
  path.join(root, "src", "content", "media.generated.json"),
  JSON.stringify(manifest, null, 2) + "\n",
);
rmSync(tmp, { recursive: true, force: true });
console.log(`Done: ${Object.keys(manifest).length} images, ${videos.length} videos.`);
