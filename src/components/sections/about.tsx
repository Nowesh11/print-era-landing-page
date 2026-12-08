import {
  Crosshair,
  Droplets,
  Focus,
  House,
  Layers,
  type LucideIcon,
  Sun,
} from "lucide-react";
import Image from "next/image";

import { AnimatedShowcase } from "@/components/animated-showcase";
import { WorkVideo } from "@/components/work-video";
import { about } from "@/content/about";
import { type Locale, t } from "@/i18n/locales";
import { cn } from "@/lib/utils";

const featureIcons: Record<string, LucideIcon> = {
  seamless: Layers,
  resolution: Focus,
  uv: Sun,
  waterproof: Droplets,
  laser: Crosshair,
  "indoor-outdoor": House,
};

/** Where each feature tag floats around the printer (as in website2.pdf page 5). */
const tagPositions: Record<string, string> = {
  seamless: "top-[4%] left-[46%]",
  resolution: "top-[30%] -left-1 sm:left-0",
  uv: "top-[30%] right-0",
  waterproof: "top-[48%] -right-1 sm:right-0",
  laser: "top-[62%] left-[6%]",
  "indoor-outdoor": "bottom-[4%] left-1/2 -translate-x-1/2",
};

export function About({ locale }: { locale: Locale }) {
  const machine = about.machineImage;
  const services = about.services.map((s, i) => ({
    id: `service-${i + 1}`,
    eyebrow: t(s.tag, locale),
    title: t(s.title, locale),
    body: t(s.body, locale),
    image: { src: s.image.src, alt: t(s.image.alt, locale) },
  }));

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-surface py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-1/4 -left-1/4 size-[50vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-brand-sky),transparent)] opacity-25 blur-3xl" />
        <div className="absolute top-1/3 -right-1/4 size-[46vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-glow-lavender),transparent)] opacity-50 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Who we are + the printer */}
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="order-2 lg:order-1">
            <p className="glass-pill mb-5 inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-wide text-ink">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-brand-green"
              />
              {t(about.eyebrow, locale)}
            </p>
            <h2 id="about-title" className="text-title font-semibold">
              {t(about.title.lead, locale)}{" "}
              <span className="text-gradient-brand">
                {t(about.title.emphasis, locale)}
              </span>
            </h2>
            {about.paragraphs.map((p) => (
              <p
                key={p.en}
                className="mt-5 max-w-[62ch] text-base leading-relaxed sm:text-lg"
              >
                {t(p, locale)}
              </p>
            ))}

            <h3 className="mt-10 text-lg font-semibold">
              {t(about.featuresTitle, locale)}
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {about.features.map((f) => {
                const Icon = featureIcons[f.id] ?? Layers;
                return (
                  <li key={f.id} className="glass flex gap-3 p-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-cta text-white">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-ink">
                        {t(f.title, locale)}
                      </span>
                      <span className="mt-0.5 block text-sm leading-snug">
                        {t(f.body, locale)}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative order-1 mx-auto w-full max-w-md lg:order-2">
            <div
              aria-hidden="true"
              className="absolute inset-x-[8%] top-[10%] bottom-[12%] -z-10 rounded-full bg-gradient-hero opacity-25 blur-3xl"
            />
            <Image
              src={machine.src}
              alt={t(machine.alt, locale)}
              width={machine.width}
              height={machine.height}
              sizes="(min-width: 1024px) 448px, 90vw"
              className="relative h-auto w-full drop-shadow-[0_30px_40px_color-mix(in_srgb,var(--color-glow-deep)_22%,transparent)]"
            />
            <div
              aria-hidden="true"
              className="mx-auto -mt-6 h-6 w-3/4 rounded-[50%] bg-slate-900/20 blur-xl"
            />
            {/* Feature tags around the printer; the list beside it carries the same text */}
            <ul aria-hidden="true" className="hidden sm:block">
              {about.features.map((f, i) => (
                <li
                  key={f.id}
                  className={cn(
                    "glass-pill absolute max-w-[13rem] px-3 py-1.5 text-[0.6875rem] leading-tight font-semibold tracking-wide text-ink uppercase sm:px-3.5 sm:text-xs",
                    i % 2
                      ? "animate-[float_6s_ease-in-out_-3s_infinite]"
                      : "animate-[float_6s_ease-in-out_infinite]",
                    tagPositions[f.id],
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="mr-1.5 inline-block size-1.5 rounded-full bg-gradient-cta align-middle"
                  />
                  {t(f.title, locale)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The showreel */}
        <div className="mt-24 grid grid-cols-[minmax(0,1fr)] items-center gap-10 sm:mt-32 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-indigo uppercase">
              {t(about.video.eyebrow, locale)}
            </p>
            <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">
              {t(about.video.title.lead, locale)}{" "}
              <span className="text-gradient-brand">
                {t(about.video.title.emphasis, locale)}
              </span>
            </h3>
            <p className="mt-4 max-w-md text-base leading-relaxed">
              {t(about.video.body, locale)}
            </p>
          </div>
          <WorkVideo
            label={t(about.video.label, locale)}
            poster={about.video.poster}
            sources={about.video.sources}
          />
        </div>

        {/* What we print */}
        <div className="mt-24 sm:mt-32">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-indigo uppercase">
              {t(about.servicesEyebrow, locale)}
            </p>
            <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">
              {t(about.servicesTitle, locale)}
            </h3>
          </div>
          <AnimatedShowcase
            items={services}
            label={t(about.servicesEyebrow, locale)}
          />
        </div>
      </div>
    </section>
  );
}
