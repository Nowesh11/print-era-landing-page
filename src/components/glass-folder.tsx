"use client";

/*
 * Glass Folder: adapted from the "Glass Folder Cards" pattern.
 *
 * Three real layers, back to front: a back panel holding generated artwork,
 * the files the folder holds, and a frosted-glass front panel that blurs
 * whatever sits behind it.
 *
 * - Rest: flat and closed; the tops of the files just show.
 * - Hover / focus: the glass leans toward you on its bottom hinge and the
 *   files lift a little.
 * - Open (click, Enter, Space): the glass falls further forward and the files
 *   rise out and fan; each file is a button (or a link).
 *
 * Print Era changes: the artwork is painted from the brand colour tokens
 * (read from CSS at runtime, so no raw hex lives here), brand-tinted milk
 * glass and rim, a gradient step badge instead of the add/more key, paper
 * notes that carry real checklist text, next/image for photos, and React
 * Compiler-safe hooks.
 */

import Image from "next/image";
import * as React from "react";

import { useUi } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

export type ArtRecipe = {
  /** `marble` folds the colours through each other; `streak` pulls them into a long exposure. */
  style: "marble" | "streak";
  /** Colour token names (as in `--color-<name>`), in field order. */
  colors: readonly string[];
  scale?: number;
  warp?: number;
  angle?: number;
  gloss?: number;
  veins?: number;
};

export type ArtPreset = "sky" | "violet" | "glow";

export const ART_PRESETS: Record<ArtPreset, ArtRecipe> = {
  // the logo's long exposure: white, sky and blue pulled across the frame
  sky: {
    style: "streak",
    colors: [
      "white",
      "brand-sky",
      "brand-blue",
      "glow-deep",
      "brand-indigo",
      "glow-lavender",
      "white",
    ],
    scale: 0.7,
    warp: 1.4,
    angle: -0.62,
    gloss: 0.2,
  },
  // indigo and violet ink folding through lavender
  violet: {
    style: "marble",
    colors: [
      "glow-deep",
      "brand-indigo",
      "glow-lavender",
      "brand-violet",
      "brand-purple",
      "white",
    ],
    scale: 0.72,
    warp: 3.2,
    angle: 0.8,
    gloss: 0.5,
    veins: 0.35,
  },
  // the company swatch: cyan, deep blue and a thread of green
  glow: {
    style: "marble",
    colors: [
      "glow-deep",
      "glow-cyan",
      "brand-sky",
      "white",
      "brand-green",
      "glow-cyan",
      "brand-blue",
    ],
    scale: 0.68,
    warp: 3.4,
    angle: 2.1,
    gloss: 0.45,
    veins: 0.3,
  },
};

export type FolderFile = {
  name: string;
  /** A short second line: "Photo", "Checklist"… */
  meta?: string;
  /** A photo makes the file a picture… */
  image?: string;
  alt?: string;
  /** …otherwise it's a paper note with these lines on it. */
  lines?: readonly string[];
  /** Rendered as a link when the folder is open. */
  href?: string;
};

export type GlassFolderProps = {
  label: string;
  /** Second line. Defaults to the number of files. */
  meta?: string;
  art?: ArtPreset | ArtRecipe;
  seed?: number;
  files: readonly FolderFile[];
  /** Big number on the glass, e.g. "01". */
  badge?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Called when a non-link file is chosen while the folder is open. */
  onFileSelect?: (file: FolderFile, index: number) => void;
  /** Width in px; everything scales with it. Height is 0.96 × width. */
  width?: number;
  /** Assemble itself the first time it scrolls into view. */
  appear?: boolean;
  appearDelay?: number;
  className?: string;
};

