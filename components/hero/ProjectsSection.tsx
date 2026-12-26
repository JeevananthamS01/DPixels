
"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ProjectCard from "@/components/work/ProjectCard";
import ScrollReveal from "@/components/animations/ScrollReveal";
import TextReveal from "@/components/animations/TextReveal";

import { projects } from "@/lib/content/projects";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ProjectsSection() {
    const sectionRef = useRef<HTMLElement>(null);

    const firstCycle = projects.slice(0, 11);
    const secondCycle = projects.slice(11, 22);

    // useGSAP(
    //     () => {
    //         const sections = gsap.utils.toArray<HTMLElement>(
    //             ".portfolio-parallax"
    //         );

    //         // sections.forEach((section) => {
    //         //     const left = section.querySelector(".portfolio-left-track");
    //         //     const right = section.querySelector(".portfolio-right-track");

    //         //     if (left) {
    //         //         gsap.fromTo(
    //         //             left,
    //         //             { y: 70 },
    //         //             {
    //         //                 y: -70,
    //         //                 ease: "none",
    //         //                 scrollTrigger: {
    //         //                     trigger: section,
    //         //                     start: "top bottom",
    //         //                     end: "bottom top",
    //         //                     scrub: 1,
    //         //                 },
    //         //             }
    //         //         );
    //         //     }

    //         //     if (right) {
    //         //         gsap.fromTo(
    //         //             right,
    //         //             { y: -70 },
    //         //             {
    //         //                 y: 70,
    //         //                 ease: "none",
    //         //                 scrollTrigger: {
    //         //                     trigger: section,
    //         //                     start: "top bottom",
    //         //                     end: "bottom top",
    //         //                     scrub: 1,
    //         //                 },
    //         //             }
    //         //         );
    //         //     }
    //         // });
    //     },
    //     { scope: sectionRef }
    // );

    const renderCycle = (items: typeof projects, offset: number) => {
        if (items.length < 11) return null;

        return (
            <>
                {/* ONE FULL-WIDTH IMAGE */}
                <div className="mb-24 md:mb-10">
                    <ScrollReveal direction="bottom">
                        <ProjectCard
                            project={items[0]}
                            index={offset}
                            aspectClassName="aspect-[16/7]"
                        />
                    </ScrollReveal>
                </div>

                {/* TWO IMAGE CARDS */}
                <div className="mb-24 grid grid-cols-1 items-start gap-5 md:mb-10 md:grid-cols-2 md:gap-8 lg:gap-10">
                    <div className="md:mt-0">
                        <ScrollReveal direction="left">
                            <ProjectCard
                                project={items[1]}
                                index={offset + 1}
                                aspectClassName="aspect-[5/5]"
                            />
                        </ScrollReveal>
                    </div>

                    <div>
                        <ScrollReveal direction="right" delay={0.15}>
                            <ProjectCard
                                project={items[2]}
                                index={offset + 2}
                                aspectClassName="aspect-[5/5]"
                            />
                        </ScrollReveal>
                    </div>
                </div>

                {/* THREE UNEVEN IMAGE CARDS */}
                <div className="mb-10 grid grid-cols-1 items-start gap-5 md:mb-10 md:grid-cols-12 md:gap-7 lg:gap-10">
                    <div className="md:col-span-4">
                        <ScrollReveal direction="left">
                            <ProjectCard
                                project={items[3]}
                                index={offset + 3}
                                aspectClassName="aspect-[5/5]"
                            />
                        </ScrollReveal>
                    </div>

                    <div className="md:col-span-4">
                        <ScrollReveal direction="bottom" delay={0.15}>
                            <ProjectCard
                                project={items[4]}
                                index={offset + 4}
                                aspectClassName="aspect-[5/5]"
                            />
                        </ScrollReveal>
                    </div>

                    <div className="md:col-span-4">
                        <ScrollReveal direction="right" delay={0.25}>
                            <ProjectCard
                                project={items[5]}
                                index={offset + 5}
                                aspectClassName="aspect-[5/5]"
                            />
                        </ScrollReveal>
                    </div>
                </div>

                {/* LEFT IMAGES + CENTRE VIDEO + RIGHT IMAGES */}
                <div className="portfolio-parallax relative mb-32 md:mb-10">
                    <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[0.9fr_1.2fr_0.9fr] md:gap-6 lg:gap-10">

                        {/* LEFT SIDE */}
                        <div className="portfolio-left-track flex flex-col gap-8 md:gap-10">
                            <ScrollReveal direction="left">
                                <ProjectCard
                                    project={items[6]}
                                    index={offset + 6}
                                    aspectClassName="aspect-[5/5]"
                                />
                            </ScrollReveal>

                            <ScrollReveal direction="top" delay={0.15}>
                                <ProjectCard
                                    project={items[7]}
                                    index={offset + 7}
                                    aspectClassName="aspect-[5/5]"
                                />
                            </ScrollReveal>
                        </div>

                        {/* CENTRE VIDEO */}
                        <div className="relative md:sticky md:top-10">
                            <ScrollReveal direction="bottom">
                                <div className="relative aspect-[5/5] rounded-md overflow-hidden bg-[#F5F5F3]">
                                    <video
                                        src="video/banner-video.mp4"
                                        poster="/images/portfolio-reel-poster.jpg"
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        className="absolute inset-0 h-full w-full object-cover"
                                    />

                                    <div className="absolute inset-0 bg-black/10" />

                                    <div className="absolute bottom-6 left-6">
                                        <span className="font-body text-[10px] uppercase tracking-[0.2em] text-white">
                                            DPIXEL — Motion & Vision
                                        </span>
                                    </div>
                                </div>
                            </ScrollReveal>
                        </div>

                        {/* RIGHT SIDE */}
                        <div className="portfolio-right-track flex flex-col gap-8 md:gap-10">
                            <ScrollReveal direction="right">
                                <ProjectCard
                                    project={items[8]}
                                    index={offset + 8}
                                    aspectClassName="aspect-[5/5]"
                                />
                            </ScrollReveal>

                            <ScrollReveal direction="bottom" delay={0.15}>
                                <ProjectCard
                                    project={items[9]}
                                    index={offset + 9}
                                    aspectClassName="aspect-[5/5]"
                                />
                            </ScrollReveal>
                        </div>
                    </div>
                </div>

                {/* ONE FINAL IMAGE */}
                <div className="mb-24 md:mb-10">
                    <div className="mx-auto w-full md:w-[100%]">
                        <ScrollReveal direction="bottom">
                            <ProjectCard
                                project={items[10]}
                                index={offset + 10}
                                aspectClassName="aspect-[16/7]"
                            />
                        </ScrollReveal>
                    </div>
                </div>
            </>
        );
    };

    return (
        <section data-dock-theme="light"
            ref={sectionRef}
            id="work"
            className="w-full overflow-hidden px-5 pb-24 pt-24 sm:px-7 md:px-10 md:pb-0 md:pt-20 lg:px-8 xl:px-30"
        >
            <div className="mb-20 w-[1440px] flex items-end justify-between gap-5 md:mb-20">
                <div>
                    <TextReveal>
                        <span className="font-body text-[10px] uppercase tracking-[0.2em] text-[#777]">
                            DPIXEL — Selected Projects
                        </span>
                    </TextReveal>

                    <TextReveal delay={0.12}>
                        <h2 className="mt-4 font-display text-5xl font-normal tracking-tight text-[#171717] sm:text-6xl md:text-7xl lg:text-8xl">
                            Selected Works.
                        </h2>
                    </TextReveal>
                </div>

                <TextReveal delay={0.2}>
                    <span className="font-body text-xs text-[#777]">
                        01 — {String(Math.min(projects.length, 22)).padStart(2, "0")}
                    </span>
                </TextReveal>
            </div>

            {renderCycle(firstCycle, 0)}
            {renderCycle(secondCycle, 11)}
        </section>
    );
}
