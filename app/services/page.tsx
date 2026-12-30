import type { Metadata } from "next";
import ServiceHero from "@/components/services/ServiceHero";
// import ServicesTimeline from "@/components/services/ServicesTimeline";

export const metadata: Metadata = {
    title: "Services",
    description:
        "Explore DPIXEL's architectural and interior visualization services.",
};

export default function ServicesPage() {
    return (
        <main>
            <ServiceHero />
            {/* <ServicesTimeline /> */}
        </main>
    );
}
