import generated from "@/content/media.generated.json";

type MediaEntry = { w: number; h: number; widths: number[] };

const media = generated as Record<string, MediaEntry>;

export type MediaId = keyof typeof generated;

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a public-folder path with the deploy base path. */
export function asset(path: string): string {
  return `${basePath}${path}`;
}

export function mediaInfo(id: MediaId): MediaEntry {
  return media[id];
}

export function mediaSrc(id: MediaId, width?: number): string {
  const { widths } = media[id];
  const w = width ? widths.find((x) => x >= width) ?? widths[widths.length - 1] : widths[widths.length - 1];
  return asset(`/media/${id}-${w}.webp`);
}

export function mediaSrcSet(id: MediaId): string {
  return media[id].widths.map((w) => `${asset(`/media/${id}-${w}.webp`)} ${w}w`).join(", ");
}

export function videoSrc(id: string): string {
  return asset(`/media/video/${id}.mp4`);
}
