
import Image from "next/image";
import Link from "next/link";

const leftNav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

const rightNav = [
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-5 md:px-8">
      <div className="mx-auto grid h-[76px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center rounded-full border border-black/[0.06] bg-white/5 px-4 shadow-[0_8px_32px_rgba(0,0,0,0.02)] backdrop-blur-md md:px-10">

        <nav
          aria-label="Main navigation"
          className="flex items-center justify-around gap-3 sm:gap-5 md:gap-[30px]"
        >
          {leftNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display text-[14px] text-[#171717] transition-opacity duration-300 hover:opacity-50 md:text-lg"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          aria-label="DPIXEL Home"
          className="font-display text-[25px] tracking-[-0.04em] text-[#171717] md:text-3xl"
        >
          <Image src="/images/logo-1.png" alt="DPIXEL Logo" width={30} height={0} className="h-[50px] w-[100px] object-contain" />
        </Link>

        <nav
          aria-label="Secondary navigation"
          className="flex items-center justify-around gap-3 sm:gap-5 md:gap-[30px]"
        >
          {rightNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display text-[14px] text-[#171717] transition-opacity duration-300 hover:opacity-50 md:text-lg"
            >
              {item.label}
            </Link>
          ))}
        </nav>

      </div>
    </header>
  );
}
