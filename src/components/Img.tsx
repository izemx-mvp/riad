import { img, imgSize, type ImageKey } from "@/lib/images";
import { cn } from "@/lib/utils";

type Props = {
  src: ImageKey;
  alt: string;
  className?: string;
  /** true only for the hero image of a page */
  priority?: boolean;
  sizes?: string;
  /**
   * Custom framing, so one photo can be cropped differently in two places.
   * Uses `transform` (Tailwind's hover `scale-*` utilities use the separate
   * `scale` property, so both still combine). Parent must clip (overflow-hidden).
   */
  crop?: { position: string; zoom: number } | undefined;
};

export function Img({ src, alt, className, priority = false, sizes, crop }: Props) {
  const { width, height } = imgSize(src);
  return (
    <img
      src={img(src)}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      {...(priority ? { fetchPriority: "high" as const } : {})}
      {...(sizes ? { sizes } : {})}
      {...(crop
        ? {
            style: {
              objectPosition: crop.position,
              transform: `scale(${crop.zoom})`,
              transformOrigin: crop.position,
            },
          }
        : {})}
      className={cn("block h-full w-full object-cover", className)}
    />
  );
}
