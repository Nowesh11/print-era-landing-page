"use client";

/*
 * Picture Rail Gallery: adapted from the "Picture Rail Gallery" pattern.
 * Prints hang from hooks on a gallery rail. Brushing along the rail lights a
 * print (it lifts off the wall under its lamp and faces the pointer), prints
 * can be slid along the rail and swing on their wires, and opening one lifts
 * it into a detail view that turns over to a job card.
 *
 * Print Era changes: brand tokens instead of brass/oak/gold, no frame
 * mouldings (the work is printed straight onto walls), a job card instead of
 * a framer's back, the real "on the wall" photo and an enquiry link in the
 * detail view, a visible pause button for autoplay (WCAG 2.2.2), autoplay
 * pauses off screen and in hidden tabs, next/image, and React Compiler-safe
 * refs (no ref writes during render, no setState inside effects).
 */

import { ArrowUpRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import * as React from "react";
import { createPortal } from "react-dom";

import { useUi } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

export interface PictureRailItem {
  id: string;
  /** Accessible name, caption and detail title. */
  title: string;
  /** Second caption line, e.g. "Devotional · Hallway". */
  subtitle?: string;
  description?: string;
  /** Artwork shown on the rail. */
  image: string;
  alt?: string;
  /** Width ÷ height of the artwork. Defaults to 0.8. */
  aspect?: number;
  /** Extra wire length in frame units (about -0.1 to 0.3). */
  drop?: number;
  /** Short wall label, e.g. "Hot selling". */
  tag?: string;
  /** Lines listed in the detail view and on the job card. */
  details?: readonly string[];
  /** Photo of the finished job in the room. */
  wallImage?: string;
  wallAlt?: string;
  /** Call to action in the detail view (e.g. a WhatsApp enquiry). */
  link?: { href: string; label: string; external?: boolean };
}

export interface PictureRailGalleryLabels {
  front: string;
  back: string;
  close: string;
  /** Hint after the lit print's caption. */
  open: string;
}

export interface PictureRailGalleryProps extends React.ComponentProps<"section"> {
  items: readonly PictureRailItem[];
  /** Accessible name of the rail. */
  railLabel?: string;
  /** Shown under the wall while no print is lit. */
  caption?: string;
  /** Call to action rendered under the caption. */
  action?: React.ReactNode;
  /** Lights the prints one by one until the visitor interacts. */
  autoplay?: boolean;
  /** Milliseconds each print stays lit during autoplay. */
  interval?: number;
  labels?: PictureRailGalleryLabels;
}

const DEFAULT_LABELS: PictureRailGalleryLabels = {
  front: "Artwork",
  back: "Job card",
  close: "Close",
  open: "Tap to open",
};
const PERSPECTIVE = 1200;
const GAP = 0.3;
const BREATH = 0.1;
const MARGIN = 0.05;
const EDGE = 36;
const RAIL_MIN_UNIT = 90;
const RAIL_MAX_UNIT = 170;
const CAROUSEL_MAX_UNIT = 150;
const LIFT_SCALE = 0.06;
/** Each print is laid out at twice its size and scaled back so the photo stays sharp while it tilts. */
const SUPERSAMPLE = 2;
const LIFT_GROW = 1.12;
const LIFT_Z = 26;
const TILT_X = -6;
const TILT_Y = 4;
const SWING_MAX = 14;
const SWING_DAMP = 2.2;
const SWING_G = 3900;
const SWING_COUPLING = 0.08;
const DRAG_COUPLING = 0.16;
const NEIGHBOUR_KICK = 12;
const DEG = 180 / Math.PI;
const RIM = 0.014;

const SHADE = "var(--color-slate-950)";
const LIGHT = "var(--color-white)";
const METAL =
  "linear-gradient(to bottom, var(--color-slate-100) 0%, var(--color-slate-300) 32%, var(--color-slate-500) 72%, var(--color-slate-600) 100%)";
const METAL_SIDE =
  "linear-gradient(to right, var(--color-slate-200), var(--color-slate-500) 70%, var(--color-slate-600))";
const GLOW =
  "color-mix(in oklab, var(--color-brand-sky) 55%, var(--color-white))";

function stamp(event: { timeStamp: number }) {
  const now = performance.now();
  return event.timeStamp > 0 && event.timeStamp <= now + 1
    ? event.timeStamp
    : now;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

/** Real walls are never perfect: each print rests a little crooked (±1.5°). */
function restTilt(i: number) {
  return (((i * 37 + 11) % 7) - 3) * 0.5;
}

type Shape = { mold: number; w: number; h: number };

function shapeOf(item: PictureRailItem): Shape {
  const aspect = clamp(item.aspect ?? 0.8, 0.4, 2.5);
  const iw = Math.sqrt(aspect);
  return { mold: RIM, w: iw + 2 * RIM, h: 1 / iw + 2 * RIM };
}

type Layout = {
  width: number;
  unit: number;
  carousel: boolean;
  railTop: number;
  railT: number;
  pivotY: number;
  tops: number[];
  stageH: number;
};

function layoutFor(shapes: Shape[], drops: number[], width: number): Layout {
  const n = shapes.length;
  const sumW = shapes.reduce((sum, s) => sum + s.w, 0);
  const maxW = shapes.reduce((m, s) => Math.max(m, s.w), 0);
  const fit = n
    ? (width - 2 * EDGE) /
      (sumW + Math.max(0, n - 1) * GAP + 2 * BREATH + maxW * (LIFT_GROW - 1))
    : RAIL_MAX_UNIT;
  const carousel = fit < RAIL_MIN_UNIT;
  const unit = carousel
    ? clamp(width * 0.34, 110, CAROUSEL_MAX_UNIT)
    : Math.min(RAIL_MAX_UNIT, fit);
  const railTop = 6;
  const railT = Math.round(clamp(unit * 0.09, 9, 14));
  const pivotY = railTop + railT + Math.round(unit * 0.045) + 2;
  const maxH = shapes.reduce((m, s) => Math.max(m, s.h), 0) * unit;
  const centre = pivotY + unit * 0.3 + maxH / 2;
  const tops = shapes.map((s, i) =>
    Math.round(
      Math.max(
        pivotY + unit * 0.14,
        centre - (s.h * unit) / 2 + clamp(drops[i] ?? 0, -0.15, 0.6) * unit,
      ),
    ),
  );
  const bottom = shapes.reduce(
    (m, s, i) => Math.max(m, (tops[i] ?? 0) + s.h * unit),
    pivotY,
  );
  return {
    width,
    unit,
    carousel,
    railTop,
    railT,
    pivotY,
    tops,
    stageH: Math.round(bottom + 40),
  };
}

type Sim = {
  x: number[];
  vx: number[];
  tx: number[];
  sw: number[];
  vsw: number[];
  e: number[];
  ve: number[];
  te: number[];
  ty: number[];
  vty: number[];
  tty: number[];
  drag: number;
  grab: number;
  free: number;
  last: number;
  raf: number;
  hx: number[];
  hv: number[];
};

function emptySim(): Sim {
  return {
    x: [],
    vx: [],
    tx: [],
    sw: [],
    vsw: [],
    e: [],
    ve: [],
    te: [],
    ty: [],
    vty: [],
    tty: [],
    drag: -1,
    grab: 0,
    free: 0,
    last: 0,
    raf: 0,
    hx: [],
    hv: [],
  };
}

/** Hook to print centre in px. Longer wires swing slower. */
function pendulum(lay: Layout, shape: Shape, i: number) {
  return Math.max(
    30,
    (lay.tops[i] ?? 0) - lay.pivotY + (shape.h * lay.unit) / 2,
  );
}

/** Horizontal reach of a hanging print from its hook, swing and lift included. */
function reach(s: Sim, lay: Layout, shape: Shape, i: number) {
  const e = clamp(s.e[i] ?? 0, 0, 1);
  const half = (shape.w * lay.unit * (1 + (LIFT_GROW - 1) * e)) / 2;
  const top = (lay.tops[i] ?? 0) - lay.pivotY;
  const bottom = top + shape.h * lay.unit;
  const r = (s.sw[i] ?? 0) / DEG;
  const c = Math.cos(r);
  const sn = Math.sin(r);
  return [
    Math.min(-half * c - top * sn, -half * c - bottom * sn),
    Math.max(half * c - top * sn, half * c - bottom * sn),
  ] as const;
}

/** Prints can't pass through each other or the rail ends. */
function resolveContacts(s: Sim, lay: Layout, list: Shape[], margin: number) {
  const n = list.length;
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < n - 1; i++) {
      const a = list[i];
      const b = list[i + 1];
      if (!a || !b) continue;
      const overlap =
        (s.x[i] ?? 0) +
        reach(s, lay, a, i)[1] -
        ((s.x[i + 1] ?? 0) + reach(s, lay, b, i + 1)[0]) +
        margin;
      if (overlap <= 0) continue;
      if (i === s.drag) s.x[i + 1] = (s.x[i + 1] ?? 0) + overlap;
      else if (i + 1 === s.drag) s.x[i] = (s.x[i] ?? 0) - overlap;
      else {
        s.x[i] = (s.x[i] ?? 0) - overlap / 2;
        s.x[i + 1] = (s.x[i + 1] ?? 0) + overlap / 2;
      }
      const va = s.vx[i] ?? 0;
      const vb = s.vx[i + 1] ?? 0;
      if (va > vb) {
        const shared = (va + vb) / 2;
        if (i !== s.drag) s.vx[i] = shared;
        if (i + 1 !== s.drag) s.vx[i + 1] = shared;
      }
    }
  }
  if (!lay.carousel && n > 0) {
    const lo = 6;
    const hi = lay.width - 6;
    const first = list[0];
    const last = list[n - 1];
    if (first) {
      const l0 = reach(s, lay, first, 0)[0];
      if ((s.x[0] ?? 0) + l0 < lo) {
        s.x[0] = lo - l0;
        s.vx[0] = Math.abs(s.vx[0] ?? 0) * 0.3;
      }
    }
    for (let i = 0; i < n - 1; i++) {
      const a = list[i];
      const b = list[i + 1];
      if (!a || !b) continue;
      const min =
        (s.x[i] ?? 0) +
        reach(s, lay, a, i)[1] -
        reach(s, lay, b, i + 1)[0] +
        margin;
      if ((s.x[i + 1] ?? 0) < min) s.x[i + 1] = min;
    }
    if (last) {
      const rn = reach(s, lay, last, n - 1)[1];
      if ((s.x[n - 1] ?? 0) + rn > hi) {
        s.x[n - 1] = hi - rn;
        s.vx[n - 1] = -Math.abs(s.vx[n - 1] ?? 0) * 0.3;
      }
    }
    for (let i = n - 2; i >= 0; i--) {
      const a = list[i];
      const b = list[i + 1];
      if (!a || !b) continue;
      const max =
        (s.x[i + 1] ?? 0) +
        reach(s, lay, b, i + 1)[0] -
        reach(s, lay, a, i)[1] -
        margin;
      if ((s.x[i] ?? 0) > max) s.x[i] = max;
    }
  }
}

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

