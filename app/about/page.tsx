import AboutHero from "@/components/about/AboutHero";
import MissionVision from "@/components/about/MissionVision";
import OurTeam from "@/components/about/OurTeam";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <div data-dock-theme="light">
        <AboutHero />
      </div>
      <div data-dock-theme="dark">
        <MissionVision />
      </div>
      <div data-dock-theme="light">
        <OurTeam />
      </div>
    </>
  );
}