// #region art
function hexToRgb(hex: string): [number, number, number] {
  let h = hex.trim().replace(/^#/, "");
  if (h.length === 3) h = h.replace(/./g, (c) => c + c);
  const n = /^[0-9a-f]{6}$/i.test(h) ? parseInt(h, 16) : 0x808080;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Read a colour token from the stylesheet (e.g. "brand-sky" → "#8ed9fd"). */
function tokenHex(token: string): string {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(`--color-${token}`)
    .trim();
}

/** A small, fast, seedable PRNG (mulberry32). */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++)
    h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Seeded gradient noise, summed into fractal octaves with a rotation between each. */
function makeFbm(seed: number) {
  const r = rng(seed);
  const perm = new Uint8Array(512);
  const grad = new Float32Array(512);
  const p: number[] = [];
  for (let i = 0; i < 256; i++) p.push(i);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const t = p[i]!;
    p[i] = p[j]!;
    p[j] = t;
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255]!;
  for (let i = 0; i < 256; i++) {
    const a = r() * Math.PI * 2;
    grad[i * 2] = Math.cos(a);
    grad[i * 2 + 1] = Math.sin(a);
  }
  const noise = (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const X = xi & 255;
    const Y = yi & 255;
    const h00 = perm[X + perm[Y]!]! * 2;
    const h10 = perm[X + 1 + perm[Y]!]! * 2;
    const h01 = perm[X + perm[Y + 1]!]! * 2;
    const h11 = perm[X + 1 + perm[Y + 1]!]! * 2;
    const d00 = grad[h00]! * xf + grad[h00 + 1]! * yf;
    const d10 = grad[h10]! * (xf - 1) + grad[h10 + 1]! * yf;
    const d01 = grad[h01]! * xf + grad[h01 + 1]! * (yf - 1);
    const d11 = grad[h11]! * (xf - 1) + grad[h11 + 1]! * (yf - 1);
    const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
    const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
    return (
      d00 + u * (d10 - d00) + v * (d01 - d00 + u * (d11 - d01 - d10 + d00))
    );
  };
  return (x: number, y: number, octaves: number) => {
    let sum = 0;
    let amp = 0.5;
    for (let i = 0; i < octaves; i++) {
      sum += amp * noise(x, y);
      const nx = 1.6 * x + 1.2 * y + 7.1;
      y = -1.2 * x + 1.6 * y + 3.3;
      x = nx;
      amp *= 0.5;
    }
    return sum;
  };
}

type ArtJob = {
  width: number;
  height: number;
  pixels: Uint8ClampedArray<ArrayBuffer>;
  step: (rows: number) => boolean;
};

/**
 * A domain-warped noise field shaded as a liquid surface, as a job that can
 * be spread over several frames. `hexes` are already-resolved colours.
 */
