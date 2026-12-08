import { Star } from "lucide-react";
import Image from "next/image";

import { useLocale, useUi } from "@/components/locale-provider";
import type { Testimonial } from "@/content/testimonials";
import { cn } from "@/lib/utils";

export function ReviewCard({
  review,
  className,
}: {
  review: Testimonial;
  className?: string;
}) {
  const locale = useLocale();
  const ui = useUi();
  const initials = review.name
    .replace(/^(Mr|Ms|Mrs|Dr)\.?\s*/i, "")
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  const detail = [review.role[locale], review.context?.[locale]]
    .filter(Boolean)
    .join(" · ");
  return (
    <figure
      className={cn(
        "glass relative w-full overflow-hidden p-7 transition-transform duration-(--duration-slow) ease-glass hover:-translate-y-1",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 right-4 text-gradient-brand font-heading text-8xl leading-none font-bold opacity-25 select-none"
      >
        &ldquo;
      </span>
      <div
        className="flex gap-0.5"
        role="img"
        aria-label={ui.reviews.rated(review.rating)}
      >
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            aria-hidden="true"
            className={cn(
              "size-4",
              i < review.rating
                ? "fill-rating text-rating"
                : "fill-slate-200 text-slate-200",
            )}
          />
        ))}
      </div>
      <blockquote
        lang="en"
        className="mt-4 text-[0.9375rem] leading-relaxed text-ink-body"
      >
        {review.quote}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        {review.avatar ? (
          <Image
            src={review.avatar}
            alt=""
            width={44}
            height={44}
            loading="eager"
            className="size-11 rounded-full object-cover shadow-soft ring-2 ring-white"
          />
        ) : (
          <span
            aria-hidden="true"
            className="grid size-11 place-items-center rounded-full bg-gradient-cta font-heading text-sm font-semibold text-white shadow-soft ring-2 ring-white"
          >
            {initials}
          </span>
        )}
        <div className="flex flex-col">
          <cite className="font-heading text-sm font-semibold text-ink not-italic">
            {review.name}
          </cite>
          <span className="text-xs text-ink-muted">{detail}</span>
        </div>
      </figcaption>
    </figure>
  );
}
