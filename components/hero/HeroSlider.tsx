"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const slides = [
  {
    src: "/video/banner-video.mp4",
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

  const playActiveVideo = useCallback(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;

      if (i === index) {
        video.play().catch(() => { });
      } else {
        video.pause();
      }
    });
  }, [index]);

  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;

      if (i === index) {
        video.currentTime = 0;
        video.play().catch(() => { });
      } else {
        video.pause();
      }
    });

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        playActiveVideo();
      }
    };

    const handlePageShow = () => {
      playActiveVideo();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [index, playActiveVideo]);

  const nextSlide = () => {
    setIndex((current) => (current + 1) % slides.length);
  };

  return (
    <section className="relative isolate h-svh w-full overflow-hidden bg-ink">
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-1200 ease-in-out ${i === index ? "opacity-100" : "opacity-0"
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
            autoPlay={i === index}
            preload={i === 0 ? "auto" : "metadata"}
            onEnded={i === index ? nextSlide : undefined}
            className="h-full w-full object-cover"
          />
        </div>
      ))}
    </section>
  );
}
