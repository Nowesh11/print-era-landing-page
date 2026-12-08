import { CircularGallery } from "@/components/circular-gallery";
import { materialSwatches, materialsSection } from "@/content/materials";
import { type Locale, t } from "@/i18n/locales";

export function Materials({ locale }: { locale: Locale }) {
  const items = materialSwatches.map((m) => ({
    title: t(m.name, locale),
    note: t(m.note, locale),
    src: `/images/surfaces/${m.slug}.webp`,
  }));
  const s = materialsSection;

  return (
    <section
      id="materials"
      aria-labelledby="materials-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-surface-muted py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute top-1/4 -left-1/4 size-[48vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-brand-sky),transparent)] opacity-25 blur-3xl" />
        <div className="absolute -right-1/4 -bottom-1/4 size-[46vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-glow-lavender),transparent)] opacity-45 blur-3xl" />
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:px-12">
        <div>
          <p className="glass-pill mb-5 inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-wide text-ink">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-brand-green"
            />
            {t(s.eyebrow, locale)}
          </p>
          <h2 id="materials-title" className="text-title font-semibold">
            {t(s.title.lead, locale)}{" "}
            <span className="text-gradient-brand">
              {t(s.title.emphasis, locale)}
            </span>
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed sm:text-lg">
            {t(s.intro, locale)}
          </p>
          <dl className="mt-8 grid max-w-md grid-cols-2 gap-4">
            <div className="glass p-5">
              <dt className="text-xs text-ink-muted">
                {t(s.stats.surfaces, locale)}
              </dt>
              <dd className="mt-1 stat text-3xl font-semibold text-ink">
                {materialSwatches.length}
              </dd>
            </div>
            <div className="glass p-5">
              <dt className="text-xs text-ink-muted">
                {t(s.stats.ink, locale)}
              </dt>
              <dd className="mt-1 font-heading text-lg leading-snug font-semibold text-ink">
                {t(s.stats.inkValue, locale)}
              </dd>
            </div>
          </dl>
          <p className="mt-6 max-w-md text-xs text-ink-muted">
            {t(s.note, locale)}
          </p>
        </div>
        <CircularGallery items={items} label={t(s.galleryLabel, locale)} />
      </div>
    </section>
  );
}
