
"use client";

import { useEffect, useRef, useState } from "react";

const slides = [
  {
    src: "video/banner-video.mp4",
    poster: "/images/hero-01.jpg",
    alt: "Architectural visualization cinematic video",
  },
  {
    src: "/videos/hero-02.mp4",
    poster: "/images/hero-02.jpg",
    alt: "Modern architectural exterior visualization",
  },
  {
    src: "/videos/hero-03.mp4",
    poster: "/images/hero-03.jpg",
    alt: "Luxury architectural interior visualization",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;

      if (i === index) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [index]);

  const nextSlide = () => {
    setIndex((current) => (current + 1) % slides.length);
  };

  return (
    <section className="relative h-svh w-full overflow-hidden bg-[#171717]">
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
            i === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <video
            ref={(el) => {
              videoRefs.current[i] = el;
            }}
            src={slide.src}
            poster={slide.poster}
            aria-label={slide.alt}
            muted
            playsInline
            preload={i === 0 ? "auto" : "metadata"}
            onEnded={nextSlide}
            className="h-full w-full object-cover"
          />
        </div>
      ))}

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-3">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={`h-1.5 w-7 rounded-full transition-all duration-300 ${
              i === index ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
