import { ArrowDown, ArrowUpRight } from "lucide-react";

import { ProjectOrbitCarousel } from "@/components/project-orbit-carousel";
import { Button } from "@/components/ui/button";
import { hero } from "@/content/hero";
import {
  type ProjectCategoryId,
  projectCategories,
  showcaseProjects,
} from "@/content/projects";

const categoryLabels = Object.fromEntries(
  projectCategories.map((c) => [c.id, c.label]),
) as Record<ProjectCategoryId, string>;

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="on-media relative isolate overflow-hidden bg-gradient-hero"
    >
      {/* Soft drifting glows in the logo colours (decorative) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-1/4 -left-1/5 size-[55vmax] animate-ambient-drift rounded-full bg-[radial-gradient(closest-side,var(--color-brand-sky),transparent)] opacity-25 blur-3xl" />
        <div className="absolute -right-1/5 -bottom-1/3 size-[50vmax] animate-ambient-drift rounded-full bg-[radial-gradient(closest-side,var(--color-brand-purple),transparent)] opacity-40 blur-3xl [animation-delay:-12s]" />
        <div className="absolute inset-0 bg-slate-950/20" />
      </div>

      <div className="mx-auto grid min-h-svh w-full max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-4 pt-28 pb-16 sm:px-8 sm:pt-32 lg:px-12 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:gap-14 xl:pt-28 xl:pb-16 2xl:max-w-[96rem]">
        <div className="flex max-w-2xl flex-col items-start">
          <p className="glass-pill mb-6 inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-wide">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-brand-green"
            />
            Direct-to-wall UV printing · Malaysia &amp; Singapore
          </p>
          <h1
            id="hero-title"
            className="text-display font-semibold xl:text-[clamp(3rem,4.2vw,5rem)]"
          >
            A New Way to Experience{" "}
            <span className="text-gradient-on-dark">Your Walls</span>
          </h1>
          <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-white/85 sm:text-lg">
            {hero.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={hero.ctas.primary.href}>
                {hero.ctas.primary.label}
                <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild size="lg" variant="glass">
              <a href={hero.ctas.secondary.href}>
                {hero.ctas.secondary.label}
                <ArrowDown data-icon="inline-end" />
              </a>
            </Button>
          </div>
          <p className="mt-10 font-heading text-lg leading-snug font-medium text-white/85 sm:text-xl">
            {hero.tagline.lead}
            <br />
            <span className="font-bold text-brand-green">
              {hero.tagline.emphasis[0]}
            </span>{" "}
            <span className="font-bold text-brand-sky">
              {hero.tagline.emphasis[1]}
            </span>
          </p>
        </div>

        <ProjectOrbitCarousel
          projects={showcaseProjects}
          categoryLabels={categoryLabels}
          className="w-full"
        />
      </div>
    </section>
  );
}
