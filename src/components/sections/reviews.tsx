import { ArrowUpRight, AtSign, Star } from "lucide-react";

import { ReviewsWall } from "@/components/reviews-wall";
import { Button } from "@/components/ui/button";
import { highlights } from "@/content/highlights";
import { trust } from "@/content/stats";
import { publishableTestimonials as reviews } from "@/content/testimonials";
import { site } from "@/lib/site";

const average = reviews.length
  ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  : 0;
const coverage = trust.stats.find((s) => s.id === "coverage");
const dpi = highlights.cards.find((c) => c.id === "quality");

export function Reviews() {
  if (!reviews.length) return null;
  const stats = [
    { value: coverage?.value ?? "", label: coverage?.label ?? "" },
    {
      value: average.toFixed(1),
      star: true,
      label: `Average across ${reviews.length} client reviews`,
    },
    { value: dpi?.stat ?? "", label: "Print resolution, for fine detail" },
  ];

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
              Client reviews
            </p>
            <h2 id="reviews-title" className="text-title font-semibold">
              What our <span className="text-gradient-brand">clients say</span>
            </h2>
            <p className="mt-4 max-w-md text-base sm:text-lg">
              Homes, prayer rooms and businesses, in their own words.
            </p>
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
                <p className="mt-1 text-xs text-ink-muted">
                  From {reviews.length} client reviews
                </p>
              </div>
            </div>
            <div className="mt-8">
              <Button asChild variant="outline" size="lg">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <AtSign data-icon="inline-start" />
                  More on {site.social.handle}
                  <ArrowUpRight data-icon="inline-end" />
                  <span className="sr-only">(opens Instagram)</span>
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
                    <blockquote>{r.quote}</blockquote>
                    <figcaption>
                      {r.name}, {r.role}
                      {r.context ? `, ${r.context}` : ""}. Rated {r.rating} out
                      of 5.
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
            {trust.title}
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
