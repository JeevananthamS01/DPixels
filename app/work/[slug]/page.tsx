// import Link from "next/link";
// import { notFound } from "next/navigation";
// import type { Metadata } from "next";
// import Media from "@/components/ui/Media";
// import CompareSlider from "@/components/work/CompareSlider";
// import MasonryGallery from "@/components/work/MasonryGallery";
// // import { getProject, projects } from "@/lib/content/projects";

// type Props = { params: Promise<{ slug: string }> };

// export function generateStaticParams() {
//   return projects.map((p) => ({ slug: p.slug }));
// }

// export async function generateMetadata({ params }: Props): Promise<Metadata> {
//   const { slug } = await params;
//   const project = getProject(slug);
//   return project ? { title: project.title, description: project.summary } : {};
// }

// export default async function ProjectPage({ params }: Props) {
//   const { slug } = await params;
//   const project = getProject(slug);
//   if (!project) notFound();

//   const index = projects.findIndex((p) => p.slug === slug);
//   const next = projects[(index + 1) % projects.length];

//   return (
//     <main>
//       <section className="relative h-svh">
//         <Media image={project.hero[0]} fill priority sizes="100vw" className="object-cover" />
//       </section>

//       <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-12 md:px-12">
//         <h1 className="font-serif text-5xl md:col-span-7 md:text-7xl">{project.title}</h1>
//         <dl className="space-y-3 text-sm md:col-span-4 md:col-start-9">
//           <div>
//             <dt className="opacity-60">Location</dt>
//             <dd>{project.location}</dd>
//           </div>
//           <div>
//             <dt className="opacity-60">Year</dt>
//             <dd>{project.year}</dd>
//           </div>
//         </dl>
//         <p className="text-lg leading-relaxed md:col-span-7">{project.summary}</p>
//       </section>

//       {project.comparison && (
//         <section className="px-6 pb-24 md:px-12">
//           <CompareSlider {...project.comparison} />
//         </section>
//       )}

//       <section className="px-6 pb-32 md:px-12">
//         <MasonryGallery items={project.gallery} />
//       </section>

//       <section className="border-t border-ink/20 px-6 py-24 md:px-12">
//         <Link href={`/work/${next.slug}`} className="font-serif text-4xl md:text-6xl">
//           Next: {next.title} →
//         </Link>
//       </section>
//     </main>
//   );
// }
