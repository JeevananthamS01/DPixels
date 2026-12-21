"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Media from "@/components/ui/Media";
import type { GalleryItem } from "@/types/content";

// Full class strings so Tailwind can detect them at build time.
const spanClass: Record<GalleryItem["span"], string> = {
  full: "md:col-span-12",
  wide: "md:col-span-8",
  narrow: "md:col-span-4 md:mt-24",
};

export default function MasonryGallery({ items }: { items: GalleryItem[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const els = gsap.utils.toArray<HTMLElement>("[data-reveal]", root.current);
      if (!els.length) return;

      gsap.set(els, { opacity: 0, y: 60 });
      ScrollTrigger.batch(els, {
        start: "top 85%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.12,
          }),
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="grid gap-16 md:grid-cols-12 md:gap-10">
      {items.map((item) => (
        <div key={item.src} data-reveal className={spanClass[item.span]}>
          <Media image={item} sizes="(min-width: 768px) 66vw, 100vw" className="h-auto w-full" />
        </div>
      ))}
    </div>
  );
}
