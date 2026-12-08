import { intro } from "@/content/hero";
import { type Locale, t } from "@/i18n/locales";

/** "Your Vision, Printed Directly on Your Wall": the old hero paragraph, moved under the hero. */
export function Intro({ locale }: { locale: Locale }) {
  return (
    <section
      aria-labelledby="intro-title"
      className="relative isolate overflow-hidden bg-surface pt-20 pb-4 sm:pt-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-6 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:px-12">
        <h2 id="intro-title" className="text-title font-bold">
          {t(intro.title.lead, locale)}{" "}
          <span className="text-gradient-brand">
            {t(intro.title.emphasis, locale)}
          </span>
        </h2>
        <p className="max-w-[62ch] self-end text-base leading-relaxed sm:text-lg">
          {t(intro.body.before, locale)}
          <strong className="rounded-sm bg-brand-green/25 [box-decoration-break:clone] px-1 font-semibold text-ink">
            {t(intro.body.highlight, locale)}
          </strong>
          {t(intro.body.after, locale)}
        </p>
      </div>
    </section>
  );
}
