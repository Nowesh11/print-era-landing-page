"use client";

/*
 * Photo Slideshow: photos of one shape (4:5) that wipe in from the top one
 * after another. Autoplays with a progress bar and a pause button; pauses on
 * hover, keyboard focus, off screen and in a hidden tab; no motion under
 * reduced motion. Every photo is shown whole (frame and photos share 4:5).
 */

import { Pause, Play } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import Image from "next/image";
import * as React from "react";

import { useUi } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

export type Slide = { src: string; alt: string; caption?: string };

const SHOWN = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
const HIDDEN = "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)";

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function subscribeVisibility(cb: () => void) {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}
const getPageVisible = () => document.visibilityState === "visible";
const yes = () => true;
const no = () => false;

export function PhotoSlideshow({
  slides,
  label,
  interval = 4500,
  sizes = "(min-width: 1024px) 520px, 90vw",
  className,
}: {
  slides: readonly Slide[];
  label: string;
  interval?: number;
  sizes?: string;
  className?: string;
}) {
  const ui = useUi();
  const n = slides.length;
  const [active, setActive] = React.useState(0);
  const [userPaused, setUserPaused] = React.useState(false);
  const [hold, setHold] = React.useState(false);
  const [inView, setInView] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const reduced = React.useSyncExternalStore(subscribeReduced, getReduced, no);
  const pageVisible = React.useSyncExternalStore(
    subscribeVisibility,
    getPageVisible,
    yes,
  );
  const playing = !userPaused && !reduced;
  const running = playing && !hold && inView && pageVisible && n > 1;

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e && setInView(e.isIntersecting),
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), interval);
    return () => window.clearTimeout(t);
  }, [running, active, interval, n]);

  const current = slides[active];

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootRef}
        role="region"
        aria-roledescription={ui.carousel}
        aria-label={label}
        className={cn("relative", className)}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHold(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setHold(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null))
            setHold(false);
        }}
      >
        <div className="relative grid aspect-[4/5] w-full overflow-hidden rounded-card-lg bg-slate-900/30 shadow-lifted ring-1 ring-white/25 [&>*]:[grid-area:1/1]">
          {slides.map((s, i) => (
            <motion.div
              key={s.src}
              aria-hidden={i !== active}
              initial={false}
              animate={{ clipPath: i === active ? SHOWN : HIDDEN }}
              transition={{
                ease: [0.33, 1, 0.68, 1],
                duration: reduced ? 0 : 0.9,
              }}
              style={{ zIndex: i === active ? 2 : 1 }}
              className="relative size-full"
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes={sizes}
                loading="eager"
                className="object-cover"
              />
            </motion.div>
          ))}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-1/3 bg-linear-to-t from-slate-950/60 to-transparent" />
          {current?.caption && (
            <p
              aria-hidden="true"
              className="on-media glass-pill absolute bottom-4 left-4 z-[4] px-4 py-1.5 text-sm font-semibold"
            >
              {current.caption}
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center gap-3">
          <div className="flex flex-1 gap-2">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={ui.photos.show(i + 1, s.caption)}
                aria-current={i === active ? "true" : undefined}
                className="group relative h-6 flex-1"
              >
                <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/25 transition-colors group-hover:bg-white/40">
                  {i < active && (
                    <span className="absolute inset-0 bg-white/60" />
                  )}
                  {i === active && (
                    <motion.span
                      key={`${active}-${running}`}
                      className="absolute inset-y-0 left-0 bg-white"
                      initial={{ width: running ? "0%" : "100%" }}
                      animate={{ width: "100%" }}
                      transition={{
                        duration: running ? interval / 1000 : 0,
                        ease: "linear",
                      }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          {!reduced && n > 1 && (
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={playing ? ui.photos.pause : ui.photos.play}
              className="glass-pill grid size-11 shrink-0 place-items-center"
            >
              {playing ? (
                <Pause className="size-4" aria-hidden="true" />
              ) : (
                <Play className="size-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}
