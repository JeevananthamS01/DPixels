"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { projects, type PortfolioProject } from "@/lib/content/projects";

/*
 * All 22 rows, measured from the recording on a 1920px-wide screen.
 * cols = card widths, h = row height, slider = which card compares two images.
 */
type Row = { cols: number[]; h: number; slider?: number };

const ROWS: Row[] = [
  { cols: [1218, 593], h: 817 },
  { cols: [906, 906], h: 481 },
  { cols: [593, 594, 593], h: 797 },
  { cols: [906, 906], h: 636 },
  { cols: [436, 906, 436], h: 551 },
  { cols: [1218, 593], h: 816 },
  { cols: [436, 906, 436], h: 551 },
  { cols: [593, 1218], h: 817 },
  { cols: [906, 906], h: 609 },
  { cols: [1843], h: 561 },
  { cols: [906, 906], h: 609 },
  { cols: [436, 906, 436], h: 568 },
  { cols: [906, 906], h: 515 },
  { cols: [593, 1218], h: 690 },
  { cols: [906, 906], h: 515 },
  { cols: [1218, 593], h: 745 },
  { cols: [906, 906], h: 515 },
  { cols: [436, 906, 436], h: 515 },
  { cols: [1062, 749], h: 709, slider: 1 },
  { cols: [593, 1218], h: 595, slider: 1 },
  { cols: [1218, 593], h: 699 },
  { cols: [750, 1061], h: 754 },
];

const CONTENT_WIDTH = 1843;
const GAP = "gap-[clamp(8px,1.667vw,10px)]";
const PAD_X = "px-[clamp(12px,1.667vw,32px)]";

/* next/image needs a leading slash: "images/a.jpg" -> "/images/a.jpg" */
const toSrc = (path: string) =>
  /^(https?:\/\/|\/)/.test(path) ? path : `/${path}`;

/* Repeats your projects so every layout is filled */
const at = (i: number) => projects[i % projects.length];
/* Projects with before/after images are used for the slider tiles */
const comparable = projects.filter((p) => p.comparison);

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function Photo({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={toSrc(src)}
      alt={alt}
      fill
      draggable={false}
      sizes="(min-width: 768px) 66vw, 100vw"
      className="select-none object-cover"
    />
  );
}

/* Loads and plays only while on screen, so 48 tiles stay light */
function Clip({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      src={toSrc(src)}
      poster={toSrc(poster)}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

type CardProps = {
  project: PortfolioProject;
  slider?: boolean;
  delay?: number;
};

function Card({ project, slider = false, delay = 0 }: CardProps) {
  const { ref, visible } = useReveal();
  const [split, setSplit] = useState(50);
  const href = `/work/${project.slug}`;
  const { comparison, video } = project;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`group relative min-h-0 min-w-0 overflow-hidden transition-opacity duration-700 motion-reduce:transition-none aspect-[4/3] md:aspect-auto md:h-full ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {slider ? (
        <Photo
          src={comparison?.before.src ?? project.image}
          alt={comparison?.before.alt ?? project.alt}
        />
      ) : video ? (
        <Clip src={video.src} poster={video.poster.src} label={video.alt} />
      ) : (
        <Photo src={project.image} alt={project.alt} />
      )}

      {slider ? (
        <>
          {/* Right side of the divider shows the second image */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 0 0 ${split}%)` }}
          >
            <Photo
              src={comparison?.after.src ?? project.image}
              alt={comparison?.after.alt ?? ""}
            />
          </div>

          {/* Drag or click anywhere on the card; arrow keys work too */}
          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label={
              comparison
                ? `${project.title}: ${comparison.beforeLabel} and ${comparison.afterLabel}`
                : `Compare views of ${project.title}`
            }
            className="peer absolute inset-0 z-10 m-0 h-full w-full touch-pan-y cursor-pointer appearance-none bg-transparent opacity-0 [&::-moz-range-thumb]:w-px [&::-moz-range-thumb]:border-0 [&::-webkit-slider-thumb]:h-full [&::-webkit-slider-thumb]:w-px [&::-webkit-slider-thumb]:appearance-none"
          />

          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-white peer-focus-visible:w-[3px]"
            style={{ left: `${split}%` }}
          >
            <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-white" />
          </span>
        </>
      ) : (
        <Link
          href={href}
          aria-label={project.title}
          className="absolute inset-0 z-10"
        />
      )}

      {/* Hover caption */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/65 to-transparent px-4 pb-4 pt-20 text-white opacity-0 transition-opacity duration-500 group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
        <h3 className="font-display text-lg font-normal leading-tight">
          {slider ? (
            <Link href={href} className="pointer-events-auto">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>
        <p className="mt-1 font-body text-xs leading-tight">
          {project.location}
        </p>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  if (!projects.length) return null;

  let sliderCount = 0;

  let next = 0;
  const rows = ROWS.map((row) => {
    const start = next;
    next += row.cols.length;
    return { ...row, start };
  });

  return (
    <section
      data-dock-theme="light"
      id="work"
      className="w-full overflow-hidden bg-[#fff] py-[clamp(12px,1.667vw,20px)]"
    >
      <h2 className="sr-only">Selected works</h2>

      <div className={`flex flex-col ${GAP} ${PAD_X}`}>
        {rows.map(({ cols, h, slider, start }) => (
          <div
            key={start}
            style={
              {
                "--cols": cols.map((c) => `minmax(0,${c}fr)`).join(" "),
                "--ratio": `${CONTENT_WIDTH} / ${h}`,
              } as CSSProperties
            }
            className={`grid grid-cols-1 ${GAP} md:aspect-[var(--ratio)] md:grid-rows-1 md:[grid-template-columns:var(--cols)]`}
          >
            {cols.map((_, i) => {
              const isSlider = slider === i;
              const project =
                isSlider && comparable.length
                  ? comparable[sliderCount++ % comparable.length]
                  : at(start + i);
              return (
                <Card
                  key={start + i}
                  project={project}
                  slider={isSlider}
                  delay={i * 150}
                />
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
