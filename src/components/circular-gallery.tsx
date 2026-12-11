"use client";

/*
 * Circular Gallery: adapted from the "Carousel Circular Image Gallery"
 * pattern. Each image waits as a small circle on a row of dots; choosing one
 * grows its circle to the centre and sweeps it across the frame, while the
 * previous image shrinks back and bounces down into its dot.
 *
 * Print Era changes: GSAP + MotionPathPlugin from the installed `gsap`
 * package (the original injected CDN scripts), unique clip ids per instance,
 * "busy" derived from state instead of setState-in-effect, autoplay with a
 * pause button that also pauses on hover, keyboard focus, off screen and in a
 * hidden tab, instant swaps under reduced motion, a label list as the
 * accessible control (the SVG dots stay as a pointer shortcut), brand glass
 * controls, and images served through the Next image optimiser.
 */

import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import * as React from "react";

import { useUi } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

gsap.registerPlugin(MotionPathPlugin);

export type GalleryItem = { title: string; src: string; note?: string };

const VIEW = 400;
const GAP = 10;
const R = 7;
const DURATION = 0.4;
const BIG = R * 700;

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

/** Optimised URL for an image inside an SVG <image> (no next/image there). */
const optimised = (src: string) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=828&q=75`;

const dotX = (i: number, total: number) =>
  VIEW / 2 - (total * (R * 2 + GAP) - GAP) / 2 + i * (R * 2 + GAP);
const DOT_Y = VIEW - 30;

function GalleryImage({
  uid,
  index,
  total,
  src,
  open,
  inPlace,
  reduced,
  onInPlace,
}: {
  uid: string;
  index: number;
  total: number;
  src: string;
  open: boolean;
  inPlace: boolean;
  reduced: boolean;
  onInPlace: (i: number) => void;
}) {
  const clip = React.useRef<SVGCircleElement>(null);
  const first = React.useRef(true);

  React.useEffect(() => {
    const el = clip.current;
    if (!el) return;
    const initial = first.current || reduced;
    first.current = false;
    const small = { cx: dotX(index, total), cy: DOT_Y, r: R };
    const smallAbove = { cx: dotX(index, total), cy: VIEW / 2, r: R * 2 };
    const center = { cx: VIEW / 2, cy: VIEW / 2, r: R * 7 };
    const end = { cx: VIEW / 2 - BIG, cy: VIEW / 2, r: BIG };
    const start = { cx: VIEW / 2 + BIG, cy: VIEW / 2, r: BIG };
    const flip = initial ? 0 : DURATION;
    const up = initial ? 0 : 0.2;
    const bounce = initial ? 0.01 : 1;
    const base = { transformOrigin: "center center" };
    let tl: gsap.core.Timeline;
    if (open) {
      tl = gsap
        .timeline()
        .set(el, { ...base, ...small })
        .to(el, { ...base, ...center, duration: up, ease: "power3.inOut" })
        .to(el, {
          ...base,
          ...end,
          duration: flip,
          ease: "power4.in",
          onComplete: () => onInPlace(index),
        });
    } else {
      tl = gsap
        .timeline({ overwrite: true })
        .set(el, { ...base, ...start })
        .to(el, {
          ...base,
          ...center,
          delay: flip + up,
          duration: flip,
          ease: "power4.out",
        })
        .to(el, {
          ...base,
          motionPath: { path: [smallAbove, small], curviness: 1 },
          duration: bounce,
          ease: "bounce.out",
        });
    }
    return () => {
      tl.kill();
    };
    // Only the open state drives the animation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <svg
      viewBox={`0 0 ${VIEW} ${VIEW}`}
      preserveAspectRatio="xMidYMid slice"
      className="size-full"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`${uid}-c${index}`}>
          <circle ref={clip} cx={dotX(index, total)} cy={DOT_Y} r={R} />
        </clipPath>
        <clipPath id={`${uid}-s${index}`}>
          <rect width={VIEW} height={VIEW} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-${inPlace ? "s" : "c"}${index})`}>
        <image
          width={VIEW}
          height={VIEW}
          href={optimised(src)}
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none"
        />
      </g>
    </svg>
  );
}

