"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    let splitInstances: SplitType[] = [];

    const ctx = gsap.context(() => {
      const paragraphs =
        contentRef.current?.querySelectorAll<HTMLElement>(".about-description");

      paragraphs?.forEach((paragraph: HTMLElement) => {
        const split = new SplitType(paragraph, {
          types: "lines,words,chars",
          lineClass: "about-line",
          wordClass: "about-word",
          charClass: "about-char",
        });

        splitInstances.push(split);

        split.lines?.forEach((line, index) => {
          const chars = line.querySelectorAll<HTMLElement>(".about-char");

          gsap.fromTo(
            chars,
            {
              y: "110%",
              opacity: 0,
            },
            {
              y: "0%",
              opacity: 1,
              duration: 0.8,
              stagger: 0.025,
              ease: "power3.out",
              delay: index * 0.5,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
                once: true,
              },
            },
          );
        });
      });

      gsap.fromTo(
        ".about-link",
        {
          y: 20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => {
      ctx.revert();
      splitInstances.forEach((split) => split.revert());
      splitInstances = [];
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="flex min-h-[400px] w-full justify-end bg-white px-[4.5%] py-[120px] max-lg:min-h-0 max-lg:px-[5%] max-lg:py-[100px] max-md:px-[6%] max-md:py-[40px]"
    >
      <div
        ref={contentRef}
        className="w-[56%] max-w-[1000px] max-lg:w-[75%] max-md:w-full"
      >
        <div className="space-y-6">
          <p className="about-description m-0 font-body text-[clamp(19px,1.4vw,27px)] font-normal leading-[1.2] tracking-[-0.035em] text-[#171717] max-lg:text-[23px] max-md:text-[19px] max-md:leading-[1.35] max-md:tracking-[-0.025em]">
            Dpixels is also known as Design Pixels. Welcome to our friendly
            creative visualization studio, successfully running for the past 10
            years. We provide 3D visualization services for the architectural
            and product industries, along with interior designing and
            cutting-edge services using the latest technologies to create 3D
            renders, AV, 3D walkthroughs, AR/VR, and drone footage with CGI in a
            realistic manner that fulfills our clients’ requirements.
          </p>

          <p className="about-description m-0 font-body text-[clamp(19px,1.4vw,27px)] font-normal leading-[1.2] tracking-[-0.035em] text-[#171717] max-lg:text-[23px] max-md:text-[19px] max-md:leading-[1.35] max-md:tracking-[-0.025em]">
            We are a young and energetic team of enthusiastic professionals who
            believe in innovative ideas and out-of-the-box solutions, with
            strengths in architectural design and interior design.
          </p>

          <p className="about-description m-0 font-body text-[clamp(19px,1.4vw,27px)] font-normal leading-[1.2] tracking-[-0.035em] text-[#171717] max-lg:text-[23px] max-md:text-[19px] max-md:leading-[1.35] max-md:tracking-[-0.025em]">
            Beyond work, we love sharing knowledge and helping passionate
            individuals become creative artists through our workshops. Learning
            without boundaries and continuously developing our skills is what we
            believe in.
          </p>
        </div>

        <a
          href="/about/"
          className="about-link mt-7 inline-flex flex-col gap-[7px] text-[19px] text-[#171717] no-underline transition-opacity duration-300 hover:opacity-70 max-md:mt-6 max-md:text-[17px]"
        >
          <span>About us</span>
          <span className="text-[14px] text-[#99948f] transition-colors duration-300 hover:text-[#171717]">
            Read more
          </span>
        </a>
      </div>
    </section>
  );
}
