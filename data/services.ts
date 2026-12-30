
export type ServiceData = {
    title: string;
    subtitle: string;
    description: string;
    heroImage: string;
    gallery: {
        image: string;
        title: string;
    }[];
};

export const services: Record<string, ServiceData> = {
    "3d-visualization": {
        title: "3D Visualization",
        subtitle: "Bringing imagination into reality.",
        description:
            "We transform concepts and architectural ideas into detailed, realistic visual experiences. Every frame is designed to communicate space, atmosphere and emotion.",
        heroImage: "/images/services/3d-visualization/hero.jpg",
        gallery: [
            { image: "/images/services/3d-visualization/01.jpg", title: "Living Spaces" },
            { image: "/images/services/3d-visualization/02.jpg", title: "Modern Interiors" },
            { image: "/images/services/3d-visualization/03.jpg", title: "Luxury Residences" },
            { image: "/images/services/3d-visualization/04.jpg", title: "Interior Details" },
            { image: "/images/services/3d-visualization/05.jpg", title: "Contemporary Spaces" },
            { image: "/images/services/3d-visualization/06.jpg", title: "Architectural Concepts" },
        ],
    },

    "interior-design": {
        title: "Interior Design",
        subtitle: "Spaces designed around life.",
        description:
            "We create thoughtful interiors that balance functionality, aesthetics and comfort. From concept development to the smallest details, every space has a purpose.",
        heroImage: "/images/services/interior-design/hero.jpg",
        gallery: [
            { image: "/images/services/interior-design/01.jpg", title: "Living Room" },
            { image: "/images/services/interior-design/02.jpg", title: "Bedroom Design" },
            { image: "/images/services/interior-design/03.jpg", title: "Kitchen Interiors" },
            { image: "/images/services/interior-design/04.jpg", title: "Luxury Spaces" },
            { image: "/images/services/interior-design/05.jpg", title: "Office Interiors" },
            { image: "/images/services/interior-design/06.jpg", title: "Interior Details" },
        ],
    },

    "architectural-design": {
        title: "Architectural Design",
        subtitle: "Designing spaces with purpose.",
        description:
            "We develop architectural concepts that bring together form, function and context. Our design approach focuses on creating meaningful and visually distinctive spaces.",
        heroImage: "/images/services/architectural-design/hero.jpg",
        gallery: [
            { image: "/images/services/architectural-design/01.jpg", title: "Modern Villas" },
            { image: "/images/services/architectural-design/02.jpg", title: "Residential Design" },
            { image: "/images/services/architectural-design/03.jpg", title: "Commercial Spaces" },
            { image: "/images/services/architectural-design/04.jpg", title: "Exterior Concepts" },
            { image: "/images/services/architectural-design/05.jpg", title: "Modern Architecture" },
            { image: "/images/services/architectural-design/06.jpg", title: "Architectural Details" },
        ],
    },

    "3d-walkthroughs": {
        title: "3D Walkthroughs",
        subtitle: "Experience the space before it exists.",
        description:
            "Explore architectural spaces through immersive visual journeys. Our walkthroughs communicate scale, movement, lighting and atmosphere through cinematic storytelling.",
        heroImage: "/images/services/3d-walkthroughs/hero.jpg",
        gallery: [
            { image: "/images/services/3d-walkthroughs/01.jpg", title: "Residential Walkthrough" },
            { image: "/images/services/3d-walkthroughs/02.jpg", title: "Interior Experience" },
            { image: "/images/services/3d-walkthroughs/03.jpg", title: "Luxury Projects" },
            { image: "/images/services/3d-walkthroughs/04.jpg", title: "Commercial Spaces" },
            { image: "/images/services/3d-walkthroughs/05.jpg", title: "Visual Journey" },
            { image: "/images/services/3d-walkthroughs/06.jpg", title: "Spatial Experience" },
        ],
    },

    "ar-vr": {
        title: "AR / VR",
        subtitle: "A new dimension of experience.",
        description:
            "We create interactive augmented and virtual reality experiences that help people explore, understand and connect with spaces in new ways.",
        heroImage: "/images/services/ar-vr/hero.jpg",
        gallery: [
            { image: "/images/services/ar-vr/01.jpg", title: "Virtual Spaces" },
            { image: "/images/services/ar-vr/02.jpg", title: "Immersive Interiors" },
            { image: "/images/services/ar-vr/03.jpg", title: "Interactive Experiences" },
            { image: "/images/services/ar-vr/04.jpg", title: "Virtual Architecture" },
            { image: "/images/services/ar-vr/05.jpg", title: "Digital Environments" },
            { image: "/images/services/ar-vr/06.jpg", title: "Spatial Interaction" },
        ],
    },

    "drone-cgi": {
        title: "Drone & CGI",
        subtitle: "A different perspective on every project.",
        description:
            "We combine aerial perspectives and computer-generated imagery to create compelling visual stories that showcase projects, environments and possibilities.",
        heroImage: "/images/services/drone-cgi/hero.jpg",
        gallery: [
            { image: "/images/services/drone-cgi/01.jpg", title: "Aerial Perspectives" },
            { image: "/images/services/drone-cgi/02.jpg", title: "Property Films" },
            { image: "/images/services/drone-cgi/03.jpg", title: "Cinematic CGI" },
            { image: "/images/services/drone-cgi/04.jpg", title: "Landscape Views" },
            { image: "/images/services/drone-cgi/05.jpg", title: "Exterior Visuals" },
            { image: "/images/services/drone-cgi/06.jpg", title: "Digital Production" },
        ],
    },
};
