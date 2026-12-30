"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { ServiceData } from "@/data/services";

export default function ServiceDetail({ service }: { service: ServiceData }) {
  return (
    <main className="min-h-screen bg-white text-[#171717]">
      <section className="relative flex min-h-[75svh] items-end overflow-hidden bg-[#171717] px-6 pb-14 pt-32 md:min-h-[90svh] md:px-12 md:pb-20 lg:px-20">
        <Image
          src={service.heroImage}
          alt={service.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px]">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <p className="mb-5 font-body text-xs uppercase tracking-[0.25em] text-white/70">
              DPIXEL — OUR SERVICES
            </p>

            <h1 className="max-w-5xl font-serif text-[clamp(3.5rem,9vw,9rem)] leading-[0.9] tracking-[-0.055em] text-white">
              {service.title}
            </h1>

            <p className="mt-7 max-w-xl font-body text-sm leading-7 text-white/80 md:text-base">
              {service.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-[1fr_1.2fr] md:gap-20">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-black/45">
              ABOUT THE SERVICE
            </p>

            <h2 className="mt-5 max-w-lg font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl">
              {service.subtitle}
            </h2>
          </div>

          <p className="max-w-2xl self-end font-body text-base leading-8 text-black/60 md:text-lg md:leading-9">
            {service.description}
          </p>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-12 md:pb-32 lg:px-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex items-end justify-between gap-6 md:mb-14">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.2em] text-black/45">
                OUR PORTFOLIO
              </p>

              <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-6xl">
                Selected Works
              </h2>
            </div>

            <p className="hidden font-body text-xs uppercase tracking-wider text-black/45 md:block">
              A collection of projects
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {service.gallery.map((item, index) => (
              <motion.article
                key={item.image}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: (index % 3) * 0.1,
                  ease: "easeOut",
                }}
                className="group"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#f0f0f0]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <h3 className="font-body text-sm font-medium">
                    {item.title}
                  </h3>

                  <span className="font-body text-xs text-black/40">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-12 md:pb-32 lg:px-20">
        <div className="mx-auto max-w-[1440px] border-t border-black/10 pt-12 md:pt-16">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-black/45">
            HAVE A PROJECT IN MIND?
          </p>

          <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="max-w-3xl font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">
              Let's create something meaningful.
            </h2>

            <a
              href="/contact/"
              className="inline-flex w-fit items-center gap-4 rounded-full border border-black/20 px-7 py-4 font-body text-xs uppercase tracking-wider transition-all duration-300 hover:bg-black hover:text-white"
            >
              Start a project <span>↗</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