function createArtJob(
  width: number,
  height: number,
  recipe: ArtRecipe,
  hexes: string[],
  seed: number,
): ArtJob {
  const w = Math.max(1, Math.round(width));
  const h = Math.max(1, Math.round(height));
  const colors = hexes.length >= 2 ? hexes : ["#111111", "#eeeeee"];
  const stops = colors.map((c, i) => ({
    t: i / (colors.length - 1),
    c: hexToRgb(c),
  }));
  const scale = recipe.scale ?? 0.7;
  const warp = recipe.warp ?? 3;
  const gloss = recipe.gloss ?? 0.4;
  const veins = recipe.veins ?? 0;
  const streak = recipe.style === "streak";
  const fbm = makeFbm(seed * 977 + 13);
  const r = rng(seed + 1);
  const ox = r() * 50;
  const oy = r() * 50;
  const angle = (recipe.angle ?? 0) + (r() - 0.5) * 0.5;
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  const m = Math.min(w, h);
  // Half-resolution grid with a one-cell apron, brought up with Catmull-Rom.
  const gw = Math.ceil(w / 2) + 3;
  const gh = Math.ceil(h / 2) + 3;
  const G = new Float32Array(gw * gh);
  const GQ = new Float32Array(gw * gh);
  const F = new Float32Array(w * h);
  const Q = new Float32Array(w * h);
  const pixels = new Uint8ClampedArray(w * h * 4);
  let row = 0;

  const field = (gy: number) => {
    for (let gx = 0; gx < gw; gx++) {
      const u = ((gx - 1) * 2 - w / 2) / m;
      const v = ((gy - 1) * 2 - h / 2) / m;
      let px = (u * ca - v * sa) * scale;
      let py = (u * sa + v * ca) * scale;
      if (streak) {
        px *= 0.14;
        py *= 2.2;
      }
      px += ox;
      py += oy;
      const qx = fbm(px, py, 3);
      const qy = fbm(px + 5.2, py + 1.3, 3);
      const rx = fbm(px + warp * qx + 1.7, py + warp * qy + 9.2, 3);
      const ry = fbm(px + warp * qx + 8.3, py + warp * qy + 2.8, 3);
      G[gy * gw + gx] = fbm(px + warp * rx, py + warp * ry, 4);
      GQ[gy * gw + gx] = Math.sqrt(qx * qx + qy * qy);
    }
  };

  const upsample = () => {
    const cr = (a: number, b: number, c: number, d: number) =>
      (-a + 9 * b + 9 * c - d) / 16;
    const T = new Float32Array(w * gh);
    for (let gy = 0; gy < gh; gy++) {
      const ro = gy * gw;
      for (let x = 0; x < w; x++) {
        const c = (x >> 1) + 1;
        T[gy * w + x] =
          x & 1
            ? cr(G[ro + c - 1]!, G[ro + c]!, G[ro + c + 1]!, G[ro + c + 2]!)
            : G[ro + c]!;
      }
    }
    for (let y = 0; y < h; y++) {
      const c = (y >> 1) + 1;
      for (let x = 0; x < w; x++) {
        F[y * w + x] =
          y & 1
            ? cr(
                T[(c - 1) * w + x]!,
                T[c * w + x]!,
                T[(c + 1) * w + x]!,
                T[(c + 2) * w + x]!,
              )
            : T[c * w + x]!;
        const gx = (x >> 1) + 1;
        const q0 = GQ[c * gw + gx]!;
        const qx = x & 1 ? (q0 + GQ[c * gw + gx + 1]!) / 2 : q0;
        const q1 =
          y & 1
            ? x & 1
              ? (GQ[(c + 1) * gw + gx]! + GQ[(c + 1) * gw + gx + 1]!) / 2
              : GQ[(c + 1) * gw + gx]!
            : qx;
        Q[y * w + x] = (qx + q1) / 2;
      }
    }
  };

  const colorize = () => {
    const sample: number[] = [];
    const stride = Math.max(1, Math.floor(F.length / 4096));
    for (let i = 0; i < F.length; i += stride) sample.push(F[i]!);
    sample.sort((a, b) => a - b);
    const lo = sample[Math.floor(sample.length * 0.02)]!;
    const hi = sample[Math.floor(sample.length * 0.98)]!;
    const k = 1 / (hi - lo || 1);
    const lx = -0.55;
    const ly = -0.65;
    const lz = 0.52;
    const slope = k * m * 0.012;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        let t = (F[i]! - lo) * k;
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        let j = 1;
        while (j < stops.length - 1 && stops[j]!.t < t) j++;
        const a = stops[j - 1]!;
        const b = stops[j]!;
        let f = (t - a.t) / (b.t - a.t || 1);
        f = f < 0 ? 0 : f > 1 ? 1 : f;
        f = f * f * (3 - 2 * f);
        const gx = (F[x < w - 1 ? i + 1 : i]! - F[x > 0 ? i - 1 : i]!) * slope;
        const gy = (F[y < h - 1 ? i + w : i]! - F[y > 0 ? i - w : i]!) * slope;
        const nd = (-gx * lx - gy * ly + lz) / Math.sqrt(gx * gx + gy * gy + 1);
        const spec = Math.pow(nd > 0 ? nd : 0, 24) * gloss * 255;
        const silk = 1 + 0.035 * Math.sin(t * 150 + Q[i]! * 24);
        const vein = veins * Math.max(0, 1 - Math.abs(Q[i]! - 0.42) * 14) * 0.6;
        const lit = (0.82 + 0.28 * nd) * silk * (1 - vein);
        pixels[i * 4] = (a.c[0] + (b.c[0] - a.c[0]) * f) * lit + spec;
        pixels[i * 4 + 1] = (a.c[1] + (b.c[1] - a.c[1]) * f) * lit + spec;
        pixels[i * 4 + 2] = (a.c[2] + (b.c[2] - a.c[2]) * f) * lit + spec;
        pixels[i * 4 + 3] = 255;
      }
    }
  };

  const step = (rows: number) => {
    if (row >= gh) return true;
    const end = Math.min(gh, row + Math.max(1, rows));
    while (row < end) field(row++);
    if (row < gh) return false;
    upsample();
    colorize();
    return true;
  };

  return { width: w, height: h, pixels, step };
}

