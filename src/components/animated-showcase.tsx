"use client";

/*
 * Animated Showcase: adapted from the "Animated Testimonials" pattern.
 * A stack of photos where the active one springs to the front with a little
 * hop, and the text beside it blurs in word by word.
 *
 * Print Era changes: used for real service content (never invented quotes),
 * `motion/react` and lucide (already in the project) instead of
 * framer-motion and Tabler, brand glass styling with a floating tag on the
 * active photo, deterministic tilts (no Math.random in render), clickable
 * progress segments, keyboard arrows, 44 px controls, and autoplay with a
 * pause button that also pauses on hover, keyboard focus, off screen, in a
 * hidden tab and under reduced motion.
 */

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Image from "next/image";
import * as React from "react";

import { useUi } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

export type ShowcaseItem = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  image: { src: string; alt: string };
};

/** Each photo rests at its own small tilt behind the active one. */
const TILTS = [-7, 5, -3, 8, -5, 4];
const tilt = (i: number) => TILTS[i % TILTS.length] ?? 0;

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

export function AnimatedShowcase({
  items,
  label,
  autoplay = true,
  interval = 6000,
  className,
}: {
  items: readonly ShowcaseItem[];
  /** Accessible name of the carousel. */
  label: string;
  autoplay?: boolean;
  interval?: number;
  className?: string;
}) {
  const ui = useUi();
  const n = items.length;
  const [active, setActive] = React.useState(0);
  const [userPaused, setUserPaused] = React.useState<boolean | null>(null);
  const [hold, setHold] = React.useState(false);
  const [inView, setInView] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const reduced = React.useSyncExternalStore(subscribeReduced, getReduced, no);
  const pageVisible = React.useSyncExternalStore(
    subscribeVisibility,
    getPageVisible,
    yes,
  );
  const playing = userPaused === null ? autoplay && !reduced : !userPaused;
  const running = playing && !hold && inView && pageVisible && n > 1;

  const go = React.useCallback(
    (to: number) => setActive(((to % n) + n) % n),
    [n],
  );

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => entry && setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => go(active + 1), interval);
    return () => window.clearTimeout(t);
  }, [running, active, interval, go]);

  const item = items[active];
  if (!item) return null;

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootRef}
        role="region"
        aria-roledescription={ui.carousel}
        aria-label={label}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(active + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(active - 1);
          }
        }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHold(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setHold(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null))
            setHold(false);
        }}
        className={cn(
          "rounded-card-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand-indigo",
          className,
        )}
      >
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
          {/* Photo stack */}
          <div className="relative mx-auto w-full max-w-[22rem] md:max-w-md">
            <div
              aria-hidden="true"
              className="absolute -inset-8 -z-10 rounded-full bg-gradient-ambient opacity-30 blur-3xl"
            />
            <div className="relative aspect-[4/5] w-full [perspective:1200px]">
              {items.map((it, i) => {
                const isActive = i === active;
                return (
                  <motion.div
                    key={it.id}
                    aria-hidden={!isActive}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0.72,
                      scale: isActive ? 1 : 0.94,
                      rotate: isActive ? 0 : tilt(i),
                      zIndex: isActive ? n + 2 : n + 1 - Math.abs(i - active),
                      y: isActive ? [0, -56, 0] : 0,
                    }}
                    transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                    className="absolute inset-0 origin-bottom"
                  >
                    <div className="relative size-full overflow-hidden rounded-card-lg bg-slate-200 shadow-lifted ring-1 ring-white/70">
                      <Image
                        src={it.image.src}
                        alt={isActive ? it.image.alt : ""}
                        fill
                        sizes="(min-width: 768px) 448px, 352px"
                        draggable={false}
                        className="object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                    </div>
                  </motion.div>
                );
              })}
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, delay: 0.25 }}
                  aria-hidden="true"
                  className="on-media glass-pill absolute bottom-4 left-4 z-[60] px-3.5 py-1.5 text-xs font-semibold tracking-wide"
                >
                  {item.eyebrow}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Text + controls */}
          <div className="flex min-h-[19rem] flex-col justify-between gap-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-brand-indigo uppercase">
                  {item.eyebrow}
                </p>
                <h4 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  {item.title}
                </h4>
                <p className="mt-6 text-lg leading-relaxed text-ink-body">
                  {item.body.split(" ").map((word, i) => (
                    <motion.span
                      key={`${word}-${i}`}
                      initial={{ filter: "blur(8px)", opacity: 0, y: 5 }}
                      animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.22,
                        ease: "easeInOut",
                        delay: 0.025 * i,
                      }}
                      className="inline-block"
                    >
                      {word}&nbsp;
                    </motion.span>
                  ))}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-col gap-5">
              {/* Progress segments double as slide pickers */}
              <div
                className="flex gap-2"
                role="group"
                aria-label={ui.showcase.choose}
              >
                {items.map((it, i) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`${ui.showcase.show} ${it.title}`}
                    aria-current={i === active ? "true" : undefined}
                    className="group relative h-6 flex-1"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-slate-200 transition-colors group-hover:bg-slate-300">
                      {i < active && (
                        <span className="absolute inset-0 bg-brand-indigo/40" />
                      )}
                      {i === active && (
                        <motion.span
                          key={`${active}-${running}`}
                          className="absolute inset-y-0 left-0 bg-gradient-cta"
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

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => go(active - 1)}
                  aria-label={ui.showcase.previous}
                  className="glass-pill group grid size-11 place-items-center text-ink"
                >
                  <ArrowLeft
                    className="size-5 transition-transform duration-300 group-hover:rotate-12"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => go(active + 1)}
                  aria-label={ui.showcase.next}
                  className="glass-pill group grid size-11 place-items-center text-ink"
                >
                  <ArrowRight
                    className="size-5 transition-transform duration-300 group-hover:-rotate-12"
                    aria-hidden="true"
                  />
                </button>
                <span className="ml-1 stat text-sm font-semibold text-ink-muted">
                  {String(active + 1).padStart(2, "0")}
                  <span className="mx-1 text-slate-300">/</span>
                  {String(n).padStart(2, "0")}
                </span>
                {n > 1 && (
                  <button
                    type="button"
                    onClick={() => setUserPaused(playing)}
                    aria-label={playing ? ui.pauseAutoplay : ui.playAutoplay}
                    className="ml-auto grid size-11 place-items-center rounded-full text-ink-muted transition-colors hover:bg-slate-900/5 hover:text-ink"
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
          </div>
        </div>

        <p className="sr-only" aria-live={running ? "off" : "polite"}>
          {ui.showcase.itemOf(active + 1, n, item.title)}
        </p>
      </div>
    </MotionConfig>
  );
}
