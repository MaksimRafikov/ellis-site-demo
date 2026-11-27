import type { ImgHTMLAttributes } from "react";
import { mediaInfo, mediaSrc, mediaSrcSet, type MediaId } from "@/lib/media";

type ImgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "width" | "height"> & {
  id: MediaId;
  alt: string;
  sizes?: string;
  priority?: boolean;
};

/** Responsive WebP from `public/media` with intrinsic size to avoid layout shift. */
export function Img({ id, alt, sizes = "100vw", priority = false, ...rest }: ImgProps) {
  const { w, h } = mediaInfo(id);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={mediaSrc(id)}
      srcSet={mediaSrcSet(id)}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      {...(priority ? { fetchPriority: "high" as const } : {})}
      {...rest}
    />
  );
}
