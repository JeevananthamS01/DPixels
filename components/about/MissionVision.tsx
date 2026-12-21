
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const storySteps = [
  {
    number: "01",
    label: "Our Story",
    eyebrow: "WHERE IT ALL BEGAN",
    title: "A decade of turning ideas into reality.",
    description:
      "Known as Design Pixels, DPIXEL has spent over a decade transforming architectural concepts and product ideas into meaningful visual experiences. What began with a passion for design has grown into a creative visualization studio driven by imagination and innovation.",
    image: "/images/about/our-story.jpg",
    alt: "Architectural visualization studio and creative beginnings",
  },
  {
    number: "02",
    label: "Our Culture",
    eyebrow: "PEOPLE BEHIND THE PIXELS",
    title: "Creative minds. One shared vision.",
    description:
      "We are a young and energetic team of professionals who believe in innovative thinking and collaboration. Through architectural knowledge, creative exploration and knowledge-sharing workshops, we create an environment where passionate people grow into creative artists.",
    image: "/images/about/our-culture.jpg",
    alt: "Creative professionals collaborating in a design studio",
  },
  {
    number: "03",
    label: "Our Vision",
    eyebrow: "LOOKING BEYOND",
    title: "Redefining how the world experiences design.",
    description:
      "We envision a future where architecture and technology come together to create extraordinary experiences. We continually explore new possibilities in visualization, immersive environments and visual storytelling to take creative communication beyond traditional boundaries.",
    image: "/images/about/our-vision.jpg",
    alt: "Contemporary architecture representing the future of design",
  },
  {
    number: "04",
    label: "Our Mission",
    eyebrow: "WHAT WE CREATE",
    title: "Bringing every imagination to life.",
    description:
      "Our mission is to deliver exceptional architectural and product visualization through creativity, technical expertise and attention to detail. From realistic renders to immersive experiences, we turn every concept into a visual story that connects with people.",
    image: "/images/about/our-mission.jpg",
    alt: "Photorealistic architectural visualization",
  },
];

export default function MissionVision() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    let currentIndex = 0;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const nextIndex = Math.min(
          storySteps.length - 1,
          Math.floor(self.progress * storySteps.length)
        );

        if (nextIndex !== currentIndex) {
          currentIndex = nextIndex;
          setActiveIndex(nextIndex);
        }
      },
      onLeave: () => {
        currentIndex = storySteps.length - 1;
        setActiveIndex(storySteps.length - 1);
      },
      onLeaveBack: () => {
        currentIndex = 0;
        setActiveIndex(0);
      },
    });

    return () => trigger.kill();
  }, []);

  useEffect(() => {
    if (!contentRef.current) return;

    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        ease: "power3.out",
        overwrite: true,
      }
    );
  }, [activeIndex]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[400svh] w-full bg-[#171717]"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">

        {storySteps.map((step, index) => (
          <div
            key={step.number}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${activeIndex === index ? "opacity-100" : "opacity-0"
              }`}
            aria-hidden={activeIndex !== index}
          >
            <Image
              src={step.image}
              alt={step.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        <div className="relative z-10 flex h-full flex-col justify-between px-5 pb-8 pt-28 sm:px-10 sm:pb-12 md:px-16 md:pt-32 lg:px-20">

          <div className="flex items-start justify-between gap-5">
            <div>
              <span className="font-body text-[10px] uppercase tracking-[0.3em] text-white/65">
                The DPIXEL Story
              </span>
              <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl md:text-5xl">
                Beyond the Blueprint.
              </h2>
            </div>

            <span className="hidden font-body text-[10px] uppercase tracking-[0.2em] text-white/60 sm:block">
              Our Journey · 01 — 04
            </span>
          </div>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1fr_260px]">

            <div
              ref={contentRef}
              className="max-w-3xl rounded-2xl border border-white/25 bg-white/[0.12] p-6 shadow-2xl backdrop-blur-xl sm:p-9 md:p-12"
            >
              <div className="mb-7 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#C5DC35]" />
                <span className="font-body text-[10px] uppercase tracking-[0.25em] text-[#D2E75B]">
                  {storySteps[activeIndex].eyebrow}
                </span>
              </div>

              <span className="font-body text-xs tracking-[0.2em] text-white/55">
                {storySteps[activeIndex].number} / 04
              </span>

              <h3 className="mt-5 max-w-2xl font-display text-4xl font-normal leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                {storySteps[activeIndex].title}
              </h3>

              <p className="mt-6 max-w-xl font-body text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                {storySteps[activeIndex].description}
              </p>

              <div className="mt-9 flex items-center gap-3">
                <span className="h-2 w-2 bg-[#C5DC35]" />
                <span className="font-body text-[10px] uppercase tracking-[0.2em] text-white/70">
                  {storySteps[activeIndex].label}
                </span>
              </div>
            </div>

            <nav
              aria-label="Our story timeline"
              className="rounded-xl border border-white/20 bg-black/20 p-5 backdrop-blur-xl sm:p-6"
            >
              <span className="mb-5 block font-body text-[9px] uppercase tracking-[0.25em] text-white/45">
                Explore our journey
              </span>

              <ol className="grid grid-cols-4 gap-2 lg:grid-cols-1 lg:gap-0">
                {storySteps.map((step, index) => {
                  const isActive = activeIndex === index;
                  const isPast = activeIndex > index;

                  return (
                    <li
                      key={step.number}
                      className="relative lg:border-l lg:border-white/20 lg:py-4 lg:pl-5"
                    >
                      <span
                        className={`absolute -left-px top-0 hidden h-full w-[2px] lg:block ${isActive ? "bg-[#C5DC35]" : "bg-transparent"
                          }`}
                      />

                      <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-4">
                        <span
                          className={`font-body text-[10px] ${isActive || isPast
                              ? "text-[#C5DC35]"
                              : "text-white/35"
                            }`}
                        >
                          {step.number}
                        </span>

                        <span
                          className={`font-body text-[10px] uppercase tracking-[0.08em] sm:text-xs lg:text-sm ${isActive
                              ? "text-white"
                              : "text-white/45"
                            }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-body text-[9px] uppercase tracking-[0.2em] text-white/45">
              Design Pixels · Architectural Visualization
            </span>

            <span className="font-body text-xs tabular-nums text-white/70">
              {String(activeIndex + 1).padStart(2, "0")} / 04
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
