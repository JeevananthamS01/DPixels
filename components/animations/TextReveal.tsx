
"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type TextRevealProps = {
    children: React.ReactNode;
    delay?: number;
    duration?: number;
    className?: string;
};

export default function TextReveal({
    children,
    delay = 0,
    duration = 1,
    className = "",
}: TextRevealProps) {
    const textRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const element = textRef.current;
            if (!element) return;

            gsap.fromTo(
                element,
                {
                    autoAlpha: 0,
                    y: 45,
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration,
                    delay,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 90%",
                        toggleActions: "play none none none",
                    },
                }
            );
        },
        { scope: textRef, dependencies: [delay, duration] }
    );

    return (
        <div ref={textRef} className={className}>
            {children}
        </div>
    );
}
