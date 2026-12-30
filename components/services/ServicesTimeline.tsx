// "use client";

// import { useEffect, useRef, useState } from "react";
// import Image from "next/image";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// const services = [
//     {
//         number: "01",
//         title: "Architectural\nVisualization",
//         description:
//             "Transform architectural concepts into compelling visual experiences with highly realistic 3D renders that bring every detail, material and space to life.",
//         tag: "Architecture",
//         image: "/images/services/service-img-1.jpg",
//         alt: "Photorealistic architectural exterior visualization",
//     },
//     {
//         number: "02",
//         title: "Interior\nDesign",
//         description:
//             "Thoughtfully designed interior spaces that balance aesthetics, functionality and atmosphere, shaped around your vision and requirements.",
//         tag: "Interior Spaces",
//         image: "/images/services/service-img-1.jpg",
//         alt: "Contemporary luxury interior design visualization",
//     },
//     {
//         number: "03",
//         title: "Product\nVisualization",
//         description:
//             "Showcase products through detailed 3D visualizations, realistic materials and carefully crafted lighting that communicate their true character.",
//         tag: "Product",
//         image: "/images/services/service-img-1.jpg",
//         alt: "Premium product CGI visualization",
//     },
//     {
//         number: "04",
//         title: "3D Renders\n& Animation",
//         description:
//             "From photorealistic stills to cinematic audiovisual presentations, we create engaging visual stories that make ideas easier to experience.",
//         tag: "CGI & Animation",
//         image: "/images/services/service-img-1.jpg",
//         alt: "Cinematic 3D architectural rendering",
//     },
//     {
//         number: "05",
//         title: "3D Walkthrough\nExperiences",
//         description:
//             "Take your audience inside spaces before they exist with immersive walkthroughs that communicate design, scale and spatial experience.",
//         tag: "Immersive Media",
//         image: "/images/services/service-img-1.jpg",
//         alt: "Immersive 3D architectural walkthrough",
//     },
//     {
//         number: "06",
//         title: "AR / VR\nExperiences",
//         description:
//             "Explore the possibilities of augmented and virtual reality to create interactive, immersive ways of experiencing architecture and products.",
//         tag: "Emerging Technology",
//         image: "/images/services/service-img-1.jpg",
//         alt: "Virtual reality architectural experience",
//     },
//     {
//         number: "07",
//         title: "Drone + CGI\nVisualization",
//         description:
//             "Combine real-world aerial perspectives with CGI to create realistic visual presentations that connect proposed designs with their surroundings.",
//         tag: "Aerial Visualization",
//         image: "/images/services/service-img-1.jpg",
//         alt: "Aerial architectural CGI visualization",
//     },
// ];

// type ServiceTab = "our" | "other";

// export default function ServicesTimeline() {
//     const [activeTab, setActiveTab] = useState<ServiceTab>("our");

//     const sectionRef = useRef<HTMLElement>(null);
//     const lineRef = useRef<HTMLDivElement>(null);

//     useEffect(() => {
//         gsap.registerPlugin(ScrollTrigger);

//         const section = sectionRef.current;
//         const line = lineRef.current;

//         if (!section || !line || activeTab !== "our") return;

//         const ctx = gsap.context(() => {
//             gsap.fromTo(
//                 line,
//                 { scaleY: 0 },
//                 {
//                     scaleY: 1,
//                     ease: "none",
//                     scrollTrigger: {
//                         trigger: section,
//                         start: "top 65%",
//                         end: "bottom 80%",
//                         scrub: 1,
//                     },
//                 }
//             );

//             gsap.utils
//                 .toArray<HTMLElement>(".service-timeline-item")
//                 .forEach((item) => {
//                     const direction =
//                         item.dataset.side === "left" ? -55 : 55;

//                     gsap.fromTo(
//                         item,
//                         {
//                             opacity: 0,
//                             y: 35,
//                             x: direction,
//                         },
//                         {
//                             opacity: 1,
//                             y: 0,
//                             x: 0,
//                             duration: 1,
//                             ease: "power3.out",
//                             scrollTrigger: {
//                                 trigger: item,
//                                 start: "top 85%",
//                                 toggleActions: "play none none reverse",
//                             },
//                         }
//                     );
//                 });
//         }, section);

