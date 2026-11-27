"use client";

import { Pause, Play } from "lucide-react";
import * as React from "react";

import { InfiniteSlider } from "@/components/infinite-slider";
import { ReviewCard } from "@/components/review-card";
import type { Testimonial } from "@/content/testimonials";
import { cn } from "@/lib/utils";

function rotate<T>(list: readonly T[], by: number): T[] {
  if (!list.length) return [];
  const k = ((by % list.length) + list.length) % list.length;
  return [...list.slice(k), ...list.slice(0, k)];
}

const COLUMNS = [
  { offset: 0, speed: 28, className: "" },
  { offset: 2, speed: 40, className: "hidden md:block" },
  { offset: 4, speed: 32, className: "hidden 2xl:block" },
];

/**
 * Columns of review cards scrolling upward at different speeds. Purely
 * visual (aria-hidden): the section renders the same reviews as a plain list
 * for screen readers.
 */
export function ReviewsWall({ reviews }: { reviews: readonly Testimonial[] }) {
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
        {COLUMNS.map((col) => (
          <InfiniteSlider
            key={col.offset}
            direction="vertical"
            speed={col.speed}
            speedOnHover={col.speed / 3}
            paused={paused || hold}
            className={cn("w-full max-w-sm", col.className)}
          >
            {rotate(reviews, col.offset).map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </InfiniteSlider>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={
          paused ? "Play the scrolling reviews" : "Pause the scrolling reviews"
        }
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
