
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

function LogoItem({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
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
    <section data-dock-theme="light" className="relative w-full overflow-hidden bg-white py-16 md:py-16">
      <div className="flex flex-col justify-center gap-3 md:gap-5">

        {/* First row */}
        <Marquee pauseOnHover className="[--duration:35s]">
          {firstRow.map((logo, index) => (
            <LogoItem key={`${logo.src}-${index}`} {...logo} />
          ))}
        </Marquee>

        {/* Second row */}
        <Marquee
          reverse
          pauseOnHover
          className="[--duration:35s]"
        >
          {secondRow.map((logo, index) => (
            <LogoItem key={`${logo.src}-${index}`} {...logo} />
          ))}
        </Marquee>

      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent md:w-40" />

      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent md:w-40" />
    </section>
  );
}
