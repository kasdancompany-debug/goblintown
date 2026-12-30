import Image from "next/image";
import type { MediaImage } from "@/config/media";

/**
 * Renders any registered media image. SVG placeholders are served unoptimised; production
 * JPG/WebP photography is automatically optimised by next/image.
 */
export function Media({
  image,
  className = "",
  sizes = "100vw",
  priority = false,
  fill = true,
  imgClassName = "object-cover",
}: {
  image: MediaImage;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  imgClassName?: string;
}) {
  const unoptimized = image.src.endsWith(".svg");
  if (fill) {
    const pos = /\b(absolute|fixed)\b/.test(className) ? "" : "relative";
    return (
      <div className={`${pos} overflow-hidden ${className}`}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} unoptimized={unoptimized} className={imgClassName} />
      </div>
    );
  }
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      priority={priority}
      unoptimized={unoptimized}
      className={`${imgClassName} ${className}`}
    />
  );
}

export function Figure({
  image,
  className = "",
  aspect = "aspect-[16/9]",
  sizes,
  caption,
  showPlaceholderNote = true,
}: {
  image: MediaImage;
  className?: string;
  aspect?: string;
  sizes?: string;
  caption?: string;
  showPlaceholderNote?: boolean;
}) {
  const text = caption ?? image.caption;
  return (
    <figure className={className}>
      <div className={`image-sheen frame ${aspect}`}>
        <Media image={image} sizes={sizes} className="absolute inset-0" />
      </div>
      {(text || (showPlaceholderNote && image.placeholder)) && (
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-sm italic opacity-70">
          <span>{text}</span>
          {showPlaceholderNote && image.placeholder && (
            <span className="font-[family-name:var(--font-title)] text-[0.6rem] tracking-[0.25em] uppercase not-italic opacity-80">Illustrative placeholder</span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
