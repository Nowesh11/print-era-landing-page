import { ArrowUpRight, AtSign, Star } from "lucide-react";

import { ReviewsWall } from "@/components/reviews-wall";
import { Button } from "@/components/ui/button";
import { trust } from "@/content/stats";
import {
  publishableTestimonials as reviews,
  reviewsSection as copy,
} from "@/content/testimonials";
import { type Locale, t } from "@/i18n/locales";
import { ui as dict } from "@/i18n/ui";
import { site } from "@/lib/site";

/** The Google rating covers every review, including ones without text. */
const average = site.google.rating;

export function Reviews({ locale }: { locale: Locale }) {
  if (!reviews.length) return null;
  const ui = dict[locale];
  const stats = trust.stats.map((s) => ({
    value: s.id === "rating" ? average.toFixed(1) : t(s.value, locale),
    star: "star" in s && s.star,
    label: t(s.label, locale),
  }));

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-surface-muted py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute top-0 left-1/3 size-[55vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-glow-lavender),transparent)] opacity-45 blur-3xl" />
        <div className="absolute -bottom-1/4 -left-1/4 size-[45vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-brand-sky),transparent)] opacity-25 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <p className="glass-pill mb-5 inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-wide text-ink">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-brand-green"
              />
              {t(copy.eyebrow, locale)}
            </p>
            <h2 id="reviews-title" className="text-title font-semibold">
              {t(copy.title.lead, locale)}{" "}
              <span className="text-gradient-brand">
                {t(copy.title.emphasis, locale)}
              </span>
            </h2>
            <p className="mt-4 max-w-md text-base sm:text-lg">
              {t(copy.intro, locale)}
            </p>
            {t(copy.quoteNote, locale) ? (
              <p className="mt-2 text-xs text-ink-muted">
                {t(copy.quoteNote, locale)}
              </p>
            ) : null}
            <div className="glass mt-8 inline-flex items-center gap-4 px-5 py-4">
              <span className="stat text-4xl font-semibold text-ink">
                {average.toFixed(1)}
              </span>
              <div>
                <div className="flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className="size-4 fill-rating text-rating" />
                  ))}
                </div>
                <p className="mt-1 text-xs font-semibold text-ink">
                  {t(copy.ratingLabel, locale)}
                </p>
                <a
                  href={site.google.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-ink-muted underline underline-offset-2 hover:text-ink"
                >
                  {site.google.reviewCount} {t(copy.google, locale)}
                </a>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a
                  href={site.google.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Star data-icon="inline-start" />
                  {t(copy.seeAll, locale)}
                  <ArrowUpRight data-icon="inline-end" />
                  <span className="sr-only">{ui.opensGoogle}</span>
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <AtSign data-icon="inline-start" />
                  {t(copy.more, locale)} {site.social.handle}
                  <ArrowUpRight data-icon="inline-end" />
                  <span className="sr-only">{ui.opensInstagram}</span>
                </a>
              </Button>
            </div>
          </div>

          <div>
            <ReviewsWall reviews={reviews} />
            {/* The same reviews for screen readers, without the motion */}
            <ul className="sr-only">
              {reviews.map((r) => (
                <li key={r.id}>
                  <figure>
                    <blockquote lang="en">{r.quote}</blockquote>
                    <figcaption>
                      {r.name}, {t(r.role, locale)}
                      {r.context ? `, ${t(r.context, locale)}` : ""}.{" "}
                      {ui.reviews.ratedSentence(r.rating)}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stats strip */}
        <div className="glass-strong mt-16 overflow-hidden">
          <p className="border-b border-line/70 px-6 pt-5 pb-4 text-center font-heading text-sm font-semibold text-ink">
            {t(trust.title, locale)}
          </p>
          <dl className="grid grid-cols-1 divide-y divide-line/70 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse px-6 py-6 text-center"
              >
                <dt className="mt-1 text-sm text-ink-muted">{s.label}</dt>
                <dd className="flex items-center justify-center gap-1.5 stat text-2xl font-semibold text-ink sm:text-3xl">
                  {s.value}
                  {s.star && (
                    <Star
                      aria-hidden="true"
                      className="size-6 fill-rating text-rating"
                    />
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
