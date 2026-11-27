"use client";

/*
 * Project Orbit Carousel: adapted from the "Dish Orbit Carousel" pattern.
 * A finished wall sits in a round frame; changing project swings it out over
 * the top on a wide orbit while the next one swings in from the other side.
 * The two-weight title wipes out and back in (thin line from the right, heavy
 * line from the left), the detail card cross-fades, and a band in the brand
 * colours follows the orbit and takes the project's accent.
 *
 * Changes from the original: brand tokens instead of raw colours, real
 * project data (no ratings/likes), autoplay with a visible pause button
 * (WCAG 2.2.2) instead of scroll pinning, and it pauses on hover, on focus,
 * off screen, in a hidden tab and under prefers-reduced-motion.
 */

import { gsap } from "gsap";
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Pause,
  Play,
} from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import type { ProjectCategoryId, ShowcaseProject } from "@/content/projects";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

// #region geometry (stage units: the plate stage is a 100 × 100 box)
export function wrapIndex(i: number, n: number): number {
  if (n <= 0) return 0;
  return ((Math.round(i) % n) + n) % n;
}

/** The shorter way round from one project to another. */
export function stepDirection(from: number, to: number, n: number): 1 | -1 {
  if (n <= 0) return 1;
  const fwd = (((to - from) % n) + n) % n;
  return fwd <= n - fwd ? 1 : -1;
}

/** First thumbnail in the strip window, keeping the current one in view. */
export function stripStart(index: number, n: number, visible: number): number {
  if (n <= visible) return 0;
  return Math.max(0, Math.min(index - 1, n - visible));
}

// The orbit's pivot sits far above the stage; its circle runs through the
// plate's centre (50, 50).
const ORBIT_X = 50;
const ORBIT_Y = -150;
const ORBIT_R = 200;
const BAND = 36;
// Plate box is inset 12% → 76 units square, top at 12. Pivot relative to it:
const PLATE_ORIGIN = "50% -213%";
const SWING = 50; // degrees the plate travels round the pivot
const THUMB = 88; // thumbnail pitch, px

/** A thick stroke along the orbit, tapering at both ends. Angles in degrees, 90 = straight down. */
export function arcPath(a0: number, a1: number, steps = 40): string {
  const outer: string[] = [];
  const inner: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = ((a0 + (a1 - a0) * t) * Math.PI) / 180;
    const h = (BAND / 2) * Math.pow(Math.sin(Math.PI * t), 0.45);
    const c = Math.cos(a);
    const s = Math.sin(a);
    outer.push(
      `${(ORBIT_X + c * (ORBIT_R + h)).toFixed(2)} ${(ORBIT_Y + s * (ORBIT_R + h)).toFixed(2)}`,
    );
    inner.push(
      `${(ORBIT_X + c * (ORBIT_R - h)).toFixed(2)} ${(ORBIT_Y + s * (ORBIT_R - h)).toFixed(2)}`,
    );
  }
  return `M${outer.join("L")}L${inner.reverse().join("L")}Z`;
}

/** Where the band rests for each project. */
const ARC_REST = [
  [66, 108],
  [62, 116],
  [72, 118],
  [64, 104],
] as const;
export function arcRest(index: number): readonly [number, number] {
  return ARC_REST[wrapIndex(index, ARC_REST.length)] ?? ARC_REST[0];
}
/** Mid-swap the band stretches to trail between the two plates. */
const ARC_SWEEP = [48, 132] as const;
// #endregion

const HIDE_1 = "inset(0% 0% 0% 100%)"; // thin line wipes in from the right
const HIDE_2 = "inset(0% 100% 0% 0%)"; // heavy line wipes in from the left
const SHOW = "inset(0% 0% 0% 0%)";

function subscribeMedia(query: string) {
  return (cb: () => void) => {
    const mq = window.matchMedia(query);
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  };
}
const subscribeReduced = subscribeMedia("(prefers-reduced-motion: reduce)");
const getReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const subscribeVisibility = (cb: () => void) => {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
};
const getPageVisible = () => document.visibilityState === "visible";
const yes = () => true;
const no = () => false;

/** Resolve a colour token (e.g. "brand-sky") so GSAP can tween between them. */
function tokenColor(token: string): string {
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue(`--color-${token}`)
    .trim();
  return v || "currentColor";
}

export type ProjectOrbitCarouselProps = {
  projects: readonly ShowcaseProject[];
  categoryLabels: Record<ProjectCategoryId, string>;
  /** Autoplay interval in ms. */
  interval?: number;
  className?: string;
};

