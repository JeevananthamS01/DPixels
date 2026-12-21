
"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ScrollRevealProps = {
    children: React.ReactNode;
    direction?: "top" | "left" | "right" | "bottom";
    delay?: number;
    duration?: number;
    className?: string;
};

export default function ScrollReveal({
    children,
    direction = "bottom",
    delay = 0,
    duration = 1,
    className = "",
}: ScrollRevealProps) {
    const elementRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const element = elementRef.current;
            if (!element) return;

            const movement = {
                top: { x: 0, y: -70 },
                bottom: { x: 0, y: 70 },
                left: { x: -80, y: 0 },
                right: { x: 80, y: 0 },
            };

            gsap.fromTo(
                element,
                {
                    autoAlpha: 0,
                    x: movement[direction].x,
                    y: movement[direction].y,
                },
                {
                    autoAlpha: 1,
                    x: 0,
                    y: 0,
                    duration,
                    delay,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 88%",
                        toggleActions: "play none none none",
                    },
                }
            );
        },
        { scope: elementRef, dependencies: [direction, delay, duration] }
    );

    return (
        <div ref={elementRef} className={className}>
            {children}
        </div>
    );
}
