import { ArrowDown, ArrowUpRight } from "lucide-react";

import {
  type OrbitProject,
  ProjectOrbitCarousel,
} from "@/components/project-orbit-carousel";
import { Button } from "@/components/ui/button";
import { hero } from "@/content/hero";
import { serviceLabels, showcaseProjects } from "@/content/projects";
import { type Locale, t } from "@/i18n/locales";

export function Hero({ locale }: { locale: Locale }) {
  const projects: OrbitProject[] = showcaseProjects.map((p) => ({
    id: p.id,
    name: t(p.name, locale),
    title: t(p.title, locale),
    subtitle: t(p.subtitle, locale),
    service: t(serviceLabels[p.service], locale),
    space: p.space ? t(p.space, locale) : undefined,
    location: p.location,
    description: t(p.description, locale),
    details: p.details.map((d) => t(d, locale)),
    image: { src: p.image.src, alt: t(p.image.alt, locale) },
    accent: p.accent,
  }));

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

      <div className="mx-auto grid min-h-svh w-full max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-4 pt-28 pb-16 sm:px-8 sm:pt-32 lg:px-12 xl:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] xl:gap-14 xl:pt-28 xl:pb-16 2xl:max-w-[96rem]">
        <div className="flex max-w-2xl flex-col items-start">
          <p className="glass-pill mb-6 inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-wide">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-brand-green"
            />
            {t(hero.badge, locale)}
          </p>
          <h1
            id="hero-title"
            className="text-display font-semibold xl:text-[clamp(3rem,4.2vw,5rem)]"
          >
            {t(hero.headline.lead, locale)}{" "}
            <span className="text-gradient-on-dark">
              {t(hero.headline.emphasis, locale)}
            </span>
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={hero.ctas.primary.href}>
                {t(hero.ctas.primary.label, locale)}
                <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild size="lg" variant="glass">
              <a href={hero.ctas.secondary.href}>
                {t(hero.ctas.secondary.label, locale)}
                <ArrowDown data-icon="inline-end" />
              </a>
            </Button>
          </div>
          <p className="mt-10 font-heading text-lg leading-snug font-medium text-white/85 sm:text-xl">
            {t(hero.tagline.lead, locale)}
            <br />
            <span className="font-bold text-brand-green">
              {t(hero.tagline.emphasis[0], locale)}
            </span>{" "}
            <span className="font-bold text-brand-sky">
              {t(hero.tagline.emphasis[1], locale)}
            </span>
          </p>
        </div>

        <ProjectOrbitCarousel projects={projects} className="w-full" />
      </div>
    </section>
  );
}
