
"use client";
/* eslint-disable @next/next/no-html-link-for-pages */
import Image from "next/image";
import { useEffect, useState } from "react";

const leftNav = [
  { href: "/work/", label: "Work" },
  { href: "/about/", label: "About" },
];

const rightNav = [
  { href: "/services/", label: "Services" },
  { href: "/contact/", label: "Contact" },
];

export default function Header() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY < window.innerHeight * 0.8);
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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full px-4 pt-5 transition-all duration-500 ease-out md:px-8 ${visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-8 opacity-0"
        }`}
    >
      <div className="mx-auto grid h-[76px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center rounded-full border border-white/70 bg-white/50 px-4 shadow-[0_8px_32px_rgba(23,23,23,0.07)] backdrop-blur-2xl backdrop-saturate-150 md:px-10">
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-around gap-3 sm:gap-5 md:gap-[30px]"
        >
          {leftNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display text-[14px] text-[#171717] transition-opacity duration-300 hover:opacity-50 md:text-lg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="/"
          aria-label="DPIXEL Home"
          className="flex items-center justify-center"
        >
          <Image
            src="/images/logo-1.png"
            alt="DPIXEL Logo"
            width={100}
            height={50}
            priority
            className="h-[50px] w-[100px] object-contain"
          />
        </a>

        <nav
          aria-label="Secondary navigation"
          className="flex items-center justify-around gap-3 sm:gap-5 md:gap-[30px]"
        >
          {rightNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display text-[14px] text-[#171717] transition-opacity duration-300 hover:opacity-50 md:text-lg"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
