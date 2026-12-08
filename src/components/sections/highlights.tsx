import { HoverSlider } from "@/components/hover-slider";
import { highlights } from "@/content/highlights";
import { type Locale, t } from "@/i18n/locales";

export function Highlights({ locale }: { locale: Locale }) {
  const slides = highlights.cards.map((c) => ({
    id: c.id,
    title: t(c.title, locale),
    stat: "stat" in c ? c.stat : undefined,
    eyebrow: "eyebrow" in c ? t(c.eyebrow, locale) : undefined,
    body: t(c.body, locale),
    image: { src: c.image.src, alt: t(c.image.alt, locale) },
  }));

  return (
    <section
      aria-labelledby="highlights-title"
      className="relative isolate overflow-hidden bg-surface py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-1/3 right-0 size-[50vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-glow-lavender),transparent)] opacity-45 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-brand-indigo uppercase">
            {t(highlights.eyebrow, locale)}
          </p>
          <h2 id="highlights-title" className="text-title font-semibold">
            {t(highlights.title.lead, locale)}{" "}
            <span className="text-gradient-brand">
              {t(highlights.title.emphasis, locale)}
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg">
            {t(highlights.intro, locale)}
          </p>
        </div>
        <HoverSlider slides={slides} />
      </div>
    </section>
  );
}
