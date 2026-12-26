
"use client";

import { useEffect, useState } from "react";
import {
    House,
    BriefcaseBusiness,
    UserRound,
    Layers3,
    Mail,
    ArrowUp,
} from "lucide-react";

const navigation = [
    { href: "/", label: "Home", icon: House },
    { href: "/work/", label: "Work", icon: BriefcaseBusiness },
    { href: "/about/", label: "About", icon: UserRound },
    { href: "/services/", label: "Services", icon: Layers3 },
    { href: "/contact/", label: "Contact", icon: Mail },
];

export default function ScrollNavDock() {
    const [visible, setVisible] = useState(false);
    const [theme, setTheme] = useState<"light" | "dark">("light");

    useEffect(() => {
        const handleScroll = () => {
            setVisible(window.scrollY >= window.innerHeight * 0.8);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        window.addEventListener("resize", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    useEffect(() => {
        const sections = document.querySelectorAll<HTMLElement>(
            "[data-dock-theme]"
        );

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            b.intersectionRatio - a.intersectionRatio
                    );

                if (visibleSections.length > 0) {
                    const sectionTheme =
                        visibleSections[0].target.getAttribute(
                            "data-dock-theme"
                        );

                    setTheme(sectionTheme === "dark" ? "dark" : "light");
                }
            },
            {
                rootMargin: "-40% 0px -40% 0px",
                threshold: [0, 0.25, 0.5, 0.75, 1],
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    const isDark = theme === "dark";

    const dockStyle = isDark
        ? "border border-white/25 bg-white/[0.12] text-white shadow-[0_8px_35px_rgba(0,0,0,0.15)] backdrop-blur-2xl backdrop-saturate-150"
        : "border border-black/10 bg-[#171717] text-white shadow-[0_8px_35px_rgba(0,0,0,0.15)]";

    const iconStyle = isDark
        ? "text-white/75 hover:bg-transparent hover:text-[#fff]"
        : "text-white/80 hover:bg-transparent hover:text-[#fff]";

    const tooltipStyle = isDark
        ? "bg-white text-[#171717]"
        : "bg-[#171717] text-white";

    return (
        <div
            className={`fixed right-2 top-1/2 z-[100] -translate-y-1/2 transition-all duration-500 ease-out md:right-8 ${
                visible
                    ? "translate-x-0 opacity-100"
                    : "pointer-events-none translate-x-8 opacity-0"
            }`}
        >
            <nav
                aria-label="Quick navigation"
                className={`flex flex-col items-center gap-2 rounded-full p-2 transition-all duration-500 ${dockStyle}`}
            >
                {navigation.map((item) => {
                    const Icon = item.icon;

                    return (
                        <a
                            key={item.href}
                            href={item.href}
                            aria-label={item.label}
                            title={item.label}
                            className={`group relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 hover:scale-110 ${iconStyle}`}
                        >
                            <Icon size={17} strokeWidth={1.5} />

                            <span
                                className={`pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-full px-3 py-2 font-body text-[9px] uppercase tracking-[0.15em] opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 ${tooltipStyle}`}
                            >
                                {item.label}
                            </span>
                        </a>
                    );
                })}

                <span
                    className={`my-1 h-px w-6 ${
                        isDark ? "bg-white/25" : "bg-white/20"
                    }`}
                />

                <button
                    type="button"
                    aria-label="Back to top"
                    onClick={() =>
                        window.scrollTo({
                            top: 0,
                            behavior: "smooth",
                        })
                    }
                    className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 hover:scale-110 ${iconStyle}`}
                >
                    <ArrowUp size={17} strokeWidth={1.5} />
                </button>
            </nav>
        </div>
    );
}
