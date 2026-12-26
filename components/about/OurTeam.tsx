
"use client";

import Image from "next/image";
import TextReveal from "@/components/animations/TextReveal";

export default function OurTeam() {
    return (
        <section className="relative w-full overflow-hidden bg-white px-5 py-24 sm:px-8 md:px-12 md:py-20 lg:px-16">
            <div className="mx-auto w-full">

                <TextReveal>
                    <div className="mb-16 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
                        <div>
                            <span className="font-body text-[10px] uppercase tracking-[0.3em] text-[#999999]">
                                The People Behind DPIXEL
                            </span>

                            <h2 className="mt-5 font-display text-5xl leading-none text-[#171717] sm:text-6xl md:text-7xl">
                                Our Core <span className="italic text-[#B9D52D]">Team.</span>
                            </h2>
                        </div>

                        <p className="max-w-sm font-body text-sm leading-7 text-[#777777]">
                            A collective of creative minds, technical thinkers and passionate
                            individuals bringing imagination to life.
                        </p>
                    </div>
                </TextReveal>

                <TextReveal delay={0.15}>
                    <div className="team-card-glow group relative mx-auto w-full max-w-4xl rounded-2xl p-[1px]">

                        <div className="team-card-inner relative aspect-[4/3] w-full">

                            <div className="team-card-face team-card-front absolute inset-0 overflow-hidden rounded-2xl bg-[#F6F6F4]">

                                <Image
                                    src="/images/about/our-team-img.jpg"
                                    alt="DPIXEL creative team"
                                    fill
                                    priority
                                    sizes="(max-width: 768px) 100vw, 900px"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 sm:p-10">
                                    <div>
                                        <span className="font-body text-[10px] uppercase tracking-[0.25em] text-[#D7E96A]">
                                            The Creative Collective
                                        </span>

                                        <h3 className="mt-3 font-display text-4xl text-white sm:text-5xl md:text-6xl">
                                            Meet Our Team.
                                        </h3>
                                    </div>

                                    <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/70 text-xl text-white transition-all duration-500 group-hover:border-[#B9D52D] group-hover:bg-[#B9D52D] group-hover:text-[#171717] md:flex">
                                        ↗
                                    </span>
                                </div>
                            </div>

                            <div className="team-card-face team-card-back absolute inset-0 overflow-hidden rounded-2xl border border-[#E8E8E5] bg-[#F6F6F4] p-7 sm:p-12">

                                <div className="flex h-full flex-col justify-between">

                                    <div className="flex items-center justify-between">
                                        <span className="font-body text-[10px] uppercase tracking-[0.25em] text-[#899C22]">
                                            Behind Every Pixel
                                        </span>

                                        <span className="font-body text-xs text-[#999999]">
                                            DPIXEL®
                                        </span>
                                    </div>

                                    <div className="max-w-2xl">
                                        <h3 className="font-display text-4xl leading-[1.08] text-[#171717] sm:text-5xl md:text-6xl">
                                            Different minds.
                                            <br />
                                            <span className="italic text-[#A8BE24]">
                                                One creative vision.
                                            </span>
                                        </h3>

                                        <p className="mt-7 max-w-xl font-body text-sm leading-8 text-[#777777] sm:text-base">
                                            Our team brings together passionate professionals
                                            with expertise in architecture, interior design,
                                            3D visualization and emerging technologies. We
                                            believe in sharing knowledge, exploring new ideas
                                            and creating visual experiences that go beyond
                                            expectations.
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between border-t border-[#171717]/10 pt-6">
                                        <span className="font-body text-[10px] uppercase tracking-[0.2em] text-[#777777]">
                                            Learning without Boundaries
                                        </span>
                                        <span className="text-xl text-[#A8BE24]">✳</span>
                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>
                </TextReveal>

                <div className="mt-7 flex items-center justify-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B9D52D]" />
                    <span className="font-body text-[9px] uppercase tracking-[0.2em] text-[#999999]">
                        Hover to discover our team
                    </span>
                </div>

            </div>
        </section>
    );
}
