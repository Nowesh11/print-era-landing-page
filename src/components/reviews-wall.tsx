"use client";

import { Pause, Play } from "lucide-react";
import * as React from "react";

import { InfiniteSlider } from "@/components/infinite-slider";
import { useUi } from "@/components/locale-provider";
import { ReviewCard } from "@/components/review-card";
import type { Testimonial } from "@/content/testimonials";
import { cn } from "@/lib/utils";

/** Deal the reviews into `n` columns, so no review shows in two columns at once. */
export function dealColumns<T>(list: readonly T[], n: number): T[][] {
  const cols: T[][] = Array.from({ length: n }, () => []);
  list.forEach((item, i) => cols[i % n]!.push(item));
  return cols.filter((c) => c.length);
}

const SPEEDS = [28, 36];

/**
 * Columns of review cards scrolling upward at different speeds. Purely
 * visual (aria-hidden): the section renders the same reviews as a plain list
 * for screen readers. One column on phones; from md up the reviews are dealt
 * into two columns so the same review never runs side by side (the client
 * spotted duplicates next to each other, Dec 2026).
 */
export function ReviewsWall({ reviews }: { reviews: readonly Testimonial[] }) {
  const ui = useUi();
  const split = dealColumns(reviews, 2);
  const columns = [
    {
      key: "all",
      list: [...reviews],
      speed: SPEEDS[0]!,
      className: "md:hidden",
    },
    ...split.map((list, i) => ({
      key: `col-${i}`,
      list,
      speed: SPEEDS[i % SPEEDS.length]!,
      className: "hidden md:block",
    })),
  ];
  const [paused, setPaused] = React.useState(false);
  const [hold, setHold] = React.useState(false);

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="flex max-h-[42rem] justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)] motion-reduce:max-h-none motion-reduce:[mask-image:none]"
        onFocusCapture={() => setHold(true)}
        onBlurCapture={() => setHold(false)}
      >
        {columns.map((col) => (
          <InfiniteSlider
            key={col.key}
            direction="vertical"
            speed={col.speed}
            speedOnHover={col.speed / 3}
            paused={paused || hold}
            className={cn("w-full max-w-sm", col.className)}
          >
            {col.list.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </InfiniteSlider>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? ui.reviews.play : ui.reviews.pause}
        className="glass-pill absolute right-2 bottom-2 z-10 grid size-11 place-items-center text-ink motion-reduce:hidden"
      >
        {paused ? (
          <Play className="size-4" aria-hidden="true" />
        ) : (
          <Pause className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
