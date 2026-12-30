import AboutSection from "@/components/hero/AboutSection";
import CompanyMarquee from "@/components/hero/CompanyMarquee";
import HeroSlider from "@/components/hero/HeroSlider";
import ProjectsSection from "@/components/hero/ProjectsSection";

export default function Home() {
  return (
    <main className="relative">
      {/* Sticky Hero */}
      <div className="sticky top-0 z-0 h-svh w-full">
        <HeroSlider />
      </div>

      {/* Scrolling Content */}
      <div className="relative z-10 -mt-[100svh]">
        <div className="h-svh pointer-events-none" />

        <section data-dock-theme="light" className="relative bg-white">
          <AboutSection />
        </section>

        <section data-dock-theme="light" className="relative bg-white">
          <ProjectsSection />
        </section>

        <section data-dock-theme="light" className="relative bg-white">
          <CompanyMarquee />
        </section>
      </div>
    </main>
  );
}