export function CircularGallery({
  items,
  label,
  interval = 4500,
  className,
}: {
  items: readonly GalleryItem[];
  label: string;
  interval?: number;
  className?: string;
}) {
  const ui = useUi();
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const n = items.length;
  const [opened, setOpened] = React.useState(0);
  const [inPlace, setInPlace] = React.useState(0);
  const [userPaused, setUserPaused] = React.useState(false);
  const [hold, setHold] = React.useState(false);
  const [near, setNear] = React.useState(false);
  const [inView, setInView] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const reduced = React.useSyncExternalStore(subscribeReduced, getReduced, no);
  const pageVisible = React.useSyncExternalStore(
    subscribeVisibility,
    getPageVisible,
    yes,
  );
  const busy = opened !== inPlace && !reduced;
  const playing = !userPaused && !reduced;
  const running = playing && !hold && inView && pageVisible && n > 1;

  const select = React.useCallback(
    (i: number) => {
      const next = ((i % n) + n) % n;
      setOpened(next);
      if (reduced) setInPlace(next);
    },
    [n, reduced],
  );

  // Load the images just before the gallery scrolls into view; play only while on screen.
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e) return;
        if (e.isIntersecting) setNear(true);
        setInView(e.intersectionRatio > 0.4);
      },
      { rootMargin: "600px 0px", threshold: [0, 0.4] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!running || busy) return;
    const t = window.setTimeout(() => select(opened + 1), interval);
    return () => window.clearTimeout(t);
  }, [running, busy, opened, interval, select]);

  const current = items[opened];

  return (
    <div
      ref={rootRef}
      className={cn("grid gap-6", className)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHold(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null))
          setHold(false);
      }}
    >
      <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
        <div
          aria-hidden="true"
          className="absolute -inset-8 -z-10 rounded-full bg-gradient-ambient opacity-25 blur-3xl"
        />
        <div
          role="img"
          aria-label={
            current ? `${current.title}: ${ui.materials.illustration}` : label
          }
          className="relative size-full overflow-hidden rounded-card-lg bg-slate-200 shadow-lifted ring-1 ring-white/70"
        >
          {near &&
            items.map((item, i) => (
              <div
                key={item.src}
                className="absolute inset-0"
                style={{ zIndex: inPlace === i ? i : n + 1 }}
              >
                <GalleryImage
                  uid={uid}
                  index={i}
                  total={n}
                  src={item.src}
                  open={opened === i}
                  inPlace={inPlace === i}
                  reduced={reduced}
                  onInPlace={setInPlace}
                />
              </div>
            ))}
          {/* Dots: a pointer shortcut; the list beside the gallery is the accessible control */}
          <svg
            viewBox={`0 0 ${VIEW} ${VIEW}`}
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[100] size-full"
          >
            {items.map((item, i) => (
              <circle
                key={item.src}
                onClick={() => !busy && select(i)}
                className={cn(
                  "pointer-events-auto cursor-pointer fill-transparent transition-[stroke] duration-300",
                  opened === i
                    ? "stroke-white"
                    : "stroke-white/60 hover:stroke-white",
                )}
                strokeWidth={opened === i ? 2.5 : 1.5}
                cx={dotX(i, n)}
                cy={DOT_Y}
                r={R + 2}
              />
            ))}
          </svg>
          {/* One pill in the top-left corner: the client's images carry detail
              callouts in the other corners, which must stay uncovered. */}
          {current && (
            <p
              aria-hidden="true"
              className="on-media glass-pill absolute top-4 left-4 z-[101] px-4 py-1.5 text-sm font-semibold"
            >
              {current.title}
              <span className="ml-2 text-[11px] font-medium tracking-wide capitalize opacity-80">
                {ui.materials.illustration}
              </span>
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => !busy && select(opened - 1)}
          aria-disabled={busy}
          aria-label={ui.materials.previous}
          className="glass-strong absolute top-1/2 -left-3 z-[102] grid size-12 -translate-y-1/2 place-items-center rounded-full text-ink transition hover:scale-105 aria-disabled:opacity-60 sm:-left-6"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => !busy && select(opened + 1)}
          aria-disabled={busy}
          aria-label={ui.materials.next}
          className="glass-strong absolute top-1/2 -right-3 z-[102] grid size-12 -translate-y-1/2 place-items-center rounded-full text-ink transition hover:scale-105 aria-disabled:opacity-60 sm:-right-6"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex items-start justify-between gap-4">
        <ul className="flex flex-wrap gap-2" aria-label={label}>
          {items.map((item, i) => (
            <li key={item.src}>
              <button
                type="button"
                aria-pressed={opened === i}
                onClick={() => !busy && select(i)}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  opened === i
                    ? "bg-gradient-cta text-white shadow-soft"
                    : "glass-pill text-ink hover:bg-white",
                )}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ul>
        {!reduced && (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={playing ? ui.materials.pause : ui.materials.play}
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
      <p className="sr-only" aria-live={running ? "off" : "polite"}>
        {current ? `${current.title}. ${current.note ?? ""}` : ""}
      </p>
    </div>
  );
}
