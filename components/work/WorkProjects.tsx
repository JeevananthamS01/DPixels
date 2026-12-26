
"use client";

import { useCallback, useState } from "react";
import ProjectCard from "@/components/work/ProjectCard";
import ProjectModal from "@/components/work/ProjectModal";
import type { PortfolioProject } from "@/lib/content/projects";

type WorkProjectsProps = {
    projects: PortfolioProject[];
};

export default function WorkProjects({ projects }: WorkProjectsProps) {
    const [selectedProject, setSelectedProject] =
        useState<PortfolioProject | null>(null);

    const closeModal = useCallback(() => {
        setSelectedProject(null);
    }, []);

    return (
        <section data-dock-theme="light" className="relative w-full overflow-hidden">
            <div className="grid gap-16 md:grid-cols-2">
                {projects.map((project, index) => (
                    <ProjectCard
                        key={project.slug}
                        project={project}
                        index={index}
                        onClick={() => setSelectedProject(project)}
                    />
                ))}
            </div>

            <ProjectModal
                project={selectedProject}
                onClose={closeModal}
            />
        </section>
    );
}
