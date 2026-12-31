"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const services = [
  {
    id: 1,
    title: "3D Visualization",
    href: "/services/3d-visualization/",
    description:
      "We transform architectural concepts into realistic visual experiences through detailed materials, lighting, textures and cinematic compositions.",
  },
  {
    id: 2,
    title: "Interior Design",
    href: "/services/interior-design/",
    description:
      "We create thoughtful interiors that balance aesthetics, functionality and comfort. From concept development to material selection.",
  },
  {
    id: 3,
    title: "Architectural Design",
    href: "/services/architectural-design/",
    description:
      "We shape distinctive architectural environments through considered design, spatial planning and creative thinking.",
  },
  {
    id: 4,
    title: "3D Walkthroughs",
    href: "/services/3d-walkthroughs/",
    description:
      "Our cinematic walkthroughs bring movement, atmosphere, lighting and spatial experiences together to create an immersive visual journey.",
  },
  {
    id: 5,
    title: "AR / VR",
    href: "/services/ar-vr/",
    description:
      "Explore new dimensions through immersive augmented and virtual reality experiences.",
  },
  {
    id: 6,
    title: "Drone & CGI",
    href: "/services/drone-cgi/",
    description:
      "Combining aerial perspectives and computer-generated imagery to create compelling visual stories.",
  },
];

export default function ServiceHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const activeIndexRef = useRef(2);

  const [activeIndex, setActiveIndex] = useState(2);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight * 3}`,
        pin: true,
        scrub: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,

        onUpdate: (self) => {
          const nextIndex = Math.min(
            services.length - 1,
            Math.floor(self.progress * services.length),
          );

          if (activeIndexRef.current !== nextIndex) {
            activeIndexRef.current = nextIndex;
            setActiveIndex(nextIndex);
            setExpandedIndex(null);
          }
        },
      });
    },
    {
      scope: sectionRef,
    },
  );

  const handleServiceClick = (index: number) => {
    activeIndexRef.current = index;
    setActiveIndex(index);

    setExpandedIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      data-dock-theme="dark"
      className="relative flex h-[100svh] min-h-[650px] w-full items-center justify-center overflow-hidden bg-[#171411] text-white"
    >
      {/* Background Video */}
      <div className="pointer-events-none absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          src="/service-hero.mp4"
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Background Overlays */}
      <div className="pointer-events-none absolute inset-0 bg-black/45" />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/40 via-black/10 to-black/30" />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />

      {/* Services Navigation */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 sm:px-10 md:px-16">
        <nav
          aria-label="Our services"
          className="flex w-full max-w-[600px] flex-col items-center"
        >
          {services.map((service, index) => {
            const isActive = activeIndex === index;
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={service.id}
                className="flex w-full flex-col items-center"
              >
                {/* Service Title */}
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => handleServiceClick(index)}
                  className="group flex w-full items-center justify-center gap-3 py-3 text-center outline-none md:py-4"
                >
                  <motion.span
                    animate={{
                      opacity: isActive ? 1 : 0.42,
                      scale: isActive ? 1 : 0.96,
                    }}
                    transition={{
                      duration: 0.2,
                      ease: "easeOut",
                    }}
                    className={`font-display leading-tight tracking-[-0.045em] transition-colors duration-200 ${
                      isActive
                        ? "text-[clamp(1.8rem,4vw,3.5rem)] text-white"
                        : "text-[clamp(1.15rem,2.2vw,1.9rem)] text-white/65 group-hover:text-white"
                    }`}
                  >
                    {service.title}
                  </motion.span>

                  {/* Correct Arrow Direction */}
                  <AnimatePresence mode="wait">
                    {isActive && (
                      <motion.span
                        key={isExpanded ? "down" : "right"}
                        initial={{
                          opacity: 0,
                          y: -3,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        exit={{
                          opacity: 0,
                          y: 3,
                        }}
                        transition={{
                          duration: 0.2,
                        }}
                        className="ml-1 inline-flex shrink-0 items-center justify-center text-lg leading-none text-white md:ml-2 md:text-xl"
                      >
                        {isExpanded ? "↓" : "→"}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>

                {/* Expandable Content */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                        y: -5,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        y: -5,
                      }}
                      transition={{
                        duration: 0.25,
                        ease: "easeOut",
                      }}
                      className="w-full overflow-hidden"
                    >
                      <div className="mx-auto flex max-w-[430px] flex-col items-center px-4 pb-6 pt-2 text-center">
                        <p className="font-body text-xs leading-[1.9] text-white/75 md:text-sm">
                          {service.description}
                        </p>

                        <a
                          href={service.href}
                          className="group mt-5 inline-flex items-center gap-3 border-b border-white/50 pb-1.5 font-body text-[10px] uppercase tracking-[0.15em] text-white transition-all duration-300 hover:border-white/90 hover:text-white/65 md:text-xs"
                        >
                          Explore Project
                          <span className="text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                            ↗
                          </span>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Scroll Indicator */}
        <div className="pointer-events-none absolute -bottom-[12svh] left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
          <span className="font-body text-[8px] uppercase tracking-[0.2em] text-white/40">
            Scroll to explore
          </span>

          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-sm text-white/60"
          >
            ↓
          </motion.span>
        </div>
      </div>
    </section>
  );
}
