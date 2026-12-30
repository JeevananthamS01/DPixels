"use client";

import { useRef, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";

const services = [
  {
    id: 1,
    title: "3D Visualization",
    href: "/services/3d-visualization/",
    position: "left-[18%] top-[12%]",
    rotate: -9,
    width: "w-[230px]",
    x: [0, 25, -15, 20, 0],
    y: [0, -18, 15, 25, 0],
    duration: 13,
  },
  {
    id: 2,
    title: "Interior Design",
    href: "/services/interior-design/",
    position: "right-[18%] top-[12%]",
    rotate: 5,
    width: "w-[240px]",
    x: [0, -20, 20, -12, 0],
    y: [0, 20, -15, 12, 0],
    duration: 16,
  },
  {
    id: 3,
    title: "Architectural Design",
    href: "/services/architectural-design/",
    position: "right-[5%] top-[42%]",
    rotate: 0,
    width: "w-[260px]",
    x: [0, -20, 15, -25, 0],
    y: [0, 15, 25, -12, 0],
    duration: 19,
  },
  {
    id: 4,
    title: "3D Walkthroughs",
    href: "/services/3d-walkthroughs/",
    position: "right-[18%] bottom-[12%]",
    rotate: 7,
    width: "w-[240px]",
    x: [0, 25, -12, 20, 0],
    y: [0, -20, 12, -15, 0],
    duration: 15,
  },
  {
    id: 5,
    title: "AR / VR",
    href: "/services/ar-vr/",
    position: "left-[18%] bottom-[12%]",
    rotate: -8,
    width: "w-[210px]",
    x: [0, -15, 25, -12, 0],
    y: [0, 18, -22, 15, 0],
    duration: 18,
  },
  {
    id: 6,
    title: "Drone & CGI",
    href: "/services/drone-cgi/",
    position: "left-[5%] top-[42%]",
    rotate: 0,
    width: "w-[220px]",
    x: [0, -25, 15, -10, 0],
    y: [0, -15, 22, -18, 0],
    duration: 14,
  },
];

type Service = (typeof services)[number];

function FloatingCard({
  service,
  containerRef,
}: {
  service: Service;
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const controls = useAnimationControls();
  const hasDragged = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const startFloating = () => {
    controls.start({
      x: service.x,
      y: service.y,
      rotate: [
        service.rotate,
        service.rotate + 3,
        service.rotate - 3,
        service.rotate + 2,
        service.rotate,
      ],
      transition: {
        duration: service.duration,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "mirror",
      },
    });
  };

  return (
    <motion.div
      drag
      dragConstraints={containerRef}
      dragElastic={0.03}
      dragMomentum
      dragTransition={{
        power: 0.3,
        timeConstant: 250,
        bounceStiffness: 500,
        bounceDamping: 35,
      }}
      onDragStart={() => {
        hasDragged.current = true;
        setIsDragging(true);
        controls.stop();
      }}
      onDragEnd={() => {
        setIsDragging(false);

        window.setTimeout(() => {
          hasDragged.current = false;
        }, 250);

        startFloating();
      }}
      whileDrag={{
        scale: 1.05,
        zIndex: 100,
      }}
      className={`absolute z-10 ${service.position} ${service.width} max-w-[75vw] cursor-grab touch-none select-none active:cursor-grabbing`}
    >
      <motion.a
        href={service.href}
        animate={controls}
        initial={{ rotate: service.rotate }}
        onViewportEnter={startFloating}
        viewport={{ once: true }}
        onClick={(event) => {
          if (hasDragged.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        whileHover={
          !isDragging
            ? {
                scale: 1.07,
                rotate:
                  service.rotate > 0 ? service.rotate + 4 : service.rotate - 4,
              }
            : undefined
        }
        className="group block w-full"
        style={{
          WebkitTapHighlightColor: "transparent",
        }}
      >
        <div className="relative flex min-h-[78px] items-center justify-center overflow-hidden rounded-full bg-white/25 px-5 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.10),inset_0_1px_1px_rgba(255,255,255,0.8)] backdrop-blur-xl transition-all duration-500 group-hover:border-white/90 group-hover:bg-white/40 group-hover:shadow-[0_15px_40px_rgba(0,0,0,0.16),inset_0_1px_2px_rgba(255,255,255,0.9)]">
          <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/50 via-white/15 to-white/5" />

          <span className="pointer-events-none absolute inset-[1px] rounded-full border border-white/20" />

          <span className="relative z-10 whitespace-nowrap text-center font-body text-[clamp(14px,1.5vw,18px)] font-semibold uppercase tracking-[-0.04em] text-[#fff] transition-transform duration-300 group-hover:-translate-y-2">
            {service.title}
          </span>

          <span className="pointer-events-none absolute bottom-2.5 left-0 right-0 z-10 translate-y-2 text-center font-body text-[7px] font-medium uppercase tracking-[0.2em] text-black/55 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            CLICK TO EXPLORE ↗
          </span>
        </div>
      </motion.a>
    </motion.div>
  );
}

export default function ServiceHero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      data-dock-theme="light"
      className="relative h-[85svh] min-h-[650px] w-full overflow-hidden bg-white md:h-screen"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          src="/service-hero.mp4"
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] bg-white/10" />

      {services.map((service) => (
        <FloatingCard
          key={service.id}
          service={service}
          containerRef={sectionRef}
        />
      ))}
    </section>
  );
}