//         return () => ctx.revert();
//     }, [activeTab]);

//     return (
//         <section data-dock-theme="light"
//             ref={sectionRef}
//             className="relative overflow-hidden bg-white px-6 py-28 md:px-12 md:py-20"
//         >
//             <div className="mx-auto max-w-[1440px]">

//                 {/* Section Heading */}
//                 <div className="mb-16 text-center md:mb-24">
//                     <span className="mb-6 inline-flex items-center gap-3 font-body text-[10px] uppercase tracking-[0.25em] text-black/45">
//                         <span className="h-px w-8 bg-black/40" />
//                         What We Create
//                         <span className="h-px w-8 bg-black/40" />
//                     </span>

//                     <h2 className="font-display text-5xl font-normal leading-[1.05] tracking-tight text-[#171717] sm:text-6xl md:text-[70px]">
//                         Ideas into
//                         <br />
//                         <span className="italic text-[#CEDC3B]">
//                             experiences.
//                         </span>
//                     </h2>

//                     <p className="mx-auto mt-8 max-w-lg font-body text-sm leading-7 text-black/55 md:text-base">
//                         A creative approach to visualization, design and technology.
//                         We turn ambitious ideas into visual experiences that connect,
//                         communicate and inspire.
//                     </p>
//                 </div>

//                 {/* Tabs */}
//                 <div className="mb-24 flex justify-center md:mb-36">
//                     <div className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-[#F7F7F5] p-1.5">
//                         <button
//                             type="button"
//                             onClick={() => setActiveTab("our")}
//                             className={`rounded-full px-6 py-3 font-body text-[10px] uppercase tracking-[0.16em] transition-all duration-300 md:px-10 ${activeTab === "our"
//                                 ? "bg-[#171717] text-white shadow-md"
//                                 : "text-black/50 hover:text-black"
//                                 }`}
//                         >
//                             Our Services
//                         </button>

//                         <button
//                             type="button"
//                             onClick={() => setActiveTab("other")}
//                             className={`rounded-full px-6 py-3 font-body text-[10px] uppercase tracking-[0.16em] transition-all duration-300 md:px-10 ${activeTab === "other"
//                                 ? "bg-[#171717] text-white shadow-md"
//                                 : "text-black/50 hover:text-black"
//                                 }`}
//                         >
//                             Other Services
//                         </button>
//                     </div>
//                 </div>

//                 {/* Our Services Timeline */}
//                 {activeTab === "our" && (
//                     <div className="relative">

//                         {/* Timeline Base */}
//                         <div className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-black/10 md:block" />

//                         {/* Animated Timeline */}
//                         <div
//                             ref={lineRef}
//                             className="absolute left-1/2 top-0 hidden h-full w-px origin-top -translate-x-1/2 bg-black md:block"
//                         />

//                         <div className="space-y-20 md:space-y-36">
//                             {services.map((service, index) => {
//                                 const isLeft = index % 2 === 0;

//                                 return (
//                                     <div
//                                         key={service.number}
//                                         data-side={isLeft ? "left" : "right"}
//                                         className="service-timeline-item relative grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_100px_1fr] md:gap-0"
//                                     >
//                                         {/* Service Information */}
//                                         <div
//                                             className={`order-1 ${isLeft
//                                                 ? "md:col-start-1 md:row-start-1 md:pr-16 md:text-right"
//                                                 : "md:col-start-3 md:row-start-1 md:pl-16 md:text-left"
//                                                 }`}
//                                         >
//                                             <div
//                                                 className={`flex flex-col ${isLeft
//                                                     ? "md:items-end"
//                                                     : "md:items-start"
//                                                     }`}
//                                             >
//                                                 <span className="mb-5 font-body text-[10px] uppercase tracking-[0.2em] text-black/40">
//                                                     {service.tag}
//                                                 </span>

//                                                 <h3 className="whitespace-pre-line font-display text-4xl font-normal leading-[1.05] tracking-tight text-[#171717] sm:text-5xl md:text-6xl">
//                                                     {service.title}
//                                                 </h3>

//                                                 <p className="mt-6 max-w-md font-body text-sm leading-7 text-black/55">
//                                                     {service.description}
//                                                 </p>