/** Where a file sits in the fan: -1 … 1 across the stack, 0 for one file. */
function fanSlot(index: number, count: number) {
  return count <= 1 ? 0 : (index / (count - 1)) * 2 - 1;
}

// One shared painter: every folder queues its art here and the queue spends
// a few milliseconds a frame, so a row of folders never janks.
const artCache = new Map<string, Promise<HTMLCanvasElement>>();
const queue: { job: ArtJob; done: (c: HTMLCanvasElement) => void }[] = [];
let pumping = false;

function pump() {
  if (pumping) return;
  pumping = true;
  const tick = () => {
    const until = performance.now() + 7;
    while (queue.length && performance.now() < until) {
      const head = queue[0]!;
      if (head.job.step(4)) {
        queue.shift();
        const c = document.createElement("canvas");
        c.width = head.job.width;
        c.height = head.job.height;
        c.getContext("2d")?.putImageData(
          new ImageData(head.job.pixels, c.width, c.height),
          0,
          0,
        );
        head.done(c);
      }
    }
    if (queue.length) requestAnimationFrame(tick);
    else pumping = false;
  };
  requestAnimationFrame(tick);
}

function paintArt(recipe: ArtRecipe, seed: number, w: number, h: number) {
  const hexes = recipe.colors.map(tokenHex);
  const key = JSON.stringify([recipe, hexes, seed, w, h]);
  let p = artCache.get(key);
  if (!p) {
    p = new Promise<HTMLCanvasElement>((done) => {
      queue.push({ job: createArtJob(w, h, recipe, hexes, seed), done });
      pump();
    });
    artCache.set(key, p);
  }
  return p;
}
// #endregion

function ArtCanvas({
  art,
  seed,
  w,
  h,
  scale,
  className,
}: {
  art: ArtPreset | ArtRecipe;
  seed: number;
  w: number;
  h: number;
  /** Folder scale (rendered width ÷ 340). */
  scale: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = React.useState(false);
  const recipe = typeof art === "string" ? ART_PRESETS[art] : art;
  const key = JSON.stringify(recipe);

  React.useEffect(() => {
    let live = true;
    const density =
      Math.min(1.5, Math.max(1, window.devicePixelRatio || 1)) * scale;
    paintArt(
      JSON.parse(key) as ArtRecipe,
      seed,
      Math.round(w * density),
      Math.round(h * density),
    ).then((src) => {
      const c = ref.current;
      if (!live || !c) return;
      c.width = src.width;
      c.height = src.height;
      c.getContext("2d")?.drawImage(src, 0, 0);
      setReady(true);
    });
    return () => {
      live = false;
    };
  }, [key, seed, w, h, scale]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={className}
      data-ready={ready || undefined}
      style={{ width: w, height: h, maxWidth: "none" }}
    />
  );
}

// Geometry, in the folder's own units: drawn at 340 × 272, scaled to `width`.
const W = 340;
const H = 272;
const HEADROOM = 54;
const FRONT_H = H - 74;
const SHEET_W = 272;
const SHEET_H = 184;
const MAX_VISIBLE = 4;

const BACK_PATH =
  "M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z";
const FRONT_PATH = `M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 ${FRONT_H - 22}A22 22 0 0 1 318 ${FRONT_H}L22 ${FRONT_H}A22 22 0 0 1 0 ${FRONT_H - 22}Z`;

export function GlassFolder({
  label,
  meta,
  art = "sky",
  seed = 3,
  files,
  badge,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  onFileSelect,
  width = 340,
  appear = true,
  appearDelay = 0,
  className,
}: GlassFolderProps) {
  const ui = useUi();
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const rootRef = React.useRef<HTMLDivElement>(null);
  const hitRef = React.useRef<HTMLButtonElement>(null);
  const [openState, setOpenState] = React.useState(defaultOpen);
  const open = openProp ?? openState;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setOpenState(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  const [entered, setEntered] = React.useState(!appear);
  const k = width / W;

  // Entrance: assemble the first time the folder is on screen.
  React.useEffect(() => {
    if (!appear) return;
    const el = rootRef.current;
    if (!el) return;
    let t = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        t = window.setTimeout(() => setEntered(true), appearDelay);
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, [appear, appearDelay]);

  // Light and parallax follow the pointer, without re-renders.
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let raf = 0;
    let px = 0;
    let py = 0;
    const write = () => {
      raf = 0;
      el.style.setProperty("--gf-px", px.toFixed(3));
      el.style.setProperty("--gf-py", py.toFixed(3));
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width) * 2 - 1;
      py = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(write);
    };
    const leave = () => {
      px = 0;
      py = 0;
      if (!raf) raf = requestAnimationFrame(write);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Escape or a press outside closes an open folder.
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      // Leave Escape to a dialog opened from this folder.
      if (document.querySelector("[role=dialog]")) return;
      setOpen(false);
      hitRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element;
      if (rootRef.current?.contains(t) || t.closest?.("[role=dialog]")) return;
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, setOpen]);

  const start = Math.max(0, files.length - MAX_VISIBLE);
  const visible = files.slice(start);
  const count = files.length;
  const metaLine = meta ?? ui.process.itemCount(count);

  return (
    <div
      ref={rootRef}
      className={cn("gf-root", className)}
      data-open={open || undefined}
      data-entered={entered || undefined}
      style={{ width, height: (H + HEADROOM) * k }}
    >
      <style>{GF_CSS}</style>
      <div
        className="gf-stage"
        style={{ transform: `translateY(${HEADROOM * k}px) scale(${k})` }}
      >
        <div className="gf-tilt">
          <div className="gf-shadow" aria-hidden="true" />

          {/* back panel and its artwork */}
          <div
            className="gf-back"
            style={{ clipPath: `path('${BACK_PATH}')` }}
            aria-hidden="true"
          >
            <ArtCanvas
              className="gf-art"
              art={art}
              seed={seed}
              w={W + 24}
              h={H + 24}
              scale={k}
            />
            <div className="gf-back-sheen" />
          </div>
          <svg
            className="gf-rim gf-back-rim"
            viewBox={`0 0 ${W} ${H}`}
            aria-hidden="true"
          >
            <path d={BACK_PATH} />
          </svg>

          {/* the frosted front panel, hinged on its bottom edge */}
          <div
            className="gf-front"
            style={{ clipPath: `path('${FRONT_PATH}')` }}
          >
            <div className="gf-tint" aria-hidden="true" />
            <div className="gf-spec" aria-hidden="true" />
            <svg
              className="gf-rim gf-front-rim"
              viewBox={`0 0 ${W} ${FRONT_H}`}
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id={`gf-rim-${uid}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0"
                    stopColor="var(--color-white)"
                    stopOpacity="0.95"
                  />
                  <stop
                    offset="0.35"
                    stopColor="var(--color-glow-lavender)"
                    stopOpacity="0.45"
                  />
                  <stop
                    offset="1"
                    stopColor="var(--color-white)"
                    stopOpacity="0.2"
                  />
                </linearGradient>
              </defs>
              <path d={FRONT_PATH} stroke={`url(#gf-rim-${uid})`} />
            </svg>
            <button
              ref={hitRef}
              type="button"
              className="gf-hit"
              aria-expanded={open}
              aria-label={ui.process.folderAria(open, label, count)}
              onClick={() => setOpen(!open)}
            />
            <div className="gf-label">
              <span className="gf-title">{label}</span>
              <span className="gf-meta">{metaLine}</span>
            </div>
          </div>

          {/* the contents: after the glass in tab order, beneath it on screen */}
          <div
            className="gf-files"
            role="list"
            aria-label={ui.process.contents(label)}
            inert={!open}
          >
            {visible.map((file, v) => {
              const index = start + v;
              const slot = fanSlot(v, visible.length);
              const jitter = rng(hashString(file.name) + index);
              const picture = !!file.image;
              const inner = (
                <>
                  {file.image ? (
                    <Image
                      className="gf-sheet-art"
                      src={file.image}
                      alt=""
                      width={SHEET_W * 2}
                      height={SHEET_H * 2}
                      sizes={`${Math.ceil(SHEET_W * k)}px`}
                      draggable={false}
                    />
                  ) : (
                    <ul className="gf-lines">
                      {file.lines?.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  )}
                  <span className="gf-sheet-head">
                    <span className="gf-sheet-name">{file.name}</span>
                    {file.meta ? (
                      <span className="gf-sheet-meta">{file.meta}</span>
                    ) : null}
                  </span>
                </>
              );
              const common = {
                className: cn("gf-sheet", picture && "gf-sheet--art"),
                style: {
                  "--gf-slot": slot,
                  "--gf-depth": visible.length - 1 - v,
                  "--gf-jx": `${((jitter() - 0.5) * 10).toFixed(2)}px`,
                  "--gf-jr": `${((jitter() - 0.5) * 3.2).toFixed(2)}deg`,
                  zIndex: v + 1,
                } as React.CSSProperties,
              };
              return (
                <div key={file.name} role="listitem" className="gf-sheet-slot">
                  {file.href ? (
                    <a
                      {...common}
                      href={file.href}
                      onClick={() => setOpen(false)}
                    >
                      {inner}
                    </a>
                  ) : (
                    <button
                      {...common}
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => onFileSelect?.(file, index)}
                    >
                      {inner}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {badge ? (
            <span className="gf-key" aria-hidden="true">
              {badge}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

const GF_CSS = `
.gf-root {
  --gf-px: 0;
  --gf-py: 0;
  --gf-ease: var(--ease-glass);
  --gf-spring: cubic-bezier(.34, 1.36, .5, 1);
  --gf-hinge: 0deg;
  --gf-lift: 42px;
  --gf-spread: 0px;
  --gf-fan: 0deg;
  --gf-stack: 15px;
  --gf-white: var(--color-white);
  --gf-shade: var(--color-slate-950);
  position: relative;
  display: inline-block;
  flex: none;
  vertical-align: top;
  -webkit-tap-highlight-color: transparent;
  isolation: isolate;
}
.gf-root:hover, .gf-root:focus-within { --gf-hinge: -11deg; --gf-lift: -34px; --gf-spread: 8px; --gf-fan: 1.4deg; --gf-stack: 10px; }
.gf-root[data-open] { --gf-hinge: -24deg; --gf-lift: -96px; --gf-spread: 40px; --gf-fan: 5deg; --gf-stack: 30px; }

.gf-stage { position: absolute; left: 0; top: 0; width: 340px; height: 272px; transform-origin: 0 0; }
.gf-tilt {
  position: absolute;
  inset: 0;
  transform: perspective(1400px) rotateX(calc(var(--gf-py) * -3deg)) rotateY(calc(var(--gf-px) * 4deg));
  transition: transform .9s var(--gf-ease);
}
.gf-shadow {
  position: absolute;
  left: 18px; right: 18px; bottom: -6px;
  height: 60px;
  border-radius: 40px;
  background: color-mix(in srgb, var(--color-glow-deep) 32%, transparent);
  filter: blur(24px);
  transform: translateX(calc(var(--gf-px) * -8px));
  transition: transform .9s var(--gf-ease), opacity .9s var(--gf-ease);
}

.gf-back {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: var(--gradient-brand);
}
.gf-art {
  position: absolute;
  left: -12px; top: -12px;
  max-width: none;
  transform: translate(calc(var(--gf-px) * -7px), calc(var(--gf-py) * -6px)) scale(1.02);
  transition: transform 1.1s var(--gf-ease), opacity 1.2s var(--gf-ease), filter 1.2s var(--gf-ease);
}
canvas.gf-art { opacity: 0; filter: blur(14px) saturate(.6); }
canvas.gf-art[data-ready] { opacity: 1; filter: none; }
.gf-back-sheen {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--gf-white) 24%, transparent) 0%, transparent 22%),
    radial-gradient(120% 80% at 80% 0%, color-mix(in srgb, var(--gf-white) 18%, transparent), transparent 60%);
}
.gf-rim { position: absolute; left: 0; top: 0; max-width: none; overflow: visible; pointer-events: none; fill: none; }
.gf-back-rim { width: 340px; height: 272px; }
.gf-back-rim path { stroke: color-mix(in srgb, var(--gf-white) 50%, transparent); stroke-width: 1; }

/* ---- files ---- */
.gf-files {
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  clip-path: inset(-400px -400px 10px -400px);
}
.gf-sheet-slot { display: contents; }
.gf-sheet {
  all: unset;
  box-sizing: border-box;
  position: absolute;
  left: 34px; top: 96px;
  width: 272px; height: 184px;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  pointer-events: auto;
  background: linear-gradient(180deg, var(--gf-white) 0%, var(--color-slate-50) 100%);
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--gf-white) 90%, transparent),
    0 0 0 .5px color-mix(in srgb, var(--gf-shade) 12%, transparent),
    0 10px 26px -8px color-mix(in srgb, var(--color-glow-deep) 28%, transparent);
  transform-origin: 50% 100%;
  transform:
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1))
    rotate(calc(var(--gf-jr) + var(--gf-slot) * var(--gf-fan)));
  transition:
    transform .75s var(--gf-spring) calc(var(--gf-depth) * 40ms),
    box-shadow .4s var(--gf-ease),
    translate .9s var(--gf-ease),
    opacity .9s var(--gf-ease);
}
.gf-sheet--art { background: var(--color-slate-900); }
.gf-root[data-open] .gf-sheet:hover,
.gf-root[data-open] .gf-sheet:focus-visible {
  transform:
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1 - 18px))
    rotate(calc(var(--gf-slot) * var(--gf-fan) * .6));
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--gf-white) 90%, transparent),
    0 0 0 .5px color-mix(in srgb, var(--gf-shade) 12%, transparent),
    0 22px 40px -12px color-mix(in srgb, var(--color-glow-deep) 42%, transparent);
  transition-delay: 0s;
}
.gf-sheet:focus-visible { outline: 2px solid var(--color-brand-indigo); outline-offset: 2px; }
.gf-sheet-art {
  position: absolute;
  left: 0; top: 0;
  width: 272px; height: 184px;
  max-width: none;
  object-fit: cover;
}
.gf-sheet--art::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(180deg, color-mix(in srgb, var(--gf-shade) 62%, transparent) 0%, transparent 38%);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--gf-white) 22%, transparent);
  pointer-events: none;
}
.gf-sheet-head {
  position: absolute;
  left: 14px; right: 14px; top: 11px;
  z-index: 1;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  white-space: nowrap;
}
.gf-sheet-name {
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: var(--font-heading);
  font-size: 13px;
  font-weight: 600;
  color: var(--color-ink);
}
.gf-sheet-meta {
  flex: none;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
}
.gf-sheet--art .gf-sheet-name { color: var(--gf-white); }
.gf-sheet--art .gf-sheet-meta { color: color-mix(in srgb, var(--gf-white) 85%, transparent); }
.gf-lines {
  position: absolute;
  left: 14px; right: 14px; top: 40px;
  margin: 0; padding: 10px 0 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 7px;
  border-top: 1px solid var(--color-line);
  font-size: 12px;
  line-height: 1.3;
  color: var(--color-ink-body);
}
.gf-lines li { display: flex; align-items: center; gap: 8px; }
.gf-lines li::before {
  content: "";
  flex: none;
  width: 12px; height: 12px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--gf-white) 0 2.4px, transparent 2.9px), var(--gradient-cta);
}

/* ---- front glass ---- */
.gf-front {
  position: absolute;
  left: 0; top: 74px;
  width: 340px; height: 198px;
  z-index: 10;
  -webkit-backdrop-filter: blur(22px) saturate(1.5);
  backdrop-filter: blur(22px) saturate(1.5);
  transform-origin: 50% 100%;
  transform: perspective(760px) rotateX(var(--gf-hinge));
  transition: transform .8s var(--gf-spring), translate 1s var(--gf-ease), opacity 1s var(--gf-ease);
}
.gf-tint {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg,
      color-mix(in srgb, var(--gf-white) 18%, transparent) 0%,
      color-mix(in srgb, var(--gf-white) 52%, transparent) 42%,
      color-mix(in srgb, color-mix(in srgb, var(--gf-white) 92%, var(--color-glow-lavender)) 94%, transparent) 100%);
}
.gf-spec {
  position: absolute;
  inset: 0;
  background: radial-gradient(260px 200px at calc(50% + var(--gf-px) * 46%) calc(30% + var(--gf-py) * 40%), color-mix(in srgb, var(--gf-white) 50%, transparent), transparent 70%);
  mix-blend-mode: soft-light;
  opacity: .9;
  pointer-events: none;
}
.gf-front-rim { width: 340px; height: 198px; }
.gf-front-rim path { stroke-width: 2.4; transition: stroke-width .3s var(--gf-ease); }
.gf-hit { all: unset; position: absolute; inset: 0; z-index: 1; cursor: pointer; }
.gf-hit:focus-visible ~ .gf-label .gf-title { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; text-decoration-color: var(--color-brand-indigo); }
.gf-front:has(.gf-hit:focus-visible) .gf-front-rim path { stroke-width: 5; }
.gf-label {
  position: absolute;
  z-index: 2;
  left: 28px; bottom: 30px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 210px;
  pointer-events: none;
  color: var(--color-ink);
}
.gf-title {
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -.015em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gf-meta {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
  white-space: nowrap;
}

/* ---- step badge ---- */
.gf-key {
  position: absolute;
  right: 22px; bottom: 22px;
  z-index: 12;
  width: 58px; height: 58px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  pointer-events: none;
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--gf-white);
  background: var(--gradient-cta);
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--gf-white) 35%, transparent),
    inset 0 -3px 8px color-mix(in srgb, var(--color-glow-deep) 45%, transparent),
    0 14px 22px -8px color-mix(in srgb, var(--color-brand-violet) 55%, transparent);
  transition: transform .5s var(--gf-spring), opacity .6s var(--gf-ease) .7s, scale .7s var(--gf-spring) .7s;
}
.gf-root:hover .gf-key, .gf-root:focus-within .gf-key { transform: translateY(-2px); }

/* ---- entrance ---- */
.gf-root:not([data-entered]) .gf-back,
.gf-root:not([data-entered]) .gf-back-rim { translate: 0 22px; opacity: 0; }
.gf-root:not([data-entered]) .gf-sheet { translate: 0 -120px; opacity: 0; }
.gf-root:not([data-entered]) .gf-front { translate: 0 46px; opacity: 0; }
.gf-root:not([data-entered]) .gf-key { opacity: 0; scale: .6; }
.gf-root:not([data-entered]) .gf-shadow { opacity: 0; }
.gf-back, .gf-back-rim { transition: translate 1s var(--gf-ease), opacity .9s var(--gf-ease); }
.gf-root[data-entered] .gf-sheet { transition-delay: calc(var(--gf-depth) * 40ms), 0s, calc(.18s + var(--gf-depth) * 90ms), calc(.18s + var(--gf-depth) * 90ms); }
.gf-root[data-entered] .gf-front { transition-delay: 0s, .42s, .42s; }

@media (prefers-reduced-motion: reduce) {
  .gf-root *, .gf-root *::before, .gf-root *::after {
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    animation: none !important;
  }
  .gf-tilt { transform: none; }
}
@media (prefers-reduced-transparency: reduce) {
  .gf-front { -webkit-backdrop-filter: none; backdrop-filter: none; }
  .gf-tint { background: color-mix(in srgb, var(--gf-white) 96%, var(--color-glow-lavender)); }
}
`;

export default GlassFolder;
