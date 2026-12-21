
import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "Facebook", href: "https://facebook.com/" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#171717] text-white">

      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/footer-architecture.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/45 to-black/85" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-5 pb-7 pt-24 sm:px-8 md:px-12 md:pt-20 lg:px-20">

        {/* Center content */}
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">

          <span className="font-body text-[10px] uppercase tracking-[0.3em] text-white/60">
            Architectural Visualization Studio
          </span>

          <Image src="/images/logo.png" alt="DPIXEL Logo" width={300} height={100} className="h-[100px] w-[300px] object-contain mt-5 mb-5" />

          {/* <h2 className="mt-7 font-display text-6xl font-normal leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-[120px]">
            DPIXEL
          </h2> */}

          <p className="mt-5 font-display text-2xl italic text-white/80 sm:text-3xl md:text-4xl">
            Beyond the Blueprint.
          </p>

          <p className="mt-6 max-w-xl font-body text-sm leading-7 text-white/65 md:text-base">
            We transform architectural ideas into immersive visual
            experiences through cinematic storytelling, precision
            and creative vision.
          </p>

          <Link
            href="/contact"
            className="group mt-10 inline-flex items-center gap-8 border border-white/50 px-7 py-4 font-body text-[10px] uppercase tracking-[0.2em] transition-all duration-500 hover:border-white hover:bg-blcak hover:text-black"
          >
            Start a Project
            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </Link>

        </div>

        {/* Navigation */}
        <div className="mx-auto mt-24 flex max-w-5xl flex-col items-center gap-8 border-t border-white/20 pt-10 md:mt-36">

          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-xs text-white/70 transition-colors duration-300 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap justify-center gap-7">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-[10px] uppercase tracking-[0.15em] text-white/50 transition-colors duration-300 hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-center sm:flex-row sm:text-left">

          <p className="font-body text-[10px] tracking-wide text-white/45">
            © {new Date().getFullYear()} DPIXEL. All rights reserved.
          </p>

          <a
            href="#"
            className="font-body text-[10px] tracking-wide text-white/45 transition-colors hover:text-white"
          >
            Back to top ↑
          </a>

        </div>

      </div>
    </footer>
  );
}