export function PictureRailGallery({
  items,
  railLabel = "Picture rail",
  caption,
  action,
  autoplay = false,
  interval = 3200,
  labels = DEFAULT_LABELS,
  className,
  ...rest
}: PictureRailGalleryProps) {
  const ui = useUi();
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const count = items.length;
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const hangs = React.useRef<(HTMLDivElement | null)[]>([]);
  const backs = React.useRef<(HTMLDivElement | null)[]>([]);
  const swings = React.useRef<(HTMLSpanElement | null)[]>([]);
  const slots = React.useRef<(HTMLButtonElement | null)[]>([]);
  const tilts = React.useRef<(HTMLSpanElement | null)[]>([]);
  const lights = React.useRef<(HTMLSpanElement | null)[]>([]);
  const glares = React.useRef<(HTMLSpanElement | null)[]>([]);
  const dims = React.useRef<(HTMLSpanElement | null)[]>([]);
  const shadows = React.useRef<(HTMLSpanElement | null)[]>([]);
  const washes = React.useRef<(HTMLSpanElement | null)[]>([]);
  const sim = React.useRef(emptySim());
  const shapes = React.useMemo(() => items.map(shapeOf), [items]);
  const drops = React.useMemo(
    () => items.map((item) => item.drop ?? 0),
    [items],
  );
  const [width, setWidth] = React.useState(0);
  const layout = React.useMemo(
    () => layoutFor(shapes, drops, width),
    [shapes, drops, width],
  );
  const [activeState, setActiveState] = React.useState<number | null>(null);
  const current =
    activeState !== null && activeState >= 0 && activeState < count
      ? activeState
      : null;
  const firstCentre = Math.min(1, Math.max(0, count - 1));
  const [centre, setCentre] = React.useState(firstCentre);
  const [focusIndex, setFocusIndex] = React.useState(0);
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);
  const [playing, setPlaying] = React.useState(autoplay);
  const [inView, setInView] = React.useState(false);
  const [lifted, setLifted] = React.useState<number | null>(null);
  const reduced = React.useSyncExternalStore(subscribeReduced, getReduced, no);
  const pageVisible = React.useSyncExternalStore(
    subscribeVisibility,
    getPageVisible,
    yes,
  );
  const running = playing && !reduced && inView && pageVisible;
  const returnFocus = React.useRef<number | null>(null);
  const pendingOpen = React.useRef(-1);
  const requested = React.useRef<number | null | undefined>(undefined);
  const pointer = React.useRef({
    id: -1,
    index: -1,
    x: 0,
    y: 0,
    moved: false,
    kind: "",
    swipe: 0,
    lastX: 0,
    lastT: 0,
    v: 0,
  });
  const live = React.useRef({
    active: null as number | null,
    layout,
    shapes,
    reduced,
    count,
    openIndex: null as number | null,
    carouselIndex: firstCentre,
  });

  // Mirror the latest render into the ref the physics loop reads. Declared
  // first so the layout effects below already see this render's values.
  React.useLayoutEffect(() => {
    live.current = {
      ...live.current,
      active: current,
      layout,
      shapes,
      reduced,
      count,
      openIndex,
    };
  });

  React.useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    // ResizeObserver reports the first size on observe.
    const observer = new ResizeObserver((entries) => {
      const box = entries[0];
      if (!box) return;
      const next = box.contentRect.width;
      setWidth((old) =>
        Math.abs(old - next) < 0.5 ? old : Math.round(next * 100) / 100,
      );
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => entry && setInView(entry.isIntersecting),
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const targetsFor = React.useCallback(
    (lay: Layout, front: number | null, centreIndex: number) => {
      const n = shapes.length;
      const feet = shapes.map(
        (s, i) => s.w * lay.unit * (i === front ? LIFT_GROW : 1),
      );
      const gapAfter = (a: number) =>
        lay.unit *
        (GAP +
          (front !== null && (a === front || a + 1 === front) ? BREATH : 0));
      const xs = feet.map(() => 0);
      if (lay.carousel) {
        const c = clamp(front ?? centreIndex, 0, Math.max(0, n - 1));
        xs[c] = lay.width / 2;
        for (let i = c + 1; i < n; i++)
          xs[i] =
            (xs[i - 1] ?? 0) +
            ((feet[i - 1] ?? 0) + (feet[i] ?? 0)) / 2 +
            gapAfter(i - 1);
        for (let i = c - 1; i >= 0; i--)
          xs[i] =
            (xs[i + 1] ?? 0) -
            ((feet[i + 1] ?? 0) + (feet[i] ?? 0)) / 2 -
            gapAfter(i);
        return xs;
      }
      let total = 0;
      for (let i = 0; i < n; i++)
        total += (feet[i] ?? 0) + (i < n - 1 ? gapAfter(i) : 0);
      let cursor = (lay.width - total) / 2;
      for (let i = 0; i < n; i++) {
        xs[i] = cursor + (feet[i] ?? 0) / 2;
        cursor += (feet[i] ?? 0) + gapAfter(i);
      }
      return xs;
    },
    [shapes],
  );

  const paint = React.useCallback((i: number) => {
    const s = sim.current;
    const { layout: lay, shapes: list, count: n } = live.current;
    const shape = list[i];
    if (!shape) return;
    const w = shape.w * lay.unit;
    const x = s.x[i] ?? 0;
    const theta = s.sw[i] ?? 0;
    const e = clamp(s.e[i] ?? 0, 0, 1.2);
    const lit = clamp(e, 0, 1);
    const ty = (s.ty[i] ?? 0) * lit;
    const left = `translate3d(${(x - w / 2).toFixed(2)}px,0,0)`;
    const hang = hangs.current[i];
    if (hang) hang.style.transform = left;
    const back = backs.current[i];
    if (back) back.style.transform = `${left} rotate(${theta.toFixed(3)}deg)`;
    const swing = swings.current[i];
    if (swing) swing.style.transform = `rotate(${theta.toFixed(3)}deg)`;
    const tilt = tilts.current[i];
    if (tilt)
      tilt.style.transform = `perspective(${PERSPECTIVE}px) translateZ(${(LIFT_Z * e).toFixed(2)}px) rotateX(${(TILT_X * e).toFixed(3)}deg) rotateY(${ty.toFixed(3)}deg) scale(${((1 + LIFT_SCALE * e) / SUPERSAMPLE).toFixed(4)})`;
    const light = lights.current[i];
    if (light) light.style.opacity = lit.toFixed(3);
    const wash = washes.current[i];
    if (wash) wash.style.opacity = lit.toFixed(3);
    const glare = glares.current[i];
    if (glare)
      glare.style.transform = `translate3d(${(-ty * 3 - theta * 1.6).toFixed(2)}%,0,0)`;
    const shadow = shadows.current[i];
    if (shadow) {
      shadow.style.transform = `translate3d(${(-ty * 1.4).toFixed(2)}px,${(lay.unit * 0.04 + 10 * e).toFixed(2)}px,0) scale(${(1 + 0.035 * e).toFixed(4)},${(1 + 0.07 * e).toFixed(4)})`;
      shadow.style.opacity = (1 - 0.3 * lit).toFixed(3);
    }
    let others = 0;
    for (let k = 0; k < n; k++)
      if (k !== i) others = Math.max(others, s.e[k] ?? 0);
    const dim = dims.current[i];
    if (dim)
      dim.style.opacity = (0.1 * clamp(others, 0, 1) * (1 - lit)).toFixed(4);
  }, []);

  const step = React.useCallback(
    function step(now: number) {
      const s = sim.current;
      const { layout: lay, shapes: list, count: n } = live.current;
      const dt = s.last ? Math.min(0.1, (now - s.last) / 1000) : 1 / 60;
      s.last = now;
      const sub = Math.max(3, Math.ceil(dt / 0.0115));
      const h = dt / sub;
      const margin = MARGIN * lay.unit;
      const restoring = now > s.free;
      for (let k = 0; k < sub; k++) {
        for (let i = 0; i < n; i++) {
          const shape = list[i];
          if (!shape) continue;
          const len = pendulum(lay, shape, i);
          if (i !== s.drag) {
            const before = s.vx[i] ?? 0;
            const stiff = restoring ? 130 : 0;
            const damp = restoring ? 2 * Math.sqrt(130) * 0.86 : 3.2;
            const ax =
              -stiff * ((s.x[i] ?? 0) - (s.tx[i] ?? 0)) - damp * before;
            s.vx[i] = before + ax * h;
            s.x[i] = (s.x[i] ?? 0) + (s.vx[i] ?? 0) * h;
          }
          const ae =
            -150 * ((s.e[i] ?? 0) - (s.te[i] ?? 0)) -
            2 * Math.sqrt(150) * 0.78 * (s.ve[i] ?? 0);
          s.ve[i] = (s.ve[i] ?? 0) + ae * h;
          s.e[i] = (s.e[i] ?? 0) + (s.ve[i] ?? 0) * h;
          const at =
            -110 * ((s.ty[i] ?? 0) - (s.tty[i] ?? 0)) -
            2 * Math.sqrt(110) * 0.72 * (s.vty[i] ?? 0);
          s.vty[i] = (s.vty[i] ?? 0) + at * h;
          s.ty[i] = (s.ty[i] ?? 0) + (s.vty[i] ?? 0) * h;
          const rest = restTilt(i) * (1 - clamp(s.e[i] ?? 0, 0, 1));
          const as =
            -(SWING_G / len) * ((s.sw[i] ?? 0) - rest) -
            SWING_DAMP * (s.vsw[i] ?? 0);
          s.vsw[i] = (s.vsw[i] ?? 0) + as * h;
          s.sw[i] = clamp(
            (s.sw[i] ?? 0) + (s.vsw[i] ?? 0) * h,
            -SWING_MAX,
            SWING_MAX,
          );
        }
        resolveContacts(s, lay, list, margin);
      }
      // Each hook's real motion swings its wire when it speeds up, slows or stops.
      const follow = 1 - Math.exp(-dt / 0.035);
      for (let i = 0; i < n; i++) {
        const shape = list[i];
        const x = s.x[i] ?? 0;
        const was = s.hv[i] ?? 0;
        const hv = was + ((x - (s.hx[i] ?? x)) / dt - was) * follow;
        s.hx[i] = x;
        s.hv[i] = hv;
        if (shape)
          s.vsw[i] =
            (s.vsw[i] ?? 0) +
            clamp(
              (hv - was) *
                (DEG / pendulum(lay, shape, i)) *
                (i === s.drag ? DRAG_COUPLING : SWING_COUPLING),
              -40,
              40,
            );
      }
      if (s.drag >= 0) s.vx[s.drag] = s.hv[s.drag] ?? 0;
      let busy = s.drag >= 0 || now < s.free;
      for (let i = 0; i < n; i++) {
        paint(i);
        const rest = restTilt(i) * (1 - clamp(s.e[i] ?? 0, 0, 1));
        if (
          Math.abs(s.vx[i] ?? 0) > 0.4 ||
          (restoring && Math.abs((s.x[i] ?? 0) - (s.tx[i] ?? 0)) > 0.25) ||
          Math.abs((s.e[i] ?? 0) - (s.te[i] ?? 0)) > 0.002 ||
          Math.abs(s.ve[i] ?? 0) > 0.01 ||
          Math.abs((s.ty[i] ?? 0) - (s.tty[i] ?? 0)) > 0.02 ||
          Math.abs(s.vty[i] ?? 0) > 0.05 ||
          Math.abs((s.sw[i] ?? 0) - rest) > 0.02 ||
          Math.abs(s.vsw[i] ?? 0) > 0.05
        )
          busy = true;
      }
      if (busy) s.raf = requestAnimationFrame(step);
      else {
        s.raf = 0;
        s.last = 0;
        for (let i = 0; i < n; i++) {
          if (restoring) s.x[i] = s.tx[i] ?? 0;
          s.hx[i] = s.x[i] ?? 0;
          s.hv[i] = 0;
          s.vx[i] = 0;
          s.e[i] = s.te[i] ?? 0;
          s.ve[i] = 0;
          s.ty[i] = s.tty[i] ?? 0;
          s.vty[i] = 0;
          s.sw[i] = restTilt(i) * (1 - clamp(s.e[i] ?? 0, 0, 1));
          s.vsw[i] = 0;
          paint(i);
        }
      }
    },
    [paint],
  );

  const kick = React.useCallback(() => {
    const s = sim.current;
    if (live.current.reduced) {
      for (let i = 0; i < live.current.count; i++) {
        s.x[i] = s.tx[i] ?? 0;
        s.vx[i] = 0;
        s.hx[i] = s.x[i] ?? 0;
        s.hv[i] = 0;
        s.e[i] = s.te[i] ?? 0;
        s.ve[i] = 0;
        s.ty[i] = s.tty[i] ?? 0;
        s.vty[i] = 0;
        s.sw[i] = restTilt(i) * (1 - clamp(s.e[i] ?? 0, 0, 1));
        s.vsw[i] = 0;
        paint(i);
      }
      return;
    }
    if (!s.raf) {
      s.last = 0;
      s.raf = requestAnimationFrame(step);
    }
  }, [paint, step]);

  const impulse = React.useCallback(
    (i: number, amount: number) => {
      const s = sim.current;
      if (live.current.reduced || i < 0 || i >= live.current.count) return;
      s.vsw[i] = (s.vsw[i] ?? 0) + amount;
      kick();
    },
    [kick],
  );

  React.useLayoutEffect(() => {
    if (!layout.width) return;
    const s = sim.current;
    const xs = targetsFor(layout, current, live.current.carouselIndex);
    const fresh = s.x.length !== count;
    for (let i = 0; i < count; i++) {
      s.tx[i] = (xs[i] ?? 0) + (layout.carousel ? pointer.current.swipe : 0);
      s.te[i] = i === current ? 1 : 0;
      if (i !== current) s.tty[i] = 0;
      if (fresh || reduced) {
        s.x[i] = s.tx[i] ?? 0;
        s.vx[i] = 0;
        s.hx[i] = s.x[i] ?? 0;
        s.hv[i] = 0;
        s.e[i] = s.te[i] ?? 0;
        s.ve[i] = 0;
        s.ty[i] = s.tty[i] ?? 0;
        s.vty[i] = 0;
        s.sw[i] = restTilt(i) * (1 - (s.e[i] ?? 0));
        s.vsw[i] = 0;
      }
    }
    if (fresh) {
      for (const list of [
        s.x,
        s.vx,
        s.tx,
        s.sw,
        s.vsw,
        s.e,
        s.ve,
        s.te,
        s.ty,
        s.vty,
        s.tty,
        s.hx,
        s.hv,
      ])
        list.length = count;
    }
    for (let i = 0; i < count; i++) paint(i);
    kick();
  }, [layout, current, count, reduced, targetsFor, paint, kick]);

  const previous = React.useRef<number | null>(null);
  React.useEffect(() => {
    const old = previous.current;
    previous.current = current;
    requested.current = undefined;
    if (old === current) return;
    if (current !== null) {
      live.current.carouselIndex = current;
      impulse(current - 1, NEIGHBOUR_KICK);
      impulse(current + 1, -NEIGHBOUR_KICK);
    }
    if (old !== null) {
      impulse(old - 1, -NEIGHBOUR_KICK * 0.5);
      impulse(old + 1, NEIGHBOUR_KICK * 0.5);
    }
  }, [current, impulse]);

  // First scene: a light brush along the rail once it comes into view.
  const brushed = React.useRef({ done: false, timers: [] as number[] });
  React.useEffect(() => {
    const b = brushed.current;
    if (!layout.width || !inView || b.done || reduced) return;
    b.done = true;
    for (let i = 0; i < count; i++)
      b.timers.push(
        window.setTimeout(() => impulse(i, 18 - i * 1.2), 140 + i * 60),
      );
  }, [layout.width, inView, reduced, count, impulse]);
  React.useEffect(
    () => () => {
      const b = brushed.current;
      b.timers.forEach((t) => window.clearTimeout(t));
      b.timers = [];
      b.done = false;
    },
    [],
  );

  React.useEffect(() => {
    const s = sim.current;
    return () => {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, []);

  React.useLayoutEffect(() => {
    if (openIndex !== null || lifted !== null || returnFocus.current === null)
      return;
    const index = returnFocus.current;
    returnFocus.current = null;
    slots.current[index]?.focus({ preventScroll: true });
  }, [openIndex, lifted]);

  const choose = React.useCallback((index: number | null) => {
    if (index === live.current.active || index === requested.current) return;
    requested.current = index;
    setActiveState(index);
    if (index !== null) setCentre(index);
  }, []);

  const stop = React.useCallback(() => setPlaying(false), []);

  // Autoplay keeps a fixed beat so a busy main thread can't stretch the cycle.
  const beat = React.useRef(0);
  React.useEffect(() => {
    if (!running || openIndex !== null || count === 0 || !layout.width) {
      beat.current = 0;
      return;
    }
    const start = performance.now();
    if (!beat.current || beat.current < start - interval)
      beat.current = start + (current === null ? 900 : interval);
    let timer = window.setTimeout(
      function advance() {
        const now = live.current.active;
        beat.current += interval;
        choose(
          now === null
            ? live.current.layout.carousel
              ? live.current.carouselIndex
              : 0
            : (now + 1) % live.current.count,
        );
        timer = window.setTimeout(
          advance,
          Math.max(0, beat.current - performance.now()),
        );
      },
      Math.max(0, beat.current - start),
    );
    return () => window.clearTimeout(timer);
  }, [running, openIndex, count, interval, layout.width, choose, current]);

  const open = React.useCallback(
    (index: number) => {
      stop();
      choose(index);
      setOpenIndex(index);
    },
    [choose, stop],
  );

  const sourceRect = React.useCallback(
    () =>
      openIndex === null
        ? null
        : (tilts.current[openIndex]?.getBoundingClientRect() ?? null),
    [openIndex],
  );
  const onLift = React.useCallback(
    (lift: boolean) => setLifted(lift ? openIndex : null),
    [openIndex],
  );
  const onDetailClose = React.useCallback(() => {
    const index = openIndex;
    if (index === null) return;
    returnFocus.current = index;
    setOpenIndex(null);
    impulse(index, index % 2 ? 22 : -22);
  }, [openIndex, impulse]);

  function nearest(clientX: number, clientY: number) {
    const stage = stageRef.current;
    if (!stage) return null;
    const box = stage.getBoundingClientRect();
    const x = clientX - box.left;
    const y = clientY - box.top;
    const { layout: lay, shapes: list, count: n } = live.current;
    const s = sim.current;
    let best: number | null = null;
    let distance = Infinity;
    for (let i = 0; i < n; i++) {
      const shape = list[i];
      if (!shape) continue;
      const [l, r] = reach(s, lay, shape, i);
      const cx = s.x[i] ?? 0;
      const bottom = (lay.tops[i] ?? 0) + shape.h * lay.unit + 30;
      if (x < cx + l - 4 || x > cx + r + 4 || y < lay.railTop - 4 || y > bottom)
        continue;
      const d = Math.abs(x - cx);
      if (d < distance) {
        best = i;
        distance = d;
      }
    }
    return best;
  }

  function aim(index: number, clientX: number) {
    const stage = stageRef.current;
    const shape = live.current.shapes[index];
    if (!stage || !shape) return;
    const s = sim.current;
    const local = clientX - stage.getBoundingClientRect().left;
    const half = (shape.w * live.current.layout.unit) / 2;
    for (let i = 0; i < live.current.count; i++)
      s.tty[i] =
        i === index
          ? clamp((local - (s.x[index] ?? 0)) / half, -1, 1) * TILT_Y
          : 0;
    kick();
  }

  const onPointerMove = (event: React.PointerEvent) => {
    const p = pointer.current;
    const s = sim.current;
    const stage = stageRef.current;
    const lay = live.current.layout;
    if (p.id === event.pointerId && stage) {
      const dx = event.clientX - p.x;
      const now = stamp(event);
      if (
        !p.moved &&
        Math.abs(dx) > 6 &&
        Math.abs(dx) > Math.abs(event.clientY - p.y)
      ) {
        p.moved = true;
        stop();
        if (stage.isConnected) stage.setPointerCapture(event.pointerId);
        if (!lay.carousel && p.index >= 0) {
          s.drag = p.index;
          s.grab =
            event.clientX -
            stage.getBoundingClientRect().left -
            (s.x[p.index] ?? 0);
        }
      }
      if (p.moved) {
        const v = (event.clientX - p.lastX) / Math.max(1, now - p.lastT);
        p.v = p.v * 0.6 + v * 0.4;
        p.lastX = event.clientX;
        p.lastT = now;
        if (s.drag >= 0) {
          s.x[s.drag] =
            event.clientX - stage.getBoundingClientRect().left - s.grab;
          s.free = now + 900;
          kick();
        } else if (lay.carousel) {
          p.swipe = dx;
          const xs = targetsFor(
            lay,
            live.current.active,
            live.current.carouselIndex,
          );
          for (let i = 0; i < live.current.count; i++)
            s.tx[i] = (xs[i] ?? 0) + dx;
          kick();
        }
      }
      return;
    }
    if (
      event.pointerType !== "mouse" ||
      lay.carousel ||
      live.current.openIndex !== null
    )
      return;
    const hit = nearest(event.clientX, event.clientY);
    const now = live.current.active;
    if (now !== null && hit !== now && stage) {
      const shape = live.current.shapes[now];
      const box = stage.getBoundingClientRect();
      const local = event.clientX - box.left;
      const keep = shape
        ? Math.abs(local - (s.x[now] ?? 0)) <
          (shape.w * lay.unit * LIFT_GROW) / 2 + 10
        : false;
      if (keep && event.clientY - box.top < lay.stageH) {
        aim(now, event.clientX);
        return;
      }
    }
    if (hit !== null) {
      stop();
      choose(hit);
      aim(hit, event.clientX);
    }
  };

  const onPointerDown = (event: React.PointerEvent) => {
    if (event.button !== 0) return;
    const hit = nearest(event.clientX, event.clientY);
    const now = stamp(event);
    pendingOpen.current = -1;
    pointer.current = {
      id: event.pointerId,
      index: hit ?? -1,
      x: event.clientX,
      y: event.clientY,
      moved: false,
      kind: event.pointerType,
      swipe: 0,
      lastX: event.clientX,
      lastT: now,
      v: 0,
    };
  };

  const finishPointer = (event: React.PointerEvent, cancelled: boolean) => {
    const p = pointer.current;
    if (p.id !== event.pointerId) return;
    const s = sim.current;
    const stage = stageRef.current;
    if (stage?.hasPointerCapture(event.pointerId))
      stage.releasePointerCapture(event.pointerId);
    pointer.current = { ...p, id: -1 };
    if (s.drag >= 0) {
      // Let go mid-motion and the print slides on; stop first and it stays put.
      const idle = stamp(event) - p.lastT;
      s.vx[s.drag] = idle < 140 ? p.v * 1000 * (1 - idle / 140) : 0;
      s.drag = -1;
      s.free = performance.now() + 700;
      kick();
      return;
    }
    const lay = live.current.layout;
    if (p.moved && lay.carousel) {
      const dx = event.clientX - p.x;
      const from = live.current.active ?? live.current.carouselIndex;
      const dir =
        Math.abs(dx) > 40 || Math.abs(p.v) > 0.45 ? (dx < 0 ? 1 : -1) : 0;
      pointer.current.swipe = 0;
      const next = clamp(from + dir, 0, live.current.count - 1);
      live.current.carouselIndex = next;
      setCentre(next);
      if (next === live.current.active) {
        const xs = targetsFor(lay, next, next);
        for (let i = 0; i < live.current.count; i++) s.tx[i] = xs[i] ?? 0;
        kick();
      }
      choose(next);
      return;
    }
    if (cancelled || p.moved || p.index < 0) return;
    stop();
    if ((p.kind !== "mouse" || lay.carousel) && live.current.active !== p.index)
      choose(p.index);
    else pendingOpen.current = p.index;
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    stop();
    const from = current ?? focusIndex;
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? count - 1
          : clamp(from + (event.key === "ArrowRight" ? 1 : -1), 0, count - 1);
    setFocusIndex(next);
    choose(next);
    slots.current[next]?.focus({ preventScroll: true });
  };

  const currentItem = current === null ? null : items[current];
  const carouselIndex = layout.carousel ? (current ?? centre) : null;
  const U = layout.unit;
  const blur = Math.max(3, U * 0.05);

  return (
    <section
      {...rest}
      ref={sectionRef}
      data-slot="picture-rail-gallery"
      data-mode={layout.carousel ? "carousel" : "rail"}
      data-active={current ?? ""}
      aria-roledescription="picture rail gallery"
      className={cn("relative isolate w-full overflow-hidden", className)}
    >
      <div
        ref={stageRef}
        data-stage
        role="group"
        aria-label={railLabel}
        className="relative w-full touch-pan-y select-none"
        style={{
          height: layout.stageH,
          overflowX: "clip",
          visibility: width ? undefined : "hidden",
        }}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={(event) => finishPointer(event, false)}
        onPointerCancel={(event) => finishPointer(event, true)}
        onPointerLeave={(event) => {
          if (
            event.pointerType !== "mouse" ||
            pointer.current.id >= 0 ||
            layout.carousel
          )
            return;
          for (let i = 0; i < count; i++) sim.current.tty[i] = 0;
          if (!document.activeElement?.matches("[data-frame]:focus-visible"))
            choose(null);
          kick();
        }}
        onKeyDown={onKeyDown}
      >
        {/* The rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 z-[1]"
          style={{ top: layout.railTop, height: layout.railT }}
        >
          <div className="absolute inset-x-0 top-full h-3 bg-slate-950 opacity-[0.08] blur-[5px]" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, var(--color-white) 0%, var(--color-slate-50) 16%, var(--color-slate-200) 30%, var(--color-slate-50) 46%, var(--color-slate-100) 62%, var(--color-slate-300) 86%, var(--color-slate-400) 100%)",
              boxShadow:
                "0 1px 0 color-mix(in oklab, var(--color-slate-900) 14%, transparent), 0 -1px 0 color-mix(in oklab, var(--color-slate-900) 8%, transparent)",
            }}
          />
          <div className="absolute inset-x-0 top-[30%] h-px bg-slate-950 opacity-10" />
          <div className="absolute inset-x-0 top-0 h-px bg-white opacity-80" />
        </div>

        {/* Light washes and wall shadows, behind every print */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
        >
          {items.map((item, i) => {
            const shape = shapes[i];
            if (!shape) return null;
            const w = shape.w * U;
            const h = shape.h * U;
            const top = layout.tops[i] ?? 0;
            return (
              <div
                key={item.id}
                ref={(node) => {
                  backs.current[i] = node;
                }}
                className="absolute top-0 left-0"
                style={{
                  width: w,
                  height: 0,
                  transformOrigin: `${w / 2}px ${layout.pivotY + 1}px`,
                  visibility: lifted === i ? "hidden" : undefined,
                }}
              >
                <span
                  ref={(node) => {
                    washes.current[i] = node;
                  }}
                  className="absolute opacity-0"
                  style={{
                    left: -w * 0.5,
                    width: w * 2,
                    top: top - h * 0.5,
                    height: h * 1.75,
                    background:
                      "radial-gradient(closest-side, color-mix(in oklab, var(--color-brand-sky) 30%, transparent), transparent)",
                  }}
                />
                <span
                  className="absolute opacity-[0.22]"
                  style={{
                    left: 0,
                    top,
                    width: w,
                    height: h,
                    filter: `blur(${blur.toFixed(1)}px)`,
                  }}
                >
                  <span
                    ref={(node) => {
                      shadows.current[i] = node;
                    }}
                    className="absolute inset-0 rounded-[2px] bg-slate-950"
                  />
                </span>
              </div>
            );
          })}
        </div>

        {items.map((item, i) => {
          const shape = shapes[i];
          if (!shape) return null;
          const w = shape.w * U;
          const h = shape.h * U;
          const top = layout.tops[i] ?? 0;
          const lit = current === i;
          const ringY = top + h * 0.05;
          return (
            <div
              key={item.id}
              ref={(node) => {
                hangs.current[i] = node;
              }}
              className="pointer-events-none absolute top-0 left-0"
              style={{ width: w, height: 0, zIndex: lit ? 30 : 10 + i }}
            >
              <Hook
                x={w / 2}
                railTop={layout.railTop}
                railT={layout.railT}
                pivotY={layout.pivotY}
              />
              {item.tag && (
                <span
                  className={cn(
                    "absolute right-0 inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2 py-[3px] text-[10px] leading-none font-semibold whitespace-nowrap shadow-soft",
                    lit ? "text-ink" : "text-ink-muted",
                  )}
                  style={{ top: top + h + 10 }}
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-brand-green"
                  />
                  {item.tag}
                </span>
              )}
              <span
                ref={(node) => {
                  swings.current[i] = node;
                }}
                className="absolute top-0 left-0"
                style={{
                  width: w,
                  height: 0,
                  transformOrigin: `${w / 2}px ${layout.pivotY + 1}px`,
                  visibility: lifted === i ? "hidden" : undefined,
                }}
              >
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 overflow-visible text-slate-500"
                  width={Math.max(1, w)}
                  height={Math.max(1, ringY)}
                >
                  {[w * 0.2, w * 0.8].map((rx) => (
                    <g key={rx}>
                      <line
                        x1={w / 2 + 0.7}
                        y1={layout.pivotY + 1.8}
                        x2={rx + 0.7}
                        y2={ringY + 0.8}
                        stroke={SHADE}
                        strokeOpacity="0.12"
                        strokeWidth="1.4"
                      />
                      <line
                        x1={w / 2}
                        y1={layout.pivotY + 1}
                        x2={rx}
                        y2={ringY}
                        stroke="currentColor"
                        strokeOpacity="0.8"
                        strokeWidth="1"
                      />
                    </g>
                  ))}
                </svg>
                <button
                  ref={(node) => {
                    slots.current[i] = node;
                  }}
                  type="button"
                  data-frame={i}
                  data-lit={lit || undefined}
                  tabIndex={i === (current ?? focusIndex) ? 0 : -1}
                  aria-label={item.title}
                  aria-describedby={`${uid}-caption`}
                  aria-pressed={lit}
                  className="pointer-events-auto absolute cursor-pointer rounded-[2px] outline-none focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-brand-indigo"
                  style={{ left: 0, top, width: w, height: h }}
                  onFocus={() => {
                    setFocusIndex(i);
                    if (pointer.current.id < 0) {
                      stop();
                      choose(i);
                    }
                  }}
                  onClick={(event) => {
                    const pending = pendingOpen.current;
                    pendingOpen.current = -1;
                    if (event.detail === 0 || pending === i) open(i);
                  }}
                >
                  <span
                    ref={(node) => {
                      tilts.current[i] = node;
                    }}
                    className="absolute block"
                    style={{
                      left: (-(SUPERSAMPLE - 1) * w) / 2,
                      top: (-(SUPERSAMPLE - 1) * h) / 2,
                      width: w * SUPERSAMPLE,
                      height: h * SUPERSAMPLE,
                      transform: `scale(${1 / SUPERSAMPLE})`,
                    }}
                  >
                    <span
                      className="absolute inset-0 block"
                      style={{ zoom: SUPERSAMPLE }}
                    >
                      <FrameArt
                        item={item}
                        shape={shape}
                        unit={U}
                        sizes="(min-width: 768px) 360px, 280px"
                        lightRef={(node) => {
                          lights.current[i] = node;
                        }}
                        glareRef={(node) => {
                          glares.current[i] = node;
                        }}
                        dimRef={(node) => {
                          dims.current[i] = node;
                        }}
                      />
                    </span>
                  </span>
                </button>
              </span>
            </div>
          );
        })}
      </div>

      {layout.carousel && count > 1 && (
        <div
          className="relative z-10 mt-1 flex justify-center"
          role="group"
          aria-label={`${railLabel}: ${ui.projects.choosePrint}`}
        >
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`${ui.projects.show} ${item.title}`}
              aria-current={carouselIndex === i ? "true" : undefined}
              onClick={() => {
                stop();
                live.current.carouselIndex = i;
                choose(i);
              }}
              className="group grid size-6 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  "h-1.5 rounded-full transition-[width,background-color] duration-300",
                  carouselIndex === i
                    ? "w-5 bg-brand-indigo"
                    : "w-1.5 bg-slate-400 group-hover:bg-slate-500",
                )}
              />
            </button>
          ))}
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center gap-4 px-6 pt-3 text-center">
        <div className="flex items-start gap-3">
          <div
            id={`${uid}-caption`}
            aria-live={running ? "off" : "polite"}
            className="min-h-[2.75rem]"
          >
            <p className="font-heading text-base font-semibold text-ink">
              {currentItem ? currentItem.title : caption}
            </p>
            {currentItem && (
              <p className="mt-0.5 text-sm text-ink-muted">
                {currentItem.subtitle}
                {currentItem.subtitle ? " · " : ""}
                <span className="font-medium text-brand-indigo">
                  {labels.open}
                </span>
              </p>
            )}
          </div>
          {!reduced && count > 1 && (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? ui.pauseAutoplay : ui.playAutoplay}
              className="glass-pill grid size-10 shrink-0 place-items-center text-ink"
            >
              {playing ? (
                <Pause className="size-4" aria-hidden="true" />
              ) : (
                <Play className="size-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
        {action}
      </div>

      {openIndex !== null && items[openIndex] && shapes[openIndex] && (
        <Detail
          uid={uid}
          item={items[openIndex]}
          shape={shapes[openIndex]}
          index={openIndex}
          total={count}
          labels={labels}
          reduced={reduced}
          source={sourceRect}
          onLift={onLift}
          onClose={onDetailClose}
        />
      )}
    </section>
  );
}

function Hook({
  x,
  railTop,
  railT,
  pivotY,
}: {
  x: number;
  railTop: number;
  railT: number;
  pivotY: number;
}) {
  const plate = clamp(railT * 0.36, 3, 6);
  const height = pivotY - railTop + 6;
  return (
    <span
      aria-hidden="true"
      className="absolute"
      style={{ left: x - plate, top: railTop - 3, width: plate * 2, height }}
    >
      <span
        className="absolute inset-x-0 top-0 rounded-full"
        style={{
          height: 4,
          background: METAL,
          boxShadow: `0 1px 1px color-mix(in oklab, ${SHADE} 30%, transparent)`,
        }}
      />
      <span
        className="absolute top-[3px] rounded-b-[1px]"
        style={{
          left: plate * 0.5,
          width: plate,
          bottom: 5,
          background: METAL_SIDE,
          boxShadow: `1px 1px 1.5px color-mix(in oklab, ${SHADE} 28%, transparent)`,
        }}
      />
      <svg
        aria-hidden="true"
        className="absolute bottom-0 left-0 overflow-visible text-slate-600"
        width={plate * 2}
        height={7}
      >
        <path
          d={`M${plate * 0.62},0 Q${plate * 0.62},6.2 ${plate},6.2 Q${plate * 1.38},6.2 ${plate * 1.38},2.4`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function Fixture({
  width,
  hood,
  arm,
}: {
  width: number;
  hood: number;
  arm: number;
}) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -translate-x-1/2"
      style={{ bottom: "100%", width, height: arm + hood }}
    >
      {[0.26, 0.74].map((p) => (
        <span
          key={p}
          className="absolute bottom-0"
          style={{
            left: `calc(${p * 100}% - 0.75px)`,
            width: 1.5,
            height: arm + hood * 0.5,
            background: METAL_SIDE,
          }}
        />
      ))}
      <span
        className="absolute inset-x-0 top-0 rounded-full"
        style={{
          height: hood,
          background: METAL,
          boxShadow: `0 1px 2px color-mix(in oklab, ${SHADE} 35%, transparent)`,
        }}
      />
    </span>
  );
}

function FrameArt({
  item,
  shape,
  unit,
  sizes,
  lit,
  lightRef,
  glareRef,
  dimRef,
}: {
  item: PictureRailItem;
  shape: Shape;
  unit: number;
  sizes: string;
  lit?: number;
  lightRef?: (node: HTMLSpanElement | null) => void;
  glareRef?: (node: HTMLSpanElement | null) => void;
  dimRef?: (node: HTMLSpanElement | null) => void;
}) {
  const m = Math.max(1.5, shape.mold * unit);
  const fixture = clamp(shape.w * unit * 0.46, 30, 190);
  const hood = clamp(unit * 0.04, 3, 10);
  const arm = clamp(unit * 0.06, 5, 18);
  const above = arm + hood;
  return (
    <>
      <Fixture width={fixture} hood={hood} arm={arm} />
      <span
        className="absolute inset-0 block rounded-[2px] bg-white"
        style={{
          boxShadow: `0 0 0 0.6px color-mix(in oklab, ${SHADE} 25%, transparent)`,
        }}
      >
        <span
          className="absolute block overflow-hidden bg-slate-200"
          style={{ inset: m }}
        >
          <Image
            src={item.image}
            alt=""
            fill
            sizes={sizes}
            loading="eager"
            draggable={false}
            className="pointer-events-none object-cover select-none"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 block"
            style={{
              boxShadow: `inset 0 0 0 0.5px color-mix(in oklab, ${SHADE} 30%, transparent)`,
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 block overflow-hidden"
          >
            <span
              className="absolute inset-0 block"
              style={{
                background: `linear-gradient(to bottom, color-mix(in oklab, ${LIGHT} 9%, transparent), transparent 30%)`,
              }}
            />
            <span
              ref={glareRef}
              className="absolute inset-y-0 -left-1/2 block w-[200%]"
              style={{
                background: `linear-gradient(112deg, transparent 37%, color-mix(in oklab, ${LIGHT} 10%, transparent) 43.5%, color-mix(in oklab, ${LIGHT} 4%, transparent) 50%, transparent 56%)`,
              }}
            />
          </span>
        </span>
        <span
          ref={lightRef}
          aria-hidden="true"
          className="pointer-events-none absolute block opacity-0 mix-blend-screen"
          style={{
            left: 0,
            right: 0,
            top: -above,
            bottom: 0,
            ...(lit === undefined ? null : { opacity: lit }),
          }}
        >
          <span
            className="absolute left-1/2 block -translate-x-1/2 rounded-full"
            style={{
              top: hood * 0.6,
              width: fixture * 0.86,
              height: Math.max(2, hood * 0.45),
              background: GLOW,
              boxShadow: `0 0 ${(hood * 1.8).toFixed(1)}px ${(hood * 0.6).toFixed(1)}px color-mix(in oklab, var(--color-brand-sky) 55%, transparent)`,
            }}
          />
          <span
            className="absolute block"
            style={{
              left: m,
              right: m,
              top: above + m * 0.2,
              bottom: m,
              background: `radial-gradient(95% 78% at 50% 0%, color-mix(in oklab, ${GLOW} 45%, transparent) 0%, color-mix(in oklab, ${GLOW} 14%, transparent) 46%, transparent 80%)`,
            }}
          />
        </span>
        <span
          ref={dimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block bg-slate-950 opacity-0"
        />
      </span>
    </>
  );
}

/** The back of the print in the detail view: a Print Era job card. */
function JobCard({ item, unit }: { item: PictureRailItem; unit: number }) {
  const ui = useUi();
  const font = clamp(unit * 0.036, 10, 14);
  return (
    <div
      className="absolute inset-0 flex flex-col overflow-hidden rounded-[3px] bg-white text-left text-ink shadow-glass ring-1 ring-slate-900/10"
      style={{ fontSize: font }}
    >
      <div className="h-[6%] min-h-2 bg-gradient-brand" />
      <div className="flex flex-1 flex-col justify-between gap-3 p-[8%]">
        <div>
          <Image
            src="/images/brand/print-era-mark.png"
            alt=""
            width={309}
            height={512}
            className="h-[2.6em] w-auto"
          />
          <p className="mt-[1.2em] text-[0.72em] font-semibold tracking-[0.2em] text-ink-muted uppercase">
            {ui.projects.rail.back}
          </p>
          <p
            className="font-heading font-semibold"
            style={{ fontSize: "1.45em", marginTop: "0.2em", lineHeight: 1.15 }}
          >
            {item.title}
          </p>
          {item.subtitle && (
            <p className="mt-[0.2em] text-ink-muted">{item.subtitle}</p>
          )}
        </div>
        {item.details && item.details.length > 0 && (
          <ul className="space-y-[0.35em] border-t border-line pt-[0.7em]">
            {item.details.map((line) => (
              <li key={line} className="flex items-center gap-[0.5em]">
                <span
                  aria-hidden="true"
                  className="size-[0.45em] shrink-0 rounded-full bg-brand-indigo"
                />
                {line}
              </li>
            ))}
          </ul>
        )}
        <p className="text-[0.78em] text-ink-muted">{ui.projects.printedBy}</p>
      </div>
    </div>
  );
}

function fitUnit(shape: Shape) {
  if (typeof window === "undefined") return 280;
  const wide = window.innerWidth >= 768;
  const maxW = wide
    ? Math.min(460, window.innerWidth * 0.4)
    : window.innerWidth * 0.62;
  const maxH = wide
    ? Math.min(520, window.innerHeight * 0.7)
    : window.innerHeight * 0.42;
  return Math.max(80, Math.min(maxW / shape.w, maxH / shape.h));
}

function Detail({
  uid,
  item,
  shape,
  index,
  total,
  labels,
  reduced,
  source,
  onLift,
  onClose,
}: {
  uid: string;
  item: PictureRailItem;
  shape: Shape;
  index: number;
  total: number;
  labels: PictureRailGalleryLabels;
  reduced: boolean;
  source: () => DOMRect | null;
  onLift: (lifted: boolean) => void;
  onClose: () => void;
}) {
  const ui = useUi();
  const dialogRef = React.useRef<HTMLDivElement | null>(null);
  const figureRef = React.useRef<HTMLDivElement | null>(null);
  const spinRef = React.useRef<HTMLDivElement | null>(null);
  const closeRef = React.useRef<HTMLButtonElement | null>(null);
  const [side, setSide] = React.useState<"front" | "back">("front");
  const [shown, setShown] = React.useState(false);
  const [unit, setUnit] = React.useState(() => fitUnit(shape));
  const angle = React.useRef({
    value: 0,
    target: 0,
    velocity: 0,
    raf: 0,
    last: 0,
    dragging: false,
    startX: 0,
    startAngle: 0,
  });
  const closing = React.useRef(false);
  const titleId = `${uid}-detail-title`;

  React.useEffect(() => {
    const onResize = () => setUnit(fitUnit(shape));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [shape]);

  const spin = React.useCallback(() => {
    const a = angle.current;
    const node = spinRef.current;
    const loop = (now: number) => {
      const dt = a.last ? Math.min(0.1, (now - a.last) / 1000) : 1 / 60;
      a.last = now;
      const sub = Math.ceil(dt / 0.012);
      for (let k = 0; k < sub; k++) {
        const accel =
          -90 * (a.value - a.target) - 2 * Math.sqrt(90) * 0.82 * a.velocity;
        a.velocity += (accel * dt) / sub;
        a.value += (a.velocity * dt) / sub;
      }
      if (node) node.style.transform = `rotateY(${a.value.toFixed(2)}deg)`;
      if (Math.abs(a.value - a.target) < 0.05 && Math.abs(a.velocity) < 0.05) {
        a.value = a.target;
        if (node) node.style.transform = `rotateY(${a.value}deg)`;
        a.raf = 0;
        a.last = 0;
        return;
      }
      a.raf = requestAnimationFrame(loop);
    };
    if (reduced) {
      a.value = a.target;
      if (node) node.style.transform = `rotateY(${a.value}deg)`;
      return;
    }
    if (!a.raf) a.raf = requestAnimationFrame(loop);
  }, [reduced]);

  const turnTo = React.useCallback(
    (next: "front" | "back") => {
      const a = angle.current;
      const base = Math.round(a.value / 360) * 360;
      a.target = base + (next === "back" ? 180 : 0);
      if (Math.abs(a.target - a.value) > 180)
        a.target -= 360 * Math.sign(a.target - a.value);
      setSide(next);
      spin();
    },
    [spin],
  );

  React.useLayoutEffect(() => {
    const figure = figureRef.current;
    const from = source();
    closeRef.current?.focus({ preventScroll: true });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let animation: Animation | null = null;
    onLift(true);
    if (figure && from && !reduced && from.width > 0) {
      const to = figure.getBoundingClientRect();
      const scale = from.width / to.width;
      const dx = from.left + from.width / 2 - (to.left + to.width / 2);
      const dy = from.top + from.height / 2 - (to.top + to.height / 2);
      const lift = Math.min(90, Math.abs(dy) * 0.25 + 30);
      animation = figure.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
          {
            transform: `translate(${dx * 0.4}px, ${dy * 0.4 - lift}px) scale(${((scale + 1) / 2) * 1.03}) rotate(${dx > 0 ? -2.5 : 2.5}deg)`,
            offset: 0.5,
          },
          { transform: "none" },
        ],
        { duration: 680, easing: "cubic-bezier(.22,.85,.3,1)" },
      );
    }
    const raf = requestAnimationFrame(() => setShown(true));
    const spinState = angle.current;
    return () => {
      cancelAnimationFrame(raf);
      animation?.cancel();
      document.body.style.overflow = overflow;
      cancelAnimationFrame(spinState.raf);
      spinState.raf = 0;
      onLift(false);
    };
  }, [source, reduced, onLift]);

  const dismiss = React.useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setShown(false);
    const figure = figureRef.current;
    const to = source();
    if (!figure || !to || reduced || to.width === 0) {
      onClose();
      return;
    }
    const from = figure.getBoundingClientRect();
    const scale = to.width / from.width;
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const animation = figure.animate(
      [
        { transform: "none" },
        {
          transform: `translate(${dx * 0.6}px, ${dy * 0.6 - 30}px) scale(${(scale + 1) / 2})`,
          offset: 0.55,
        },
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
      ],
      { duration: 560, easing: "cubic-bezier(.45,0,.55,1)", fill: "forwards" },
    );
    animation.onfinish = () => onClose();
  }, [source, reduced, onClose]);

  const focusables = () => [
    ...(dialogRef.current?.querySelectorAll<HTMLElement>(
      "button:not(:disabled), a[href]",
    ) ?? []),
  ];

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.contains(event.target as Node)) return;
      if (event.key === "Escape") {
        event.preventDefault();
        dismiss();
      } else if (event.key === "Tab") {
        const first = dialog.querySelector("button");
        if (first) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [dismiss]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dismiss();
      return;
    }
    if (
      (event.key === "ArrowLeft" || event.key === "ArrowRight") &&
      !(event.target instanceof HTMLAnchorElement)
    ) {
      event.preventDefault();
      turnTo(side === "front" ? "back" : "front");
      return;
    }
    if (event.key !== "Tab") return;
    const controls = focusables();
    const first = controls[0];
    const last = controls.at(-1);
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const w = shape.w * unit;
  const h = shape.h * unit;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-6 text-ink md:items-center"
      onKeyDown={onKeyDown}
    >
      <div
        aria-hidden="true"
        className={cn(
          "fixed inset-0 bg-surface-muted/90 backdrop-blur-xl transition-opacity duration-300",
          shown ? "opacity-100" : "opacity-0",
        )}
        onClick={dismiss}
      />
      <button
        ref={closeRef}
        type="button"
        onClick={dismiss}
        className={cn(
          "glass-pill fixed top-5 right-5 z-10 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold transition-opacity duration-300",
          shown ? "opacity-100" : "opacity-0",
        )}
      >
        {labels.close}
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>
      <div className="relative grid w-full max-w-5xl items-center justify-items-center gap-8 pt-14 pb-6 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:gap-12 md:pt-6">
        <div
          ref={figureRef}
          className="relative"
          style={{ width: w, height: h }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-[10%] -bottom-[7%] h-[16%] rounded-[50%] bg-slate-950 opacity-[0.18] blur-xl"
          />
          <div
            className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
            style={{ perspective: "1600px" }}
            onPointerDown={(event) => {
              const a = angle.current;
              a.dragging = true;
              a.startX = event.clientX;
              a.startAngle = a.value;
              cancelAnimationFrame(a.raf);
              a.raf = 0;
              a.last = 0;
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              const a = angle.current;
              if (!a.dragging) return;
              a.value = clamp(
                a.startAngle + (event.clientX - a.startX) * 0.45,
                a.startAngle - 220,
                a.startAngle + 220,
              );
              if (spinRef.current)
                spinRef.current.style.transform = `rotateY(${a.value.toFixed(2)}deg)`;
            }}
            onPointerUp={() => {
              const a = angle.current;
              if (!a.dragging) return;
              a.dragging = false;
              const facing = ((a.value % 360) + 360) % 360;
              turnTo(facing > 90 && facing < 270 ? "back" : "front");
            }}
            onPointerCancel={() => {
              angle.current.dragging = false;
              turnTo(side);
            }}
          >
            <div
              ref={spinRef}
              className="absolute inset-0 [transform-style:preserve-3d]"
            >
              <div className="absolute inset-0 [backface-visibility:hidden]">
                <FrameArt
                  item={item}
                  shape={shape}
                  unit={unit}
                  sizes="(min-width: 768px) 460px, 70vw"
                  lit={0.6}
                />
              </div>
              <div
                className="absolute inset-0 [backface-visibility:hidden]"
                style={{ transform: "rotateY(180deg)" }}
              >
                <JobCard item={item} unit={unit} />
              </div>
            </div>
          </div>
        </div>
        <div
          className={cn(
            "flex w-full flex-col gap-3 text-center transition-[opacity,transform] delay-150 duration-500 md:text-left",
            shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
          )}
        >
          <p className="stat text-xs tracking-[0.2em] text-ink-muted">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </p>
          <h3 id={titleId} className="text-2xl font-semibold sm:text-3xl">
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="text-sm font-medium text-ink-muted">
              {item.subtitle}
            </p>
          )}
          {item.description && (
            <p className="text-sm leading-relaxed text-ink-body">
              {item.description}
            </p>
          )}
          {item.details && item.details.length > 0 && (
            <ul className="flex flex-wrap justify-center gap-2 md:justify-start">
              {item.details.map((detail) => (
                <li
                  key={detail}
                  className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink-body"
                >
                  {detail}
                </li>
              ))}
            </ul>
          )}
          <div
            role="group"
            aria-label={`${labels.front} / ${labels.back}`}
            className="mt-1 inline-flex justify-center gap-6 md:justify-start"
          >
            {(["front", "back"] as const).map((face) => (
              <button
                key={face}
                type="button"
                aria-pressed={side === face}
                onClick={() => turnTo(face)}
                className={cn(
                  "relative rounded-[3px] pb-1.5 text-sm font-medium transition-colors",
                  side === face ? "text-ink" : "text-ink-muted hover:text-ink",
                )}
              >
                {face === "front" ? labels.front : labels.back}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 origin-left rounded-full bg-brand-indigo transition-transform duration-300",
                    side === face ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </button>
            ))}
          </div>
          {item.wallImage && (
            <figure className="mt-2 flex items-center gap-3 rounded-card-sm border border-line bg-surface p-2 text-left">
              <span className="relative block h-24 w-[4.8rem] shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={item.wallImage}
                  alt={item.wallAlt ?? ""}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </span>
              <figcaption className="text-xs leading-snug text-ink-muted">
                <span className="block text-sm font-semibold text-ink">
                  {ui.projects.onWall}
                </span>
                {ui.projects.onWallNote}
              </figcaption>
            </figure>
          )}
          {item.link && (
            <a
              href={item.link.href}
              {...(item.link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="mt-2 inline-flex h-11 items-center justify-center gap-2 self-center rounded-full bg-gradient-cta px-5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-px hover:brightness-110 md:self-start"
            >
              {item.link.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
              {item.link.external && (
                <span className="sr-only">{ui.opensWhatsapp}</span>
              )}
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default PictureRailGallery;
