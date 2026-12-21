
"use client";

import Link from "next/link";
import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";
import TextReveal from "@/components/animations/TextReveal";

const services = [
    "Architectural Visualization",
    "Interior Visualization",
    "3D Walkthroughs",
    "CGI & Animation",
    "AR / VR Experiences",
    "Product Visualization",
];

export default function AboutHero() {
    return (
        <section className="relative isolate flex min-h-[90svh] w-full items-center justify-center overflow-hidden bg-white px-5 pb-20 pt-36 sm:px-8 md:min-h-screen md:px-12 md:pb-24 md:pt-40">

            {/* Background */}
            <BackgroundCubesGrid
                variant="isometric"
                className="z-0"
                cellSize={160}
                gap={0.04}
                topColor="#FFFFFF"
                leftColor="#E5E5E2"
                rightColor="#CECECA"
                amplitude={0.4}
                speed={5}
                damping={0.12}
                idleRipples={false}
                glowColor="#A3A39B"
                glow={0.25}
            />

            {/* Background overlay */}
            <div className="pointer-events-none absolute inset-0 z-[1] bg-white/10" />

            {/* Content */}
            <div className="relative z-10 mx-auto flex w-full flex-col items-center text-center">

                {/* Eyebrow */}
                <TextReveal>
                    <span className="font-body text-[10px] font-medium uppercase tracking-[0.3em] text-[#777777] md:text-xs">
                        Design Pixels · Architectural Visualization Studio
                    </span>
                </TextReveal>

                {/* Main heading */}
                <TextReveal delay={0.1}>
                    <h1 className="mt-8 max-w-5xl font-display text-[clamp(48px,8vw,112px)] font-normal leading-[0.95] tracking-[-0.045em] text-[#171717]">
                        We transform
                        <br />
                        imagination into
                        <br />
                        <span className="italic text-[#CEDC3B]">
                            visual reality.
                        </span>
                    </h1>
                </TextReveal>

                {/* Description */}
                <TextReveal delay={0.2}>
                    <p className="mt-9 max-w-2xl font-body text-sm leading-7 text-[#777777] sm:text-base sm:leading-8">
                        DPIXEL, also known as Design Pixels, is a creative visualization
                        studio with over a decade of experience bringing architectural
                        concepts and product ideas to life through innovative visual
                        storytelling and cutting-edge technology.
                    </p>
                </TextReveal>

                {/* Supporting description */}
                <TextReveal delay={0.3}>
                    <p className="mt-5 max-w-xl font-body text-sm leading-7 text-[#777777]">
                        We are a young and energetic team of passionate professionals
                        combining architectural knowledge, interior design expertise
                        and creative thinking to deliver extraordinary visual experiences.
                    </p>
                </TextReveal>

                {/* CTA */}
                <TextReveal delay={0.4}>
                    <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
                        <Link
                            href="/contact"
                            className="group inline-flex h-12 items-center gap-8 bg-[#CEDC3B] px-6 font-body text-[11px] uppercase tracking-[0.15em] rounded-full text-white transition-colors duration-300 hover:bg-[#fff]"
                        >
                            Let's Collaborate
                            <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                                ↗
                            </span>
                        </Link>

                        <Link
                            href="/work"
                            className="inline-flex h-12 items-center border border-white/40 px-6 font-body text-[11px] uppercase tracking-[0.15em] rounded-full text-[#171717] transition-colors duration-300 hover:bg-[#CEDC3B] hover:text-white"
                        >
                            Explore Our Work
                        </Link>
                    </div>
                </TextReveal>

                {/* Services */}
                <TextReveal delay={0.5}>
                    <div className="mt-20 w-full border-t border-[#171717]/10 pt-8 md:mt-28">
                        <p className="mb-6 font-body text-[9px] uppercase tracking-[0.25em] text-[#999999]">
                            What We Create
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 md:gap-x-5">
                            {services.map((service, index) => (
                                <span
                                    key={service}
                                    className="flex items-center gap-3 font-body text-[10px] uppercase tracking-[0.12em] text-[#555555] md:text-xs"
                                >
                                    {service}
                                    {index !== services.length - 1 && (
                                        <span className="text-[#BBBBBB]">/</span>
                                    )}
                                </span>
                            ))}
                        </div>
                    </div>
                </TextReveal>

            </div>
        </section>
    );
}
