"use client";

import Antigravity from "@/components/ui/AntigravitySection";

export default function ServiceHero() {
  return (
    <section data-dock-theme="light" className="relative flex min-h-[85svh] w-full items-center justify-center overflow-hidden bg-white md:min-h-screen">
      {/* Antigravity Background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Antigravity
          count={1800}
          colors={["#CEDC3B"]}
          colorMode="flow"
          particleShape="capsule"
          particleSize={1.1}
          waveSpeed={0.3}
          waveAmplitude={0.8}
          waveCount={3}
          magnetRadius={18}
          fieldMode="repel"
          ambient={0.12}
          autoAnimate
          interactive={false}
          clickRipple={false}
          clickBurst={false}
          lightMode
          opacity={0.75}
          maxDevicePixelRatio={1.5}
          className="h-full w-full"
        />
      </div>

      {/* Subtle Overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-white/25" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 py-32 text-center md:px-10 lg:px-20">
        <div className="flex w-full max-w-5xl flex-col items-center">
          <div className="mb-8 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-black/50" />
            <span className="font-body text-[10px] uppercase tracking-[0.25em] text-black/55">
              What We Do / Our Services
            </span>
            <span className="h-px w-10 bg-black/50" />
          </div>

          <h1 className="font-display text-6xl font-normal leading-[0.95] tracking-tight text-[#171717] sm:text-7xl md:text-[70px] lg:text-[80px]">
            Spaces,imagined.
            <br />
            <span className="italic text-[#CEDC3B]">
              Experiences,
            </span>
            <br />
            visualized.
          </h1>

          <p className="mt-10 max-w-xl font-body text-sm leading-7 text-black/60 md:text-base">
            From architectural concepts to immersive visual experiences,
            we bring spaces to life through thoughtful design,
            technology and creative storytelling.
          </p>

          <a
            href="#service-list"
            className="group mt-10 inline-flex items-center gap-5 border-b border-black/40 pb-3 font-body text-[10px] uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:border-black/80"
          >
            Explore Our Services
            <span className="text-lg transition-transform duration-300 group-hover:translate-y-1">
              ↓
            </span>
          </a>
        </div>

        {/* Bottom Information */}
        <div className="mt-24 flex w-full flex-col items-center justify-center gap-3 border-t border-black/15 pt-5 sm:flex-row sm:justify-between">
          <span className="font-body text-[9px] uppercase tracking-[0.2em] text-black/40">
            DPIXEL — Creative Visualization Studio
          </span>

          <span className="font-body text-[9px] uppercase tracking-[0.2em] text-black/40">
            Scroll to discover
          </span>
        </div>
      </div>
    </section>
  );
}