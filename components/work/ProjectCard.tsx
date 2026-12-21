
import Link from "next/link";
import Image from "next/image";
import Media from "@/components/ui/Media";
import type { Project } from "@/types/content";

interface PortfolioProject {
  slug: string;
  title: string;
  category?: string;
  location: string;
  year: string;
  image?: string;
  alt?: string;
  hero?: Project["hero"];
}

type ProjectCardProps = {
  project: Project | PortfolioProject;
  index?: number;
  className?: string;
  aspectClassName?: string;
};

export default function ProjectCard({
  project,
  index = 0,
  className = "",
  aspectClassName = "aspect-[4/3]",
}: ProjectCardProps) {
  const image = "image" in project ? project.image : undefined;
  const hero = "hero" in project ? project.hero : undefined;

  const imageAlt = "alt" in project ? project.alt : project.title;

  if (!image && (!hero || !hero[0])) return null;

  return (
    <Link
      href={`/work/${project.slug}`}
      aria-label={`View ${project.title}`}
      className={`group relative block overflow-hidden bg-[#F5F5F3] ${className}`}
    >
      <div className={`relative overflow-hidden rounded-md ${aspectClassName}`}>
        {image ? (
          <Image
            src={image}
            alt={imageAlt || project.title}
            fill
            unoptimized
            sizes="100vw"
            className="object-cover rounded-sm transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
          />
        ) : hero?.[0] ? (
          <Media
            image={hero[0]}
            fill
            sizes="100vw"
            className="object-cover rounded-sm transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
          />
        ) : null}

        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/35" />

        <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-100 transition-opacity duration-500 md:p-7 md:opacity-0 md:group-hover:opacity-100">
          <div className="translate-y-0 transition-transform duration-500 md:translate-y-5 md:group-hover:translate-y-0">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-body text-[10px] uppercase tracking-[0.18em] text-white">
                {"category" in project
                  ? project.category || "Architectural Visualization"
                  : "Architectural Visualization"}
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
    </Link>
  );
}
