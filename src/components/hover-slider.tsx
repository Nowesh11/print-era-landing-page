"use client";

/*
 * Hover Slider: adapted from the "Animated Slideshow" pattern. Big titles
 * whose letters roll up one by one when active, and a stack of photos that
 * wipe in from the top with a clip-path.
 *
 * Print Era changes: titles are real buttons (hover, keyboard focus and tap
 * all select), each letter is hidden from screen readers and the plain text
 * is given once; the active item's description and stat show under the
 * titles; next/image; the wipe is instant under reduced motion.
 */

import { Pause, Play } from "lucide-react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import Image from "next/image";
import * as React from "react";

import { useUi } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

export type HoverSlide = {
  id: string;
  title: string;
  eyebrow?: string;
  stat?: string;
  body: string;
  image: { src: string; alt: string };
};

const SHOWN = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
const HIDDEN = "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)";

function StaggerTitle({ text, active }: { text: string; active: boolean }) {
  const chars = text.split("");
  return (
    <span
      aria-hidden="true"
      className="relative inline-block whitespace-nowrap"
    >
      {chars.map((char, i) => (
        <span
          key={`${char}-${i}`}
          className="relative inline-block overflow-hidden"
        >
          <MotionConfig
            transition={{
              delay: i * 0.022,
              duration: 0.32,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <motion.span
              className="inline-block text-ink/25"
              initial={false}
              animate={{ y: active ? "-110%" : "0%" }}
            >
              {char === " " ? " " : char}
            </motion.span>
            <motion.span
              className="absolute top-0 left-0 inline-block text-gradient-brand"
              initial={false}
              animate={{ y: active ? "0%" : "110%" }}
            >
              {char === " " ? " " : char}
            </motion.span>
          </MotionConfig>
        </span>
      ))}
    </span>
  );
}

export function HoverSlider({
  slides,
  interval = 4500,
  className,
}: {
  slides: readonly HoverSlide[];
  /** Autoplay interval, ms. */
  interval?: number;
  className?: string;
}) {
  const ui = useUi();
  const [active, setActive] = React.useState(0);
  const [userPaused, setUserPaused] = React.useState(false);
  const [hold, setHold] = React.useState(false);
  const [inView, setInView] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const playing = !userPaused && !reduced;
  const running = playing && !hold && inView && slides.length > 1;
  const current = slides[active];

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) =>
        e &&
        setInView(e.isIntersecting && document.visibilityState === "visible"),
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Autoplay: next title every few seconds; hovering or focusing holds it.
  React.useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(
      () => setActive((a) => (a + 1) % slides.length),
      interval,
    );
    return () => window.clearTimeout(t);
  }, [running, active, interval, slides.length]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootRef}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHold(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setHold(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null))
            setHold(false);
        }}
        className={cn(
          "grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16",
          className,
        )}
      >
        <div>
          <ul className="flex flex-col gap-1 sm:gap-2">
            {slides.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="group flex w-full items-baseline gap-4 rounded-2xl py-1 text-left font-heading text-[clamp(2rem,5vw,3.75rem)] leading-[1.05] font-bold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-brand-indigo/40"
                >
                  <span className="w-8 shrink-0 stat text-sm font-semibold text-ink-muted transition-colors group-aria-pressed:text-brand-indigo">
                    0{i + 1}
                  </span>
                  <span className="sr-only">{s.title}</span>
                  <StaggerTitle text={s.title} active={i === active} />
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-8 min-h-[8.5rem] border-l-2 border-brand-indigo/30 pl-6 sm:ml-12">
            <AnimatePresence mode="wait" initial={false}>
              {current && (
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  aria-live={running ? "off" : "polite"}
                >
                  {current.stat && (
                    <p className="stat text-3xl font-semibold text-ink">
                      {current.stat}
                      {current.eyebrow && (
                        <span className="ml-2 font-sans text-sm font-medium tracking-normal text-ink-muted">
                          {current.eyebrow}
                        </span>
                      )}
                    </p>
                  )}
                  <p className="mt-2 max-w-md text-base leading-relaxed sm:text-lg">
                    {current.body}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-ambient opacity-25 blur-3xl"
          />
          <div className="grid aspect-[5/4] w-full overflow-hidden rounded-card-lg shadow-lifted ring-1 ring-white/70 [&>*]:[grid-area:1/1]">
            {slides.map((s, i) => (
              <motion.div
                key={s.id}
                initial={false}
                animate={{ clipPath: i === active ? SHOWN : HIDDEN }}
                transition={{
                  ease: [0.33, 1, 0.68, 1],
                  duration: reduced ? 0 : 0.8,
                }}
                style={{ zIndex: i === active ? 2 : 1 }}
                className="relative size-full"
              >
                <Image
                  src={s.image.src}
                  alt={i === active ? s.image.alt : ""}
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  loading="eager"
                  className="object-cover"
                />
              </motion.div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3">
            <div className="flex flex-1 gap-2" aria-hidden="true">
              {slides.map((sl, i) => (
                <span
                  key={sl.id}
                  className="relative h-1 flex-1 overflow-hidden rounded-full bg-slate-200"
                >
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
              ))}
            </div>
            {!reduced && slides.length > 1 && (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={playing ? ui.highlights.pause : ui.highlights.play}
                className="glass-pill grid size-11 shrink-0 place-items-center text-ink"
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
    </MotionConfig>
  );
}