export function ProjectOrbitCarousel({
  projects,
  categoryLabels,
  interval = 6000,
  className,
}: ProjectOrbitCarouselProps) {
  const n = projects.length;
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState<"overview" | "details">("overview");
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [hold, setHold] = useState(false);
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(4);

  const reduced = useSyncExternalStore(subscribeReduced, getReduced, no);
  const pageVisible = useSyncExternalStore(
    subscribeVisibility,
    getPageVisible,
    yes,
  );
  // Reduced motion starts paused; the button always overrides.
  const playing = userPaused === null ? !reduced : !userPaused;
  const running = playing && !hold && inView && pageVisible && n > 1;

  const rootRef = useRef<HTMLDivElement>(null);
  const winRef = useRef<HTMLDivElement>(null);
  const arcRef = useRef<SVGPathElement>(null);
  const plates = useRef<(HTMLDivElement | null)[]>([]);
  const heads = useRef<(HTMLDivElement | null)[]>([]);
  const bodies = useRef<(HTMLDivElement | null)[]>([]);
  const arc = useRef({ a0: arcRest(0)[0], a1: arcRest(0)[1] });
  const shown = useRef(-1);
  const indexRef = useRef(0);
  const dirRef = useRef<1 | -1>(1);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const reducedRef = useRef(reduced);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  const go = useCallback(
    (to: number, dir?: 1 | -1) => {
      const cur = indexRef.current;
      const next = wrapIndex(to, n);
      if (n < 2 || next === cur) return;
      dirRef.current = dir ?? stepDirection(cur, next, n);
      indexRef.current = next;
      setIndex(next);
    },
    [n],
  );
  const step = (d: 1 | -1) => go(indexRef.current + d, d);

  // Pause while off screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => entry && setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // How many thumbnails fit the strip window.
  useEffect(() => {
    const el = winRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() =>
      setVisible(Math.max(1, Math.floor(el.clientWidth / THUMB))),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The swap. Every project is in the DOM; GSAP only moves the outgoing and incoming ones.
  useLayoutEffect(() => {
    const from = shown.current;
    const to = index;
    const parts = (i: number) => {
      const head = heads.current[i] ?? null;
      return {
        plate: plates.current[i] ?? null,
        head,
        eye: head?.querySelector("[data-eye]") ?? null,
        t1: head?.querySelector("[data-t1]") ?? null,
        t2: head?.querySelector("[data-t2]") ?? null,
        body: bodies.current[i] ?? null,
      };
    };
    const drawArc = () =>
      arcRef.current?.setAttribute(
        "d",
        arcPath(arc.current.a0, arc.current.a1),
      );
    const rest = arcRest(to);
    const tint = tokenColor(projects[to]?.accent ?? "brand-sky");
    tlRef.current?.progress(1).kill();
    const b = parts(to);
    gsap.set(plates.current, { transformOrigin: PLATE_ORIGIN });

    if (from === -1 || from === to || reducedRef.current) {
      for (let i = 0; i < n; i++) {
        if (i === to) continue;
        const p = parts(i);
        gsap.set([p.plate, p.head, p.body], { autoAlpha: 0 });
      }
      gsap.set([b.plate, b.head, b.body, b.eye], {
        autoAlpha: 1,
        rotation: 0,
        y: 0,
      });
      gsap.set([b.t1, b.t2], { clipPath: SHOW });
      arc.current.a0 = rest[0];
      arc.current.a1 = rest[1];
      drawArc();
      if (arcRef.current) gsap.set(arcRef.current, { fill: tint });
      shown.current = to;
      return;
    }

    const a = parts(from);
    const d = dirRef.current;
    const tl = gsap.timeline({
      onComplete: () => {
        tlRef.current = null;
      },
    });
    tlRef.current = tl;
    // plate: out over the top on the orbit, the next swings in from the far side
    tl.to(
      a.plate,
      { rotation: SWING * d, duration: 0.62, ease: "power2.in" },
      0,
    )
      .set(a.plate, { autoAlpha: 0, rotation: 0 }, 0.62)
      .fromTo(
        b.plate,
        { autoAlpha: 1, rotation: -SWING * d },
        { rotation: 0, duration: 0.95, ease: "power3.out" },
        0.3,
      );
    // title: thin line clips away to the right, heavy line to the left, then the next wipes in
    tl.to(a.t1, { clipPath: HIDE_1, duration: 0.42, ease: "power2.in" }, 0)
      .to(a.t2, { clipPath: HIDE_2, duration: 0.42, ease: "power2.in" }, 0.06)
      .to(a.eye, { autoAlpha: 0, duration: 0.25 }, 0)
      .set(a.head, { autoAlpha: 0 }, 0.5)
      .set(b.head, { autoAlpha: 1 }, 0.5)
      .fromTo(
        b.eye,
        { autoAlpha: 0, y: 6 },
        { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" },
        0.55,
      )
      .fromTo(
        b.t1,
        { clipPath: HIDE_1 },
        { clipPath: SHOW, duration: 0.7, ease: "power3.out" },
        0.55,
      )
      .fromTo(
        b.t2,
        { clipPath: HIDE_2 },
        { clipPath: SHOW, duration: 0.7, ease: "power3.out" },
        0.62,
      );
    // card: cross-fade, the incoming rows rise in turn
    tl.to(
      a.body,
      { autoAlpha: 0, y: -6, duration: 0.3, ease: "power1.in" },
      0.05,
    ).set(b.body, { autoAlpha: 1, y: 0 }, 0.4);
    if (b.body)
      tl.fromTo(
        b.body.children,
        { autoAlpha: 0, y: 10 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
        },
        0.4,
      );
    // the band stretches along the orbit, settles into the next span and takes its colour
    tl.to(
      arc.current,
      {
        a0: ARC_SWEEP[0],
        a1: ARC_SWEEP[1],
        duration: 0.6,
        ease: "power2.inOut",
        onUpdate: drawArc,
      },
      0,
    ).to(
      arc.current,
      {
        a0: rest[0],
        a1: rest[1],
        duration: 0.85,
        ease: "power3.out",
        onUpdate: drawArc,
      },
      0.6,
    );
    if (arcRef.current)
      tl.to(
        arcRef.current,
        { fill: tint, duration: 1.1, ease: "power1.inOut" },
        0.1,
      );
    shown.current = to;
  }, [index, n, projects]);

  useEffect(() => () => void tlRef.current?.kill(), []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };
  const onPointerDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.4)
      step(dx < 0 ? 1 : -1);
  };

  const project = projects[index];
  const start = stripStart(index, n, visible);
  const enquiry = project
    ? whatsappLink(
        `Hi Print Era! I saw the "${project.title} ${project.subtitle}" wall on your website and would like something similar.`,
      )
    : undefined;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Walls we have printed"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHold(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null))
          setHold(false);
      }}
      className={cn(
        "relative rounded-card-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-sky",
        className,
      )}
    >
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-x-8 gap-y-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* Stage: the orbiting plates */}
        <div
          className="relative mx-auto aspect-square w-full max-w-[22rem] touch-pan-y select-none sm:max-w-none"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (swipe.current = null)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="pointer-events-none absolute inset-0 size-full overflow-visible"
          >
            <path
              ref={arcRef}
              d={arcPath(arcRest(0)[0], arcRest(0)[1])}
              style={{
                fill: `var(--color-${projects[0]?.accent ?? "brand-sky"})`,
                opacity: 0.32,
              }}
            />
          </svg>

          <div className="absolute inset-[12%]">
            {projects.map((p, i) => (
              <div
                key={p.id}
                ref={(el) => {
                  plates.current[i] = el;
                }}
                aria-hidden={i !== index}
                className={cn(
                  "absolute inset-0 will-change-transform",
                  i !== 0 && "invisible",
                )}
                style={{ transformOrigin: PLATE_ORIGIN }}
              >
                <div className="size-full rounded-full bg-gradient-brand p-[3%] shadow-lifted">
                  <div className="relative size-full overflow-hidden rounded-full ring-1 ring-white/30">
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      fill
                      sizes="(min-width: 1280px) 340px, (min-width: 640px) 40vw, 80vw"
                      loading="eager"
                      fetchPriority={i === 0 ? "high" : "low"}
                      draggable={false}
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Side pager */}
          <div className="absolute top-1/2 left-0 flex -translate-y-1/2 flex-col items-center gap-0">
            {projects.map((p, i) => (
              <button
                key={p.id}
                type="button"
                aria-label={`Show ${p.title} ${p.subtitle}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
                className="group grid h-6 w-6 place-items-center rounded-full transition-[height] duration-(--duration-slow) ease-glass aria-[current]:h-8"
              >
                <i className="block h-1 w-1 rounded-full bg-white/60 transition-all duration-(--duration-slow) ease-glass group-hover:bg-white group-aria-[current]:h-6 group-aria-[current]:bg-white" />
              </button>
            ))}
          </div>
        </div>

        {/* Title + detail card */}
        <div className="flex min-w-0 flex-col gap-5">
          <div className="grid">
            {projects.map((p, i) => (
              <div
                key={p.id}
                ref={(el) => {
                  heads.current[i] = el;
                }}
                aria-hidden={i !== index}
                className={cn("[grid-area:1/1]", i !== 0 && "invisible")}
              >
                <p
                  data-eye
                  className="mb-2 text-xs font-semibold tracking-[0.18em] text-brand-sky uppercase"
                >
                  {String(i + 1).padStart(2, "0")} ·{" "}
                  {categoryLabels[p.category]}
                </p>
                <p className="font-heading leading-none text-white uppercase">
                  <span
                    data-t1
                    className="block text-[clamp(2rem,3.6vw,3.25rem)] font-extralight tracking-[-0.015em]"
                  >
                    {p.title}
                  </span>
                  <span
                    data-t2
                    className="mt-1 block text-[clamp(2.25rem,4.2vw,3.75rem)] font-extrabold tracking-[-0.03em]"
                  >
                    {p.subtitle}
                  </span>
                </p>
              </div>
            ))}
          </div>

          <div className="glass-strong p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 whitespace-nowrap">
                <span
                  aria-hidden="true"
                  className="h-9 w-1.5 rounded-full transition-colors duration-(--duration-slow)"
                  style={{
                    background: `var(--color-${project?.accent ?? "brand-sky"})`,
                  }}
                />
                <div>
                  <p className="text-sm font-semibold text-white">
                    {project?.space}
                  </p>
                  <p className="text-xs text-white/75">Finished project</p>
                </div>
              </div>
              <div
                role="group"
                aria-label="Project info"
                className="flex rounded-full bg-white/10 p-0.5 text-xs"
              >
                {(["overview", "details"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={tab === t}
                    onClick={() => setTab(t)}
                    className="rounded-full px-3 py-1.5 font-medium text-white/80 capitalize transition-colors aria-pressed:bg-white aria-pressed:text-ink"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid">
              {projects.map((p, i) => (
                <div
                  key={p.id}
                  ref={(el) => {
                    bodies.current[i] = el;
                  }}
                  aria-hidden={i !== index}
                  className={cn("[grid-area:1/1]", i !== 0 && "invisible")}
                >
                  {tab === "overview" ? (
                    <p className="min-h-[4.5rem] text-sm leading-relaxed text-white/90">
                      {p.description}
                    </p>
                  ) : (
                    <ul className="flex min-h-[4.5rem] flex-wrap content-start gap-2">
                      {[categoryLabels[p.category], ...p.details].map((d) => (
                        <li
                          key={d}
                          className="rounded-full bg-white/12 px-3 py-1 text-xs text-white"
                        >
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
            <a
              href={enquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Ask about a wall like this
              <span className="sr-only">(opens WhatsApp)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Thumbnail strip */}
      <div className="mt-6 flex items-center gap-1">
        <button
          type="button"
          aria-label="Previous project"
          onClick={() => step(-1)}
          className="grid size-10 shrink-0 place-items-center rounded-full text-white hover:bg-white/10"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <div
          ref={winRef}
          className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,black_88%,transparent)]"
        >
          <div
            className="flex transition-transform duration-600 ease-glass"
            style={{ transform: `translateX(${-start * THUMB}px)` }}
          >
            {projects.map((p, i) => (
              <div
                key={p.id}
                className={cn(
                  "flex shrink-0 justify-center py-1 transition-[visibility] duration-600",
                  (i < start || i >= start + visible) && "invisible",
                )}
                style={{ width: THUMB }}
              >
                <button
                  type="button"
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => go(i)}
                  className="group relative flex w-20 flex-col items-center gap-1.5 overflow-hidden rounded-card-sm px-1 pt-2 pb-2.5 transition-colors duration-(--duration-slow) hover:bg-white/8 aria-[current]:bg-white/14"
                >
                  <span className="relative size-12 overflow-hidden rounded-full ring-2 ring-white/25 transition-transform duration-(--duration-slow) group-aria-[current]:scale-105 group-aria-[current]:ring-white/80">
                    <Image
                      src={p.image.src}
                      alt=""
                      fill
                      sizes="48px"
                      loading="eager"
                      className="object-cover"
                    />
                  </span>
                  <span className="line-clamp-2 text-center text-[0.6875rem] leading-tight font-medium text-white/85">
                    {p.title} {p.subtitle}
                  </span>
                  {i === index && (
                    <span
                      key={`${index}-progress`}
                      aria-hidden="true"
                      onAnimationEnd={() => running && go(index + 1, 1)}
                      className="orbit-progress absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-brand-sky"
                      style={
                        {
                          "--orbit-interval": `${interval}ms`,
                          animationPlayState: running ? "running" : "paused",
                          visibility: playing ? "visible" : "hidden",
                        } as React.CSSProperties
                      }
                    />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          aria-label="Next project"
          onClick={() => step(1)}
          className="grid size-10 shrink-0 place-items-center rounded-full text-white hover:bg-white/10"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={playing ? "Pause autoplay" : "Play autoplay"}
          onClick={() => setUserPaused(playing)}
          className="glass-pill ml-1 grid size-10 shrink-0 place-items-center"
        >
          {playing ? (
            <Pause className="size-4" aria-hidden="true" />
          ) : (
            <Play className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <p className="sr-only" aria-live={running ? "off" : "polite"}>
        {project
          ? `Project ${index + 1} of ${n}: ${project.title} ${project.subtitle}, ${project.space}`
          : ""}
      </p>
    </div>
  );
}
