"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const leftNav = [
  { href: "/work/", label: "WORK" },
  { href: "/about/", label: "ABOUT" },
];

const rightNav = [
  { href: "/services/", label: "SERVICES" },
  { href: "/contact/", label: "CONTACT" },
];

const mobileNav = [...leftNav, ...rightNav];

const contactDetails = {
  address: "Coimbatore, Tamil Nadu, India",
  phone: "+91 9876543210",
  email: "example@dpixels.co",
};

export default function Header() {
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isGlassPage = pathname === "/" || pathname.startsWith("/services");

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isMobileOrTablet = window.innerWidth <= 1024;

      if (menuOpen) {
        setVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      if (isMobileOrTablet) {
        if (currentScrollY < 20) {
          setVisible(true);
        } else if (currentScrollY < lastScrollY - 3) {
          setVisible(true);
        } else if (currentScrollY > lastScrollY + 3) {
          setVisible(false);
        }
      } else {
        setVisible(currentScrollY < window.innerHeight * 0.8);
      }

      lastScrollY = currentScrollY;
    };

    const handleResize = () => {
      lastScrollY = window.scrollY;

      if (window.innerWidth > 1024) {
        setVisible(window.scrollY < window.innerHeight * 0.8);
      } else {
        setVisible(true);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setVisible(true);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-500 ease-out ${
          visible || menuOpen
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        <div
          className={`mx-auto grid h-[76px] max-w-full grid-cols-[1fr_auto_1fr] items-center transition-all duration-500 ${
            isGlassPage
              ? "bg-white/10 shadow-[0_8px_32px_rgba(23,23,23,0.04)] backdrop-blur-sm backdrop-saturate-70"
              : "bg-black shadow-none backdrop-blur-none"
          }`}
        >
          <nav
            aria-label="Main navigation"
            className="hidden items-center justify-evenly gap-3 min-[1025px]:flex sm:gap-5 md:gap-[30px]"
          >
            {leftNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-display text-lg font-normal tracking-widest text-white transition-opacity duration-300 hover:opacity-50"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="/"
            aria-label="DPIXEL Home"
            className="col-start-2 flex items-center justify-center min-[1025px]:col-auto"
          >
            <span className="font-display text-2xl text-white md:text-3xl">
              DPIXELS
            </span>
          </a>

          <nav
            aria-label="Secondary navigation"
            className="hidden items-center justify-evenly gap-3 min-[1025px]:flex sm:gap-5 md:gap-[30px]"
          >
            {rightNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-display text-lg font-normal tracking-widest text-white transition-opacity duration-300 hover:opacity-50"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="absolute right-6 flex h-11 w-11 items-center justify-start text-white min-[1025px]:hidden"
          >
            <span className="relative flex w-7 flex-col gap-[7px]">
              <span
                className={`h-[1px] w-full bg-white transition-all duration-300 ${
                  menuOpen ? "translate-y-[4px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[1px] w-full bg-white transition-all duration-300 ${
                  menuOpen ? "-translate-y-[4px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-[60] flex min-h-[100svh] flex-col overflow-y-auto bg-[#111111] px-6 pb-8 pt-8 text-white md:px-12 md:pb-12"
          >
            <div className="flex items-center justify-between">
              <a
                href="/"
                aria-label="DPIXEL Home"
                onClick={() => setMenuOpen(false)}
                className="font-display text-2xl md:text-3xl"
              >
                DPIXELS
              </a>

              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
                className="flex h-11 w-11 items-center justify-center text-3xl font-light"
              >
                ×
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="my-auto flex flex-col py-16"
            >
              {mobileNav.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: "easeOut",
                  }}
                  className="group flex items-center justify-between border-b border-white/15 py-4 md:py-5"
                >
                  <span className="font-display text-[clamp(2.8rem,8vw,5.5rem)] leading-none tracking-tight transition-transform duration-300 group-hover:translate-x-3">
                    {item.label}
                  </span>

                  <span className="text-2xl text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white">
                    ↗
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="grid grid-cols-1 gap-8 border-t border-white/20 pt-8 sm:grid-cols-3 sm:gap-6">
              <div>
                <p className="mb-3 font-body text-[10px] uppercase tracking-[0.2em] text-white/40">
                  VISIT US
                </p>
                <p className="max-w-[230px] font-body text-sm leading-6 text-white/80">
                  {contactDetails.address}
                </p>
              </div>

              <div>
                <p className="mb-3 font-body text-[10px] uppercase tracking-[0.2em] text-white/40">
                  CALL US
                </p>
                <a
                  href={`tel:${contactDetails.phone.replace(/\s/g, "")}`}
                  className="font-body text-sm text-white/80 transition-opacity hover:opacity-50"
                >
                  {contactDetails.phone}
                </a>
              </div>

              <div>
                <p className="mb-3 font-body text-[10px] uppercase tracking-[0.2em] text-white/40">
                  EMAIL US
                </p>
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="break-all font-body text-sm text-white/80 transition-opacity hover:opacity-50"
                >
                  {contactDetails.email}
                </a>
              </div>
            </div>

            <div className="mt-8 flex self-end items-end text-[10px] uppercase tracking-[0.15em] text-white/35">
              <span>© DPIXELS</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
