
import type { Metadata } from "next";
import WorkProjects from "@/components/work/WorkProjects";
import { projects } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Work",
};

export default function WorkPage() {
  return (
    <main className="px-6 pb-20 pt-20 md:px-12">
      <h1 className="mb-16 font-serif text-6xl md:text-8xl">
        Work
      </h1>

      <WorkProjects projects={projects} />
    </main>
  );
}
