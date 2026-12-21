import CompanyMarquee from "@/components/hero/CompanyMarquee";
import HeroSlider from "@/components/hero/HeroSlider";
import ProjectsSection from "@/components/hero/ProjectsSection";

export default function Home() {

  return (
    <main>
      <HeroSlider />
      <ProjectsSection />
      <CompanyMarquee />
    </main>
  );
}