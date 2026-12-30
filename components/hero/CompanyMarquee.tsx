import Image from "next/image";
import { Marquee } from "@/components/ui/Marquee";

const logos = [
  { src: "/images/loop-imgs/img-1.jpg", alt: "Company 01" },
  { src: "/images/loop-imgs/img-2.jpg", alt: "Company 02" },
  { src: "/images/loop-imgs/img-3.jpg", alt: "Company 03" },
  { src: "/images/loop-imgs/img-4.jpg", alt: "Company 04" },
  { src: "/images/loop-imgs/img-5.jpg", alt: "Company 05" },
  { src: "/images/loop-imgs/img-6.jpg", alt: "Company 06" },
  { src: "/images/loop-imgs/img-7.jpg", alt: "Company 07" },
  { src: "/images/loop-imgs/img-8.jpg", alt: "Company 08" },
  { src: "/images/loop-imgs/img-9.jpg", alt: "Company 09" },
  { src: "/images/loop-imgs/img-10.jpg", alt: "Company 10" },
  { src: "/images/loop-imgs/img-11.jpg", alt: "Company 11" },
  { src: "/images/loop-imgs/img-12.jpg", alt: "Company 12" },
];

function LogoItem({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="flex h-24 w-44 shrink-0 items-center justify-center px-5 md:h-28 md:w-56 md:px-8">
      <Image
        src={src}
        alt={alt}
        width={180}
        height={80}
        className="h-auto max-h-12 w-auto max-w-full object-contain opacity-60 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0 md:max-h-16"
      />
    </div>
  );
}

export default function CompanyMarquee() {
  const firstRow = logos.slice(0, 6);
  const secondRow = logos.slice(6, 12);

  return (
    <section
      data-dock-theme="light"
      className="relative w-full overflow-hidden bg-white py-20 md:py-28"
    >
      <div className="mx-auto mb-12 max-w-[1440px] px-6 text-center md:mb-16 md:px-12">
        <p className="mb-4 font-body text-[10px] uppercase tracking-[0.25em] text-black/40 md:text-xs">
          TRUSTED COLLABORATIONS
        </p>

        <h2 className="font-display text-5xl leading-none tracking-tight text-[#171717] md:text-7xl">
          Our Clients
        </h2>
      </div>

      <div className="flex flex-col justify-center gap-3 md:gap-5">
        <Marquee pauseOnHover className="[--duration:35s]">
          {firstRow.map((logo, index) => (
            <LogoItem key={`${logo.src}-${index}`} {...logo} />
          ))}
        </Marquee>

        <Marquee reverse pauseOnHover className="[--duration:35s]">
          {secondRow.map((logo, index) => (
            <LogoItem key={`${logo.src}-${index}`} {...logo} />
          ))}
        </Marquee>
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent md:w-40" />

      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent md:w-40" />

      <div className="mt-12 flex justify-center md:mt-16">
        <a
          href="/work/"
          className="group inline-flex items-center gap-5 rounded-full border border-black/15 px-7 py-4 font-body text-[10px] font-medium uppercase tracking-[0.18em] text-[#171717] transition-all duration-300 hover:border-black hover:bg-[#171717] hover:text-white"
        >
          Explore More
          <span className="text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            ↗
          </span>
        </a>
      </div>
    </section>
  );
}