//                                                 <span className="mt-8 inline-flex items-center gap-3 border-b border-black/30 pb-2 font-body text-[10px] uppercase tracking-[0.18em] text-black">
//                                                     Explore Service
//                                                     <span>↗</span>
//                                                 </span>
//                                             </div>
//                                         </div>

//                                         {/* Timeline Marker */}
//                                         <div className="absolute -left-2 top-0 z-20 hidden md:relative md:left-auto md:col-start-2 md:row-start-1 md:flex md:justify-center">
//                                             <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white font-body text-[9px] text-black transition-all duration-500 hover:scale-110 hover:border-black">
//                                                 {service.number}
//                                             </div>
//                                         </div>

//                                         {/* Opposite Side Image Card */}
//                                         <div
//                                             className={`group relative order-2 ${isLeft
//                                                 ? "md:col-start-3 md:row-start-1 md:pl-10"
//                                                 : "md:col-start-1 md:row-start-1 md:pr-10"
//                                                 }`}
//                                         >
//                                             <div className="relative rounded-2xl border border-black/[0.06] bg-white p-3 shadow-[0_12px_50px_rgba(0,0,0,0.045)] transition-all duration-700 ease-out group-hover:-translate-y-2 group-hover:shadow-[0_24px_65px_rgba(0,0,0,0.10)] md:p-4">

//                                                 {/* Image */}
//                                                 <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-[#F2F2F0]">
//                                                     <Image
//                                                         src={service.image}
//                                                         alt={service.alt}
//                                                         fill
//                                                         sizes="(max-width: 768px) 100vw, 42vw"
//                                                         className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
//                                                     />

//                                                     <div className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/10" />

//                                                     {/* Image Number */}
//                                                     <span className="absolute left-5 top-5 font-body text-[10px] uppercase tracking-[0.2em] text-white">
//                                                         DPIXEL / {service.number}
//                                                     </span>

//                                                     {/* Floating Bubble */}
//                                                     <div className="absolute bottom-5 right-5 flex h-14 w-14 translate-y-4 scale-75 items-center justify-center rounded-full border border-white/70 bg-white/90 opacity-0 shadow-lg backdrop-blur-md transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 md:h-16 md:w-16">
//                                                         <span className="font-body text-xl text-black transition-transform duration-500 group-hover:rotate-45">
//                                                             ↗
//                                                         </span>
//                                                     </div>
//                                                 </div>

//                                                 {/* Image Card Footer */}
//                                                 <div className="flex items-center justify-between px-2 pb-1 pt-5">
//                                                     <span className="font-body text-[9px] uppercase tracking-[0.18em] text-black/40">
//                                                         Design Pixels
//                                                     </span>

//                                                     <span className="font-body text-[10px] uppercase tracking-[0.15em] text-black/50">
//                                                         {service.tag}
//                                                     </span>
//                                                 </div>
//                                             </div>
//                                         </div>

//                                         {/* Mobile Timeline Marker */}
//                                         <div className="absolute -left-2 top-0 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-black/15 bg-white font-body text-[8px] text-black md:hidden">
//                                             {service.number}
//                                         </div>
//                                     </div>
//                                 );
//                             })}
//                         </div>
//                     </div>
//                 )}

//                 {/* Other Services */}
//                 {activeTab === "other" && (
//                     <div className="flex min-h-[420px] flex-col items-center justify-center border-y border-black/10 text-center">
//                         <span className="mb-6 font-body text-[10px] uppercase tracking-[0.25em] text-black/40">
//                             More to discover
//                         </span>

//                         <h3 className="font-display text-4xl font-normal text-[#171717] md:text-6xl">
//                             Something new is
//                             <br />
//                             <span className="italic text-black/40">
//                                 taking shape.
//                             </span>
//                         </h3>

//                         <p className="mt-6 max-w-md font-body text-sm leading-7 text-black/50">
//                             We are preparing more creative possibilities.
//                             Stay tuned for what comes next.
//                         </p>
//                     </div>
//                 )}

//                 {/* Bottom Statement */}
//                 <div className="mt-32 border-t border-black/10 pt-10 text-center md:mt-48">
//                     <p className="font-display text-3xl italic text-black/55 md:text-5xl">
//                         Design beyond imagination.
//                     </p>
//                 </div>
//             </div>
//         </section>
//     );
// }