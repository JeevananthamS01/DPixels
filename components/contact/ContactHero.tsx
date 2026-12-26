
"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import TextReveal from "@/components/animations/TextReveal";

export default function ContactHero() {
    const sectionRef = useRef<HTMLElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            if (!sectionRef.current || !imageRef.current) return;

            const image = imageRef.current;

            gsap.fromTo(
                image,
                { yPercent: -8 },
                {
                    yPercent: 8,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1,
                    },
                }
            );

            ScrollTrigger.refresh();
        },
        { scope: sectionRef }
    );

    return (
        <section data-dock-theme="light"
            ref={sectionRef}
            className="relative w-full overflow-hidden bg-white px-5 pb-16 pt-36 sm:px-8 md:px-12 md:pb-24 md:pt-20 lg:px-16"
        >
            <div className="mx-auto w-[1440px] mt-20">

                <TextReveal>
                    <div className="mb-12 flex items-center justify-between border-b border-[#E8E8E5] pb-5">
                        <span className="font-body text-[10px] uppercase tracking-[0.3em] text-[#777777]">
                            DPIXEL / GET IN TOUCH
                        </span>

                        <span className="font-body text-[10px] text-[#999999]">
                            LET'S CREATE SOMETHING GREAT
                        </span>
                    </div>
                </TextReveal>

                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">

                    <div className="relative z-10">

                        <TextReveal>
                            <span className="font-body text-[10px] uppercase tracking-[0.3em] text-[#999999]">
                                Have a vision? Let's bring it to life.
                            </span>
                        </TextReveal>

                        <TextReveal delay={0.1}>
                            <h1 className="mt-8 font-display text-[clamp(58px,8vw,112px)] font-normal leading-[0.91] tracking-[-0.045em] text-[#171717]">
                                Let's create something
                                <br />
                                <span className="italic text-[#B9D52D]">
                                    extraordinary.
                                </span>
                            </h1>
                        </TextReveal>

                        <TextReveal delay={0.2}>
                            <p className="mt-9 max-w-lg font-body text-sm leading-8 text-[#777777] sm:text-base">
                                Every remarkable project begins with a conversation.
                                Whether you have an architectural concept, a creative
                                challenge or an idea waiting to take shape, we'd love
                                to hear from you.
                            </p>
                        </TextReveal>

                        <TextReveal delay={0.3}>
                            <div className="mt-10 flex flex-wrap items-center gap-5">

                                <Link
                                    href="#contact-form"
                                    className="group inline-flex h-14 items-center gap-10 rounded-full bg-[#B9D52D] px-7 font-body text-[10px] uppercase tracking-[0.18em] text-white shadow-lg transition-colors duration-300 hover:bg-white hover:text-[#171717]"
                                >
                                    Start a Conversation
                                    <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                                        ↗
                                    </span>
                                </Link>

                                <span className="font-body text-[10px] uppercase tracking-[0.15em] text-[#999999]">
                                    Beyond the Blueprint.
                                </span>

                            </div>
                        </TextReveal>

                    </div>

                    <TextReveal delay={0.2}>
                        <div className="relative">

                            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#F6F6F4] shadow-2xl">

                                <div
                                    ref={imageRef}
                                    className="absolute -inset-y-[12%] inset-x-0 will-change-transform"
                                >
                                    <Image
                                        src="/images/contact/hero-img.jpg"
                                        alt="Contemporary architectural visualization by DPIXEL"
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 45vw"
                                        className="object-cover"
                                    />
                                </div>

                                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                                    <span className="font-body text-[9px] uppercase tracking-[0.2em] text-white">
                                        Design · Imagine · Visualize
                                    </span>
                                    <span className="font-display text-4xl text-white">
                                        D.
                                    </span>
                                </div>

                            </div>

                            <div className="absolute -bottom-4 -left-4 -z-10 h-32 w-32 border-b border-l border-[#B9D52D]" />

                            <div className="absolute -right-3 -top-3 h-16 w-16 bg-[#B9D52D] opacity-90" />

                        </div>
                    </TextReveal>

                </div>

                <TextReveal delay={0.4}>
                    <div className="mt-24 grid grid-cols-2 gap-8 border-t border-[#E8E8E5] pt-8 md:grid-cols-4 md:gap-5">

                        {[
                            ["01", "Architectural Visualization"],
                            ["02", "Interior Visualization"],
                            ["03", "3D Walkthroughs"],
                            ["04", "CGI & Immersive Experiences"],
                        ].map(([number, label]) => (
                            <div key={number} className="flex flex-col gap-3">
                                <span className="font-body text-[10px] text-[#B9D52D]">
                                    {number}
                                </span>
                                <span className="max-w-[170px] font-body text-xs leading-6 text-[#777777]">
                                    {label}
                                </span>
                            </div>
                        ))}

                    </div>
                </TextReveal>

            </div>
        </section>
    );
}
