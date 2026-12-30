
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ServiceDetail from "@/components/services/ServiceDetail";
import { services } from "@/data/services";

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return Object.keys(services).map((slug) => ({
        slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const service = services[slug];

    if (!service) {
        return {
            title: "Service Not Found | DPIXEL",
        };
    }

    return {
        title: `${service.title} | DPIXEL`,
        description: service.description,
    };
}

export default async function ServicePage({ params }: Props) {
    const { slug } = await params;
    const service = services[slug];

    if (!service) {
        notFound();
    }

    return <ServiceDetail service={service} />;
}
