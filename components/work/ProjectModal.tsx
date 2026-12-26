
"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { PortfolioProject } from "@/lib/content/projects";

type ProjectModalProps = {
    project: PortfolioProject | null;
    onClose: () => void;
};

export default function ProjectModal({
    project,
    onClose,
}: ProjectModalProps) {
    useEffect(() => {
        if (!project) return;

        const previousOverflow = document.body.style.overflow;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [project, onClose]);

    if (!project) return null;

    const imageSrc = project.image.startsWith("/")
        ? project.image
        : `/${project.image}`;

    return (
        <div
            className="fixed inset-0 z-[100] overflow-y-auto bg-black/80 p-0 backdrop-blur-sm md:p-4"
            onClick={onClose}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-label={`${project.title} project details`}
                className="relative mx-auto min-h-full w-full max-w-[1440px] overflow-hidden bg-neutral-900 md:rounded-sm"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="relative flex min-h-[85svh] items-end overflow-hidden md:min-h-[90svh]">
                    <Image
                        src={imageSrc}
                        alt={project.alt || project.title}
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10" />

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close project preview"
                        className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-black/20 text-3xl font-light text-white backdrop-blur-md transition-colors duration-300 hover:bg-white hover:text-black md:right-8 md:top-8"
                    >
                        ×
                    </button>

                    <div className="relative z-10 w-full px-6 pb-12 pt-32 text-white md:px-12 md:pb-16 lg:px-20">
                        <div className="mb-6 flex items-center gap-3">
                            <span className="h-px w-8 bg-white" />
                            <span className="font-body text-[10px] uppercase tracking-[0.2em] text-white/80 md:text-xs">
                                Project Overview
                            </span>
                        </div>

                        <p className="mb-4 font-body text-xs uppercase tracking-[0.18em] text-white/70 md:text-sm">
                            {project.category}
                        </p>

                        <h2 className="max-w-5xl font-display text-5xl font-normal leading-[0.95] md:text-7xl lg:text-8xl">
                            {project.title}
                        </h2>

                        {project.summary && (
                            <p className="mt-6 max-w-2xl font-body text-sm leading-relaxed text-white/75 md:text-base">
                                {project.summary}
                            </p>
                        )}

                        <div className="mt-10 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/30 pt-6 md:grid-cols-3">
                            <div>
                                <p className="mb-2 font-body text-[10px] uppercase tracking-[0.16em] text-white/50">
                                    Category
                                </p>
                                <p className="font-body text-sm md:text-base">
                                    {project.category}
                                </p>
                            </div>

                            <div>
                                <p className="mb-2 font-body text-[10px] uppercase tracking-[0.16em] text-white/50">
                                    Location
                                </p>
                                <p className="font-body text-sm md:text-base">
                                    {project.location}
                                </p>
                            </div>

                            <div>
                                <p className="mb-2 font-body text-[10px] uppercase tracking-[0.16em] text-white/50">
                                    Year
                                </p>
                                <p className="font-body text-sm md:text-base">
                                    {project.year}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-between border-t border-white/20 px-6 py-6 text-white md:px-12">
                    <span className="font-body text-xs uppercase tracking-widest text-white/50">
                        DPIXEL — Selected Work
                    </span>

                    <button
                        type="button"
                        onClick={onClose}
                        className="font-body text-xs uppercase tracking-widest transition-opacity hover:opacity-50"
                    >
                        Close Project ×
                    </button>
                </div>
            </section>
        </div>
    );
}
