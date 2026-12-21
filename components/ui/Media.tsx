import Image from "next/image";
import type { ImageAsset } from "@/types/content";

type MediaProps = {
  image: ImageAsset;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  className?: string;
};

// Single entry point for images so optimization rules live in one place.
// SVG placeholders skip the optimizer; swap to JPG/AVIF/WebP for production.
export default function Media({ image, sizes = "100vw", priority, fill, className }: MediaProps) {
  const unoptimized = image.src.endsWith(".svg");

  if (fill) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={unoptimized}
        className={className}
      />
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
      className={className}
    />
  );
}
