# Eleven

Design-led creative studio site. Next.js (App Router), TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, Three.js.

## Run

    npm install
    npm run dev

## Structure

    app/
      layout.tsx            Fonts, providers (Lenis), header, footer
      globals.css           Tailwind theme tokens, Lenis base styles
      page.tsx              Home: hero slider, statement, featured work
      work/page.tsx         Work index
      work/[slug]/page.tsx  Project detail (static params from content)
      about/page.tsx        About, press, clients
    components/
      layout/               SmoothScroll (Lenis + GSAP ticker), Header, Footer
      hero/                 HeroSlider (crossfade, dots, autoplay)
      work/                 ProjectCard, CompareSlider (before/after), MasonryGallery (GSAP reveals)
      ui/                   Media (next/image wrapper, single image rules)
    lib/
      gsap.ts               Plugin registration, the only place gsap is imported from
      content/              Project and studio data (replace placeholders here)
    types/content.ts        Shared content types
    public/images/placeholders/  Temporary SVGs, replace with real renders

## Conventions

- Import GSAP from `@/lib/gsap`, never directly from `gsap`.
- Animations go inside `useGSAP` (or `gsap.context`) with a scope, so cleanup is automatic.
- Client components only where needed (sliders, animation, Lenis). Content stays server-rendered.
- Images go through `components/ui/Media`. Use `priority` only for the first hero image.
- Keep copy and data in `lib/content`, not in JSX.

## Next steps

- Replace placeholder copy, project data, and images.
- Add `/services` and `/blog` routes if needed.
- Add the Three.js showcase as its own client-only component (`next/dynamic`, `ssr: false`) when the design is ready.
