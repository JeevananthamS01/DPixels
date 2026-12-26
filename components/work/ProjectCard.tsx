
import Image from "next/image";
import type { PortfolioProject } from "@/lib/content/projects";

type ProjectCardProps = {
  project: PortfolioProject;
  index?: number;
  className?: string;
  aspectClassName?: string;
  onClick?: () => void;
};

export default function ProjectCard({
  project,
  index = 0,
  className = "",
  aspectClassName = "aspect-[4/3]",
  onClick,
}: ProjectCardProps) {
  const imageSrc = project.image.startsWith("/")
    ? project.image
    : `/${project.image}`;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View ${project.title} project`}
      className={`group relative block w-full overflow-hidden bg-[#F5F5F3] text-left ${className}`}
    >
      <div className={`relative overflow-hidden rounded-md ${aspectClassName}`}>
        <Image
          src={imageSrc}
          alt={project.alt || project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="rounded-sm object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
        />

        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/35" />

        <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-100 transition-opacity duration-500 md:p-7 md:opacity-0 md:group-hover:opacity-100">
          <div className="translate-y-0 transition-transform duration-500 md:translate-y-5 md:group-hover:translate-y-0">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-body text-[10px] uppercase tracking-[0.18em] text-white">
                {project.category}
              </span>

              <span className="font-body text-xs text-white/80">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h2 className="font-display text-3xl font-normal leading-tight text-white md:text-4xl">
              {project.title}
            </h2>

            <div className="mt-4 flex items-center justify-between border-t border-white/30 pt-3">
              <span className="font-body text-xs text-white/80">
                {project.location} · {project.year}
              </span>

              <span className="text-lg text-white">↗</span>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
