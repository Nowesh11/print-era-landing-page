"use client";

/*
 * Torn Poster Footer: adapted from the "Pushpin Tear Footer" pattern.
 * A brand-gradient sheet carries the footer's chrome (back to top, socials,
 * the logo, copy-number, a WhatsApp quick message, the status line, a live
 * Malaysia clock and two link columns). Its bottom has been ripped away from
 * a glossy pushpin, and the brand is printed on the pearl paper underneath.
 *
 * When it scrolls in, the chrome assembles, the pin drops and stabs, and the
 * sheet rips from the pin outwards: a jagged ridge with a white fibre rim and
 * curled flaps. Click the pin and it re-rips a new edge.
 *
 * Print Era changes: colour tokens only (the pin, flaps and sheet are shaded
 * with color-mix from CSS variables, no raw hex), the brand gradient sheet,
 * the real logo, Print Era copy and links, WhatsApp instead of email and a
 * newsletter (there is no mailing list), no "verified" seal, the site fonts,
 * and React Compiler-safe state (no ref writes in render, no setState in
 * effect bodies).
 */

import Image from "next/image";
import * as React from "react";

import { whatsappLink } from "@/lib/site";

// #region tear geometry
type Flap = {
  at: number;
  span: number;
  len: number;
  skew: number;
  dir: number;
  jag: number[];
};
type Tear = { ys: number[]; rim: number[]; lag: number[]; flaps: Flap[] };

const RIDGE_N = 84;
/** Off-screen start: the ridge begins below the bottom edge, so the sheet is whole. */
const START = 1.06;
const FLAPS = 6;

const clamp01 = (v: number) =>
  Number.isFinite(v) ? (v < 0 ? 0 : v > 1 ? 1 : v) : 0;

/** mulberry32: small, seedable, the same tear for the same seed everywhere. */
function rng(seed: number) {
  let a = (Number.isFinite(seed) ? Math.floor(seed) : 0) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Ridge x positions, shared by every seed so one tear can morph into another. */
const XS: number[] = (() => {
  const r = rng(911);
  const out: number[] = [];
  for (let i = 0; i < RIDGE_N; i++) {
    const u = i / (RIDGE_N - 1);
    const j = i > 0 && i < RIDGE_N - 1 ? (r() - 0.5) * (0.8 / RIDGE_N) : 0;
    out.push(-0.02 + u * 1.04 + j);
  }
  return out;
})();

/** The lowest the ridge may climb at x, so it never crosses the sheet's content. */
function ridgeFloor(x: number) {
  const d = Math.abs(x - 0.5);
  if (d < 0.13) return 0.39;
  if (d < 0.25) return 0.43;
  return 0.5;
}

function makeTear(seed: number, n = RIDGE_N): Tear {
  const r = rng(seed);
  const ph = [r() * 6.283, r() * 6.283, r() * 6.283];
  const ys: number[] = [];
  const rim: number[] = [];
  const lag: number[] = [];
  for (let i = 0; i < n; i++) {
    const x = XS[Math.min(i, XS.length - 1)]!;
    const d = Math.min(1, Math.abs(x - 0.5) * 2);
    // a mountain: lowest under the pin, falling away to both edges
    const base = 0.43 + 0.3 * Math.pow(d, 1.35);
    const wander =
      (0.022 * Math.sin(x * 7 + ph[0]!) +
        0.016 * Math.sin(x * 13 + ph[1]!) +
        0.01 * Math.sin(x * 29 + ph[2]!)) *
      (0.45 + 0.55 * d);
    const spike = r() < 0.16 ? 2.3 : 1;
    const jag = (r() - 0.5) * 0.022 * spike;
    ys.push(Math.min(0.8, Math.max(ridgeFloor(x), base + wander + jag)));
    rim.push(1.2 + r() * 3.6);
    // rips from the pin outwards
    lag.push(
      Math.min(
        0.48,
        d * 0.4 + 0.04 + 0.03 * Math.sin(x * 23 + ph[1]!) + r() * 0.012,
      ),
    );
  }
  const slots = [0.05, 0.19, 0.33, 0.67, 0.81, 0.95];
  const up = r() < 0.5 ? [2, 4] : [1, 3];
  const flaps: Flap[] = slots.map((slot, k) => {
    const x = slot + (r() - 0.5) * 0.05;
    const span = 3 + Math.floor(r() * 5);
    const at = Math.max(0, Math.min(n - 1 - span, Math.round(x * (n - 1))));
    const dir = up.includes(k) ? -1 : 1;
    const outer = k === 0 || k === slots.length - 1;
    const len =
      dir < 0
        ? 0.022 + r() * 0.022
        : outer
          ? 0.085 + r() * 0.04
          : 0.045 + r() * 0.05;
    return {
      at,
      span,
      len,
      skew: (r() - 0.5) * 1.1,
      dir,
      jag: [r() - 0.5, r() - 0.5, r() - 0.5, r() - 0.5],
    };
  });
  return { ys, rim, lag, flaps };
}

/** Ease out with a small overshoot: the paper rips a hair too far and settles. */
function easeTear(t: number) {
  const x = clamp01(t);
  if (x === 0 || x === 1) return x;
  const c1 = 0.9;
  return 1 + (c1 + 1) * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

const easeInOut = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

function introYs(tear: Tear, t: number) {
  return tear.ys.map(
    (y, i) => START + (y - START) * easeTear((t - tear.lag[i]!) / 0.5),
  );
}

function morphYs(from: number[], to: Tear, t: number) {
  return to.ys.map((y, i) => {
    const a = from[i] ?? y;
    return a + (y - a) * easeInOut((t - to.lag[i]! * 0.6) / 0.6);
  });
}

function flapOpen(tear: Tear, f: Flap, t: number) {
  return easeTear((t - tear.lag[f.at]! - 0.18) / 0.32);
}

/** A flap: the ridge segment it hangs from, then two jagged free edges meeting at its tip. */
function flapPoly(ys: number[], f: Flap, W: number, H: number, open: number) {
  const b = Math.min(ys.length - 1, f.at + f.span);
  const top: number[][] = [];
  for (let k = f.at; k <= b; k++) top.push([XS[k]! * W, ys[k]! * H]);
  const A = top[0]!;
  const B = top[top.length - 1]!;
  const mx = (A[0]! + B[0]!) / 2;
  const my = (A[1]! + B[1]!) / 2;
  const L = f.len * H * Math.max(0, open);
  const tip = [mx + f.skew * L, my + f.dir * L];
  const side = (Pt: number[], Q: number[], j0: number, j1: number) => {
    const dx = Q[0]! - Pt[0]!;
    const dy = Q[1]! - Pt[1]!;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    return [
      [
        Pt[0]! + dx / 3 + nx * j0 * 0.22 * L,
        Pt[1]! + dy / 3 + ny * j0 * 0.22 * L,
      ],
      [
        Pt[0]! + (dx * 2) / 3 + nx * j1 * 0.22 * L,
        Pt[1]! + (dy * 2) / 3 + ny * j1 * 0.22 * L,
      ],
    ];
  };
  return [
    ...top,
    ...side(B, tip, f.jag[0]!, f.jag[1]!),
    tip,
    ...side(tip, A, f.jag[2]!, f.jag[3]!),
  ];
}

const n1 = (v: number) => Math.round(v * 10) / 10;

function polyD(pts: number[][]) {
  return pts.length
    ? "M" + pts.map((p) => n1(p[0]!) + " " + n1(p[1]!)).join("L") + "Z"
    : "";
}

/** The sheet: everything above the ridge, lifted by `off` px per point (the fibre rim). */
function sheetD(ys: number[], W: number, H: number, off?: number[]) {
  let d = "M-20 -20L" + (W + 20) + " -20";
  for (let i = ys.length - 1; i >= 0; i--)
    d +=
      "L" + n1(XS[i]! * W) + " " + n1(ys[i]! * H - (off ? (off[i] ?? 0) : 0));
  return d + "Z";
}
// #endregion

type IconName =
  | "ig"
  | "tiktok"
  | "whatsapp"
  | "globe"
  | "doc"
  | "chevL"
  | "copy"
  | "squiggle"
  | "arrow"
  | "check";

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Icon({ name }: { name: IconName }) {
  const svg = (children: React.ReactNode, filled?: boolean) => (
    <svg
      viewBox="0 0 24 24"
      className="tpf-ico"
      aria-hidden="true"
      {...(filled ? { fill: "currentColor" } : STROKE)}
    >
      {children}
    </svg>
  );
  switch (name) {
    case "chevL":
      return svg(<path d="M14.5 5.5 8 12l6.5 6.5" />);
    case "arrow":
      return svg(<path d="M5 12h13M13 6.5 18.5 12 13 17.5" />);
    case "check":
      return svg(<path d="m5.5 12.5 4 4 9-9.5" />);
    case "copy":
      return svg(
        <>
          <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
          <path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
        </>,
      );
    case "squiggle":
      return svg(
        <path d="M3.5 15c1.8-3.2 3.6-3.2 5.4 0s3.6 3.2 5.4 0 3.6-3.2 5.4 0" />,
      );
    case "doc":
      return svg(
        <>
          <path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z" />
          <path d="M14 3.5V8h4.5M8.8 12.5h6.4M8.8 16h4.2" />
        </>,
      );
    case "ig":
      return svg(
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="3.8" />
          <circle cx="17.1" cy="6.9" r=".6" fill="currentColor" />
        </>,
      );
    case "tiktok":
      return svg(
        <path d="M13.5 3.8v10.7a3.6 3.6 0 1 1-3.6-3.6M13.5 3.8c.5 2.6 2.4 4.4 5 4.6" />,
      );
    case "whatsapp":
      return svg(
        <>
          <path d="M4.3 19.7 5.5 16A8 8 0 1 1 8.4 18.7z" />
          <path d="M9.2 8.8c.2-.6.7-.8 1-.6l.9 1.6c.1.3 0 .6-.3.9l-.4.4c.5 1.1 1.4 2 2.5 2.5l.4-.4c.3-.3.6-.4.9-.3l1.6.9c.3.2.1.8-.5 1-1 .5-2.3.3-3.7-.6a8 8 0 0 1-2.5-2.5c-.9-1.4-1.1-2.7-.6-3.7z" />
        </>,
      );
    case "globe":
      return svg(
        <>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5S9.5 6.1 12 3.5z" />
        </>,
      );
  }
}

/** Live Malaysia time with a blinking colon; "--:--" until mounted, so SSR never mismatches. */
function Clock({ zone, label }: { zone: string; label: string }) {
  const [t, setT] = React.useState(["--", "--"]);
  React.useEffect(() => {
    let f: Intl.DateTimeFormat;
    try {
      f = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
        timeZone: zone,
      });
    } catch {
      f = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      });
    }
    const tick = () => setT(f.format(new Date()).split(":"));
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 10000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [zone]);
  return (
    <span className="tpf-clock">
      {label} {t[0]}
      <i aria-hidden="true">:</i>
      {t[1]}
    </span>
  );
}

/** The pushpin: glossy domed cap, waisted neck, flange, steel needle. Shaded from `--tpf-pin`. */
function Pin({ id }: { id: string }) {
  const hi = "color-mix(in srgb, var(--tpf-pin) 38%, var(--color-white))";
  const mid = "var(--tpf-pin)";
  const lo = "color-mix(in srgb, var(--tpf-pin) 58%, var(--color-slate-950))";
  const deep = "color-mix(in srgb, var(--tpf-pin) 34%, var(--color-slate-950))";
  const side = (gid: string) => (
    <linearGradient id={gid} x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" style={{ stopColor: lo }} />
      <stop offset=".24" style={{ stopColor: mid }} />
      <stop offset=".4" style={{ stopColor: hi }} />
      <stop offset=".58" style={{ stopColor: mid }} />
      <stop offset="1" style={{ stopColor: deep }} />
    </linearGradient>
  );
  return (
    <svg viewBox="0 0 100 200" className="tpf-pin-svg" aria-hidden="true">
      <defs>
        {side(id + "s")}
        <radialGradient id={id + "t"} cx=".38" cy=".3" r=".8">
          <stop offset="0" style={{ stopColor: hi }} />
          <stop offset=".55" style={{ stopColor: mid }} />
          <stop offset="1" style={{ stopColor: lo }} />
        </radialGradient>
        <linearGradient id={id + "n"} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--color-slate-600)" }} />
          <stop offset=".4" style={{ stopColor: "var(--color-slate-50)" }} />
          <stop offset=".7" style={{ stopColor: "var(--color-slate-400)" }} />
          <stop offset="1" style={{ stopColor: "var(--color-slate-700)" }} />
        </linearGradient>
        <filter id={id + "b"} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>
      <path d="M48.3 112h3.4l-.7 76-1 4-1-4z" fill={`url(#${id}n)`} />
      <ellipse
        cx="50"
        cy="191.5"
        rx="3.2"
        ry="1.1"
        style={{ fill: "var(--color-slate-950)" }}
        opacity=".35"
      />
      <path d="M28 103v6.5a22 7 0 0 0 44 0V103z" fill={`url(#${id}s)`} />
      <ellipse cx="50" cy="103" rx="22" ry="7" fill={`url(#${id}t)`} />
      <path
        d="M41.5 38c1.6 16 4.6 26 3 36-1.8 10-13 19-14.6 29h40.2c-1.6-10-12.8-19-14.6-29-1.6-10 1.4-20 3-36z"
        fill={`url(#${id}s)`}
      />
      <path d="M16 22v14a34 13 0 0 0 68 0V22z" fill={`url(#${id}s)`} />
      <ellipse cx="50" cy="22" rx="34" ry="13" fill={`url(#${id}t)`} />
      <ellipse
        cx="50"
        cy="22"
        rx="33"
        ry="12.3"
        fill="none"
        style={{ stroke: "var(--color-white)" }}
        strokeOpacity=".28"
        strokeWidth=".8"
      />
      <ellipse
        cx="37"
        cy="17.5"
        rx="12"
        ry="4"
        style={{ fill: "var(--color-white)" }}
        opacity=".7"
        filter={`url(#${id}b)`}
      />
      <path
        d="M22 38c4 4.5 9.5 6.4 15 7"
        style={{ stroke: "var(--color-white)" }}
        strokeOpacity=".35"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        filter={`url(#${id}b)`}
      />
      <path
        d="M45 50c.8 8 1.6 14 .8 22"
        style={{ stroke: "var(--color-white)" }}
        strokeOpacity=".45"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const no = () => false;

const SHADE = (pct: number) =>
  `color-mix(in srgb,var(--color-slate-950) ${pct}%,transparent)`;

const CSS =
  ".tpf{position:relative;overflow:hidden;container-type:size;min-height:640px;background:var(--color-glow-deep);color:var(--tpf-on-sheet);font-family:var(--font-sans);isolation:isolate;-webkit-font-smoothing:antialiased;--ease:cubic-bezier(.22,1,.36,1);--fs:max(12px,1.85cqmin)}" +
  ".tpf *,.tpf *::before,.tpf *::after{box-sizing:border-box}" +
  ":where(.tpf) a{color:inherit;text-decoration:none}" +
  ":where(.tpf) button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer}" +
  ":where(.tpf) input{font:inherit;color:inherit;background:none;border:0;margin:0;outline:none}" +
  ":where(.tpf) :focus-visible{outline:2px solid currentColor;outline-offset:4px;border-radius:6px}" +
  ".tpf-stage{position:absolute;left:0;top:0;max-width:none;display:block;pointer-events:none;z-index:0}" +
  ".tpf.is-hit .tpf-sheet-g{animation:tpf-hit .32s cubic-bezier(.3,.7,.4,1)}" +
  ".tpf-paper{fill:var(--tpf-paper)}.tpf-rim{fill:var(--tpf-rim)}" +
  ".tpf-ico{width:1.35em;height:1.35em;display:block;max-width:none;flex:none}" +
  ".tpf-z{position:absolute;z-index:2}" +
  ".tpf-ink{color:var(--tpf-on-paper)}" +
  ".tpf-h{transition:opacity .7s var(--ease),translate .8s var(--ease),filter .7s var(--ease);transition-delay:calc(var(--i,0)*45ms)}" +
  ".tpf:not(.s1) .tpf-h{opacity:0;translate:0 10px;filter:blur(6px)}" +
  ".tpf-p{transition:opacity .8s var(--ease),translate .9s var(--ease),filter .8s var(--ease);transition-delay:calc(480ms + var(--i,0)*70ms)}" +
  ".tpf:not(.s3) .tpf-p{opacity:0;translate:0 18px;filter:blur(8px);transition-delay:0s}" +
  // top bar
  ".tpf-top{left:0;right:0;top:max(10.8%,112px);transform:translateY(-50%);display:flex;align-items:center;justify-content:space-between;padding:0 11%;font-size:max(15px,2.6cqmin)}" +
  ".tpf-row{display:flex;align-items:center;gap:.55em}" +
  ".tpf-ib{display:grid;place-items:center;width:2.2em;height:2.2em;margin:-.3em;border-radius:50%;transition:transform .35s var(--ease),background-color .25s}" +
  ".tpf-ib:hover{transform:translateY(-2px);background:color-mix(in srgb,currentColor 14%,transparent)}" +
  ".tpf-ib:active{transform:scale(.9)}" +
  ".tpf-up .tpf-ico{transform:rotate(90deg)}" +
  ".tpf-logo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:grid;place-items:center;transition:transform .45s var(--ease)}" +
  ".tpf-logo:hover{transform:translate(-50%,-50%) scale(1.04)}" +
  ".tpf-logo img{height:max(38px,6.4cqmin);width:auto;max-width:none}" +
  ".tpf-mail{display:flex;align-items:center;gap:.6em;font-size:var(--fs);letter-spacing:.01em;padding:.35em .2em;transition:transform .35s var(--ease)}" +
  ".tpf-mail:hover{transform:translateY(-2px)}" +
  ".tpf-mail span{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .4s var(--ease)}" +
  ".tpf-mail:hover span{background-size:100% 1px}" +
  ".tpf-mail .tpf-ico{width:1.4em;height:1.4em}" +
  ".tpf-toast{position:absolute;top:calc(100% + .5em);right:0;font-size:max(11px,1.6cqmin);letter-spacing:.04em;white-space:nowrap;padding:.35em .8em;border-radius:99px;background:var(--tpf-on-sheet);color:var(--color-brand-indigo);opacity:0;transform:translateY(-4px);transition:opacity .25s,transform .35s var(--ease);pointer-events:none}" +
  ".tpf-toast.on{opacity:1;transform:none}" +
  // WhatsApp quick message: a white pill whose submit is the gradient knob
  ".tpf-news{left:50%;top:max(15%,150px);width:max-content;transform:translateX(-50%);display:grid;justify-items:center;gap:max(10px,1.6cqmin);font-size:var(--fs)}" +
  ".tpf-pill{position:relative;display:flex;align-items:center;width:max(280px,42cqmin);height:max(44px,5.8cqmin);padding:0 .35em 0 1.2em;border-radius:99px;background:var(--tpf-on-sheet);color:var(--color-ink);box-shadow:0 10px 30px -12px " +
  SHADE(45) +
  ";transition:box-shadow .3s var(--ease)}" +
  ".tpf-pill:focus-within{box-shadow:0 0 0 3px color-mix(in srgb,var(--tpf-on-sheet) 40%,transparent),0 10px 30px -12px " +
  SHADE(45) +
  "}" +
  ".tpf-pill input{flex:1;min-width:0;height:100%;font-size:max(14px,2cqmin);transition:opacity .3s}" +
  ".tpf-pill input::placeholder{color:var(--color-ink-muted);opacity:1}" +
  ".tpf-knob{display:grid;place-items:center;flex:none;height:calc(100% - .6em);aspect-ratio:1;border-radius:50%;background:var(--gradient-cta);color:var(--color-white);transition:transform .45s cubic-bezier(.5,1.7,.4,1)}" +
  ".tpf-knob:hover{transform:translateX(2px) scale(1.06)}" +
  ".tpf-knob .tpf-ico{width:52%;height:52%}" +
  ".tpf-pill[data-sent=true] input{opacity:0}" +
  ".tpf-sent{position:absolute;left:1.2em;right:3em;top:0;bottom:0;display:flex;align-items:center;gap:.4em;font-size:max(13px,2cqmin);color:var(--color-brand-indigo);pointer-events:none;opacity:0;transition:opacity .4s}" +
  ".tpf-pill[data-sent=true] .tpf-sent{opacity:1}" +
  ".tpf-flank{top:max(22.4%,216px);transform:translate(-50%,-50%);font-size:var(--fs);letter-spacing:.12em;white-space:nowrap;text-transform:uppercase;opacity:.85}" +
  ".tpf-clock{font-variant-numeric:tabular-nums}.tpf-clock i{font-style:normal;animation:tpf-blink 2s steps(1) infinite}" +
  ".tpf-status{left:50%;top:30.6%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:.6em;font-size:max(14px,2.1cqmin);white-space:nowrap;letter-spacing:.01em}" +
  ".tpf-live{position:relative;width:.5em;height:.5em;border-radius:50%;background:var(--color-brand-green)}" +
  ".tpf-live::after{content:'';position:absolute;inset:0;border-radius:50%;border:1.5px solid var(--color-brand-green);animation:tpf-ping 2.2s var(--ease) infinite}" +
  // link columns
  ".tpf-col{top:27.5%;display:grid;gap:max(5px,.9cqmin);font-size:var(--fs)}" +
  ".tpf-col.l{left:14%;justify-items:start}.tpf-col.r{right:14%;justify-items:end;text-align:right}" +
  ".tpf-col h2{all:unset;display:flex;align-items:center;gap:1em;margin-bottom:max(4px,.6cqmin);opacity:.8;font-family:var(--font-heading);letter-spacing:.04em}" +
  ".tpf-col.r h2{flex-direction:row-reverse}" +
  ".tpf-col h2 .tpf-ico{width:1.1em;height:1.1em}" +
  ".tpf-col ul{all:unset;display:grid;gap:max(4px,.7cqmin);justify-items:inherit}" +
  ".tpf-col li{list-style:none}" +
  ".tpf-col li a{display:inline-block;padding:.15em 0;transition:transform .35s var(--ease),opacity .25s}" +
  ".tpf-col.l li a:hover{transform:translateX(4px)}.tpf-col.r li a:hover{transform:translateX(-4px)}" +
  ".tpf-big{margin-top:max(6px,1cqmin);font-family:var(--font-heading);font-weight:600;font-size:max(26px,4.6cqmin);letter-spacing:-.03em;line-height:1;text-decoration:underline;text-decoration-thickness:max(1.5px,.04em);text-underline-offset:.12em;transition:text-underline-offset .35s var(--ease)}" +
  ".tpf .tpf-big:hover{text-underline-offset:.22em}" +
  // pin
  ".tpf-pin{position:absolute;z-index:3;left:50%;top:64%;width:max(46px,9cqmin);height:max(92px,18cqmin);transform:translate(-50%,-100%);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}" +
  ".tpf-pin:focus-visible{outline-offset:6px}" +
  ".tpf-tilt{position:absolute;inset:0;transform-origin:50% 100%;transform:rotate(calc(5deg + var(--tilt,0deg)));transition:transform .7s var(--ease)}" +
  ".tpf-drop,.tpf-body{position:absolute;inset:0;transform-origin:50% 100%}" +
  ".tpf-body{transition:transform .32s var(--ease)}" +
  ".tpf-pin-svg{position:absolute;inset:0;width:100%;height:100%;max-width:none;display:block;overflow:visible}" +
  ".tpf-shadow{position:absolute;right:50%;bottom:-.5%;width:150%;height:24%;transform-origin:100% 50%;transform:rotate(16deg);transition:transform .45s var(--ease),opacity .45s}" +
  ".tpf-shadow::before,.tpf-shadow::after{content:'';position:absolute;top:50%;border-radius:50%;transform:translateY(-50%)}" +
  ".tpf-shadow::before{right:0;width:100%;height:24%;background:linear-gradient(90deg,transparent," +
  SHADE(26) +
  " 60%," +
  SHADE(42) +
  ");filter:blur(2px)}" +
  ".tpf-shadow::after{left:-6%;width:60%;height:100%;background:radial-gradient(closest-side," +
  SHADE(22) +
  ",transparent);filter:blur(3px)}" +
  ".tpf:not(.s2) .tpf-pin{opacity:0;pointer-events:none}" +
  ".tpf.s2 .tpf-drop{animation:tpf-drop .62s cubic-bezier(.5,0,.75,0) both}" +
  ".tpf.s2 .tpf-shadow{animation:tpf-shade .62s cubic-bezier(.5,0,.75,0) both}" +
  ".tpf-pin:hover .tpf-body{transform:translateY(-3%)}" +
  ".tpf-pin:hover .tpf-shadow{transform:rotate(16deg) translateX(-5%) scaleX(1.06)}" +
  ".tpf-pin[data-pin=lift] .tpf-body{transform:translateY(-22%) rotate(-10deg);transition-duration:.3s}" +
  ".tpf-pin[data-pin=lift] .tpf-shadow{transform:rotate(16deg) translateX(-26%) scale(1.25);opacity:.55}" +
  ".tpf-pin[data-pin=stab] .tpf-body{animation:tpf-stab .42s cubic-bezier(.55,0,.8,.2) both}" +
  // printed on the paper
  ".tpf-brand{left:50%;top:67%;width:max-content;transform:translateX(-50%);display:grid;justify-items:stretch}" +
  ".tpf-brand-top{display:flex;align-items:center;justify-content:space-between;gap:1em;padding:0 .2em 0 .5em}" +
  ".tpf-eye{font-size:max(13px,2.1cqmin);letter-spacing:.22em;text-transform:uppercase;font-weight:600;color:var(--color-ink-muted)}" +
  ".tpf-bub{display:inline-flex;align-items:center;gap:.5em;height:1.9em;padding:0 .6em;border-radius:99px;background:color-mix(in srgb,var(--color-brand-indigo) 12%,var(--tpf-paper));color:var(--color-brand-indigo);font-size:max(12px,1.6cqmin);overflow:hidden;transition:padding .45s var(--ease)}" +
  ".tpf-dots{display:flex;gap:.22em}" +
  ".tpf-dots i{width:.38em;height:.38em;border-radius:50%;background:currentColor;opacity:.6;animation:tpf-dot 1.2s ease-in-out infinite}" +
  ".tpf-dots i:nth-child(2){animation-delay:.15s}.tpf-dots i:nth-child(3){animation-delay:.3s}" +
  ".tpf-bub b{font-weight:600;max-width:0;opacity:0;white-space:nowrap;transition:max-width .5s var(--ease),opacity .3s}" +
  ".tpf-bub:hover,.tpf-bub:focus-visible{padding:0 .85em}" +
  ".tpf-bub:hover b,.tpf-bub:focus-visible b{max-width:9em;opacity:1}" +
  ".tpf-word{display:block;overflow:hidden;padding:0 .04em .14em;font-family:var(--font-heading);font-size:max(48px,min(12.4cqmin,15cqw));font-weight:700;letter-spacing:-.05em;line-height:1.02;white-space:nowrap}" +
  ".tpf-word span{display:block;position:relative;background:var(--gradient-brand);-webkit-background-clip:text;background-clip:text;color:transparent;transition:transform 1s var(--ease) .5s}" +
  ".tpf-word span::after{content:'';position:absolute;left:.02em;right:.04em;bottom:-.02em;height:max(2px,.045em);background:var(--gradient-cta);transform-origin:0 50%;transition:transform .9s var(--ease) 1.05s,height .3s var(--ease)}" +
  ".tpf:not(.s3) .tpf-word span{transform:translateY(125%);transition-delay:0s}" +
  ".tpf:not(.s3) .tpf-word span::after{transform:scaleX(0);transition-delay:0s}" +
  ".tpf-word:hover span::after{height:max(4px,.075em)}" +
  ".tpf-side{top:76%;white-space:nowrap;display:grid;justify-items:center;gap:max(10px,1.9cqmin);font-size:max(13px,2.1cqmin);transform:translateX(-50%);text-transform:lowercase}" +
  ".tpf-side .tpf-ico{width:1.35em;height:1.35em;transition:transform .35s var(--ease)}" +
  ".tpf-side:hover .tpf-ico{transform:translateY(-2px) rotate(-8deg)}" +
  ".tpf-side span{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .4s var(--ease)}" +
  ".tpf-side:hover span{background-size:100% 1px}" +
  ".tpf-foot{left:0;right:0;bottom:5%;display:flex;align-items:center;justify-content:space-between;gap:1.5em;padding:0 15%;font-size:max(12px,1.85cqmin)}" +
  ".tpf-credit{position:absolute;left:50%;transform:translateX(-50%);font-size:max(11px,1.4cqmin);letter-spacing:.12em;text-transform:uppercase;color:var(--color-ink-muted);white-space:nowrap}" +
  ".tpf-handle:hover{text-decoration:underline;text-underline-offset:.2em}" +
  // phone column
  "@container (max-width: 620px){" +
  ".tpf-top{padding:0 7%}.tpf-flank,.tpf-mail span{display:none}" +
  ".tpf-news{top:max(16%,150px)}.tpf-pill{width:min(84cqw,340px)}" +
  ".tpf-status{top:max(29%,262px);white-space:normal;text-align:center;width:86cqw;justify-content:center}" +
  ".tpf-col{top:max(36.5%,312px)}.tpf-col.l{left:7%}.tpf-col.r{right:7%}.tpf-col li:nth-child(n+3){display:none}" +
  ".tpf-side{top:86%}.tpf-side.l{left:16%!important}.tpf-side.r{left:84%!important}" +
  ".tpf-foot{padding:0 7%;bottom:3.5%}.tpf-credit{display:none}" +
  "}" +
  "@keyframes tpf-hit{0%{transform:translateY(0)}30%{transform:translateY(2px)}60%{transform:translateY(-.5px)}100%{transform:translateY(0)}}" +
  "@keyframes tpf-drop{0%{transform:translateY(-62cqh) rotate(-28deg) scale(1.5);opacity:0}25%{opacity:1}80%{transform:translateY(0) rotate(3deg) scale(1)}90%{transform:scale(1.04,.95)}100%{transform:none;opacity:1}}" +
  "@keyframes tpf-shade{0%{transform:rotate(16deg) translateX(-60%) scale(2.4);opacity:0}80%{transform:rotate(16deg);opacity:1}100%{transform:rotate(16deg);opacity:1}}" +
  "@keyframes tpf-stab{0%{transform:translateY(-22%) rotate(-10deg)}70%{transform:translateY(1.5%) rotate(1deg)}100%{transform:none}}" +
  "@keyframes tpf-dot{0%,60%,100%{transform:translateY(0);opacity:.55}30%{transform:translateY(-2.5px);opacity:1}}" +
  "@keyframes tpf-blink{0%{opacity:1}50%{opacity:.25}}" +
  "@keyframes tpf-ping{0%{transform:scale(1);opacity:.9}80%,100%{transform:scale(2.6);opacity:0}}" +
  "@media (prefers-reduced-motion: reduce){.tpf *,.tpf *::before,.tpf *::after{animation:none!important;transition-duration:.01s!important;transition-delay:0s!important}}";

export type FooterLink = { label: string; href: string };
export type FooterColumn = {
  title: string;
  links: readonly FooterLink[];
  cta?: FooterLink;
};
export type FooterSocial = {
  icon: "ig" | "tiktok" | "whatsapp";
  label: string;
  href: string;
};

export type TornPosterFooterProps = {
  wordmark: string;
  tagline: string;
  brandName: string;
  logo: { src: string; width: number; height: number; alt: string };
  socials: readonly FooterSocial[];
  /** Copied by the copy button, shown next to it. */
  phone: { display: string; copy: string };
  quickMessage: { label: string; placeholder: string; greeting: string };
  statusLine: string;
  statusHref: string;
  clock: { timeZone: string; label: string };
  columns: readonly FooterColumn[];
  chat: FooterLink;
  sideLinks: readonly { icon: "doc" | "globe"; label: string; href: string }[];
  copyright: string;
  credit: string;
  handle: FooterLink;
  seed?: number;
};

function A({
  href,
  className,
  label,
  children,
  style,
}: {
  href: string;
  className?: string;
  label?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      style={style}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

type Sim = {
  W: number;
  H: number;
  tear: Tear;
  prev: Tear | null;
  from: number[];
  ys: number[];
  mode: "wait" | "intro" | "morph" | "rest";
  t0: number;
  dur: number;
  raf: number;
  px: number;
  py: number;
  lift: number[];
  still: boolean;
  busy: boolean;
  seed: number;
};

function createSim(seed: number): Sim {
  return {
    W: 0,
    H: 0,
    tear: makeTear(seed),
    prev: null,
    from: [],
    ys: [],
    mode: "wait",
    t0: 0,
    dur: 1,
    raf: 0,
    px: -1e4,
    py: -1e4,
    lift: new Array(FLAPS).fill(0),
    still: false,
    busy: false,
    seed,
  };
}

export function TornPosterFooter({
  wordmark,
  tagline,
  brandName,
  logo,
  socials,
  phone,
  quickMessage,
  statusLine,
  statusHref,
  clock,
  columns,
  chat,
  sideLinks,
  copyright,
  credit,
  handle,
  seed = 11,
}: TornPosterFooterProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const rootRef = React.useRef<HTMLElement>(null);
  const svgRef = React.useRef<SVGSVGElement>(null);
  const sheetRef = React.useRef<SVGPathElement>(null);
  const rimRef = React.useRef<SVGPathElement>(null);
  const grainRef = React.useRef<SVGImageElement>(null);
  const flapRefs = React.useRef<(SVGPathElement | null)[]>([]);
  const gradRefs = React.useRef<(SVGLinearGradientElement | null)[]>([]);
  const pinRef = React.useRef<HTMLButtonElement>(null);
  const timers = React.useRef<number[]>([]);
  const sim = React.useRef<Sim | null>(null);
  if (sim.current === null) sim.current = createSim(seed);

  const still = React.useSyncExternalStore(subscribeReduced, getReduced, no);
  const [stage, setStage] = React.useState(0);
  const [hit, setHit] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [pin, setPin] = React.useState<"idle" | "lift" | "stab">("idle");
  const [sent, setSent] = React.useState(false);
  const [message, setMessage] = React.useState("");
  const [toast, setToast] = React.useState("");

  React.useEffect(() => {
    if (sim.current) sim.current.still = still;
  }, [still]);

  const later = React.useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  // ---- drawing ----
  const frame = React.useCallback(function frame(now: number) {
    const s = sim.current;
    if (!s) return;
    s.raf = 0;
    const { W, H, tear } = s;
    if (!W || !H) return;
    let busy = false;
    let ys: number[];
    const open = new Array<number>(FLAPS).fill(1);
    const openOld = new Array<number>(FLAPS).fill(0);
    if (s.mode === "wait") {
      ys = tear.ys.map(() => START);
      open.fill(0);
    } else if (s.mode === "intro") {
      const p = (now - s.t0) / s.dur;
      ys = introYs(tear, Math.min(1, p));
      tear.flaps.forEach(
        (f, k) => (open[k] = flapOpen(tear, f, Math.min(1, p))),
      );
      if (p >= 1) s.mode = "rest";
      else busy = true;
    } else if (s.mode === "morph") {
      const p = (now - s.t0) / s.dur;
      ys = morphYs(s.from, tear, Math.min(1, p));
      open.fill(easeTear((p - 0.5) / 0.5));
      openOld.fill(1 - easeInOut(p / 0.35));
      if (p >= 1) s.mode = "rest";
      else busy = true;
    } else ys = tear.ys;
    s.ys = ys;

    // flaps lift towards a nearby pointer
    tear.flaps.forEach((f, k) => {
      const b = Math.min(ys.length - 1, f.at + f.span);
      const mx = ((XS[f.at]! + XS[b]!) / 2) * W;
      const my = ((ys[f.at]! + ys[b]!) / 2) * H;
      const target = s.still
        ? 0
        : clamp01(
            1 - Math.hypot(s.px - mx, s.py - my) / (0.2 * Math.max(W, 520)),
          );
      s.lift[k] = s.lift[k]! + (target - s.lift[k]!) * 0.14;
      if (Math.abs(target - s.lift[k]!) > 0.003) busy = true;
      open[k] = open[k]! * (1 + 0.32 * s.lift[k]!);
    });

    sheetRef.current?.setAttribute("d", sheetD(ys, W, H, tear.rim));
    rimRef.current?.setAttribute("d", sheetD(ys, W, H));
    const draw = (k: number, f: Flap | undefined, o: number) => {
      const el = flapRefs.current[k];
      const g = gradRefs.current[k];
      if (!el || !g) return;
      if (!f || o < 0.01) return el.setAttribute("d", "");
      const pts = flapPoly(ys, f, W, H, o);
      el.setAttribute("d", polyD(pts));
      const b = Math.min(ys.length - 1, f.at + f.span);
      const tip = pts[f.span + 3]!;
      g.setAttribute("x1", String(((XS[f.at]! + XS[b]!) / 2) * W));
      g.setAttribute("y1", String(((ys[f.at]! + ys[b]!) / 2) * H));
      g.setAttribute("x2", String(tip[0]));
      g.setAttribute("y2", String(tip[1]));
    };
    for (let k = 0; k < FLAPS; k++) {
      draw(k, tear.flaps[k], open[k]!);
      draw(FLAPS + k, s.prev?.flaps[k], openOld[k]!);
    }
    if (busy) s.raf = requestAnimationFrame(frame);
  }, []);

  const kick = React.useCallback(() => {
    const s = sim.current;
    if (s && !s.raf) s.raf = requestAnimationFrame(frame);
  }, [frame]);

  // size
  React.useEffect(() => {
    const el = rootRef.current;
    const s = sim.current;
    if (!el || !s) return;
    const ro = new ResizeObserver(() => {
      s.W = el.clientWidth;
      s.H = el.clientHeight;
      const svg = svgRef.current;
      if (svg) {
        svg.setAttribute("width", String(s.W));
        svg.setAttribute("height", String(s.H));
        svg.setAttribute("viewBox", `0 0 ${s.W} ${s.H}`);
      }
      kick();
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, [kick]);

  // visibility
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e && setVisible(e.isIntersecting),
      { threshold: 0.22 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // paper grain tile, once (written straight to the SVG image)
  React.useEffect(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 160;
    const g = c.getContext("2d");
    if (!g) return;
    const img = g.createImageData(160, 160);
    const r = rng(42);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = r() < 0.5 ? 0 : 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = Math.floor(r() * 40);
    }
    g.putImageData(img, 0, 0);
    grainRef.current?.setAttribute("href", c.toDataURL());
  }, []);

  // the opening: chrome, pin, rip
  React.useEffect(() => {
    const s = sim.current;
    if (!visible || stage > 0 || !s) return;
    if (still) {
      later(() => {
        setStage(3);
        s.mode = "rest";
        kick();
      }, 0);
      return;
    }
    later(() => setStage(1), 0);
    later(() => setStage(2), 640);
    later(() => {
      setHit(true);
      setStage(3);
      s.mode = "intro";
      s.t0 = performance.now();
      s.dur = 1550;
      kick();
    }, 1140);
    later(() => setHit(false), 1480);
  }, [visible, stage, still, kick, later]);

  React.useEffect(() => {
    const list = timers.current;
    return () => list.forEach((id) => window.clearTimeout(id));
  }, []);

  // ---- actions ----
  const onPointerMove = (e: React.PointerEvent) => {
    const el = rootRef.current;
    const s = sim.current;
    if (!el || !s || s.still) return;
    const r = el.getBoundingClientRect();
    s.px = e.clientX - r.left;
    s.py = e.clientY - r.top;
    const tilt = Math.max(-9, Math.min(9, (s.px / r.width - 0.5) * 18));
    pinRef.current?.style.setProperty("--tilt", tilt.toFixed(2) + "deg");
    kick();
  };
  const onPointerLeave = () => {
    const s = sim.current;
    if (!s) return;
    s.px = s.py = -1e4;
    pinRef.current?.style.setProperty("--tilt", "0deg");
    kick();
  };

  const repin = () => {
    const s = sim.current;
    if (!s || s.busy || stage < 3) return;
    const next = s.seed + 1;
    const swap = () => {
      s.seed = next;
      s.prev = s.tear;
      s.from = s.ys.length ? s.ys : s.tear.ys;
      s.tear = makeTear(next);
    };
    if (still) {
      swap();
      s.prev = null;
      s.mode = "rest";
      kick();
      return;
    }
    s.busy = true;
    setPin("lift");
    later(() => {
      swap();
      s.mode = "morph";
      s.t0 = performance.now();
      s.dur = 1150;
      kick();
    }, 300);
    later(() => setPin("stab"), 1280);
    later(() => {
      setPin("idle");
      s.busy = false;
    }, 1720);
  };

  const flash = (msg: string) => {
    setToast(msg);
    later(() => setToast(""), 1800);
  };
  const copyPhone = () => {
    if (navigator.clipboard?.writeText)
      navigator.clipboard.writeText(phone.copy).then(
        () => flash("number copied"),
        () => flash(phone.display),
      );
    else flash(phone.display);
  };
  const toTop = () =>
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = message.trim();
    const href = whatsappLink(
      text ? `${quickMessage.greeting} ${text}` : quickMessage.greeting,
    );
    window.open(href, "_blank", "noopener,noreferrer");
    setSent(true);
    later(() => {
      setSent(false);
      setMessage("");
    }, 2600);
  };

  const vars = {
    height: "max(640px, min(100svh, 900px))",
    "--tpf-paper": "var(--color-surface-muted)",
    "--tpf-on-sheet": "var(--color-white)",
    "--tpf-on-paper": "var(--color-ink)",
    "--tpf-pin": "var(--color-brand-green)",
    "--tpf-rim":
      "color-mix(in srgb, var(--color-white) 88%, var(--color-glow-lavender))",
  } as React.CSSProperties;
  const I = (i: number) => ({ "--i": i }) as React.CSSProperties;
  const cls = [
    "tpf",
    stage >= 1 && "s1",
    stage >= 2 && "s2",
    stage >= 3 && "s3",
    hit && "is-hit",
  ]
    .filter(Boolean)
    .join(" ");
  const flapStop = (pct: number) =>
    `color-mix(in srgb, var(--tpf-paper) ${100 - pct}%, var(--color-slate-800))`;

  return (
    <footer
      ref={rootRef}
      className={cls}
      style={vars}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <style>{CSS}</style>

      <svg ref={svgRef} className="tpf-stage" aria-hidden="true">
        <defs>
          <linearGradient id={uid + "sg"} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "var(--color-glow-deep)" }} />
            <stop
              offset=".55"
              style={{ stopColor: "var(--color-brand-indigo)" }}
            />
            <stop
              offset="1"
              style={{ stopColor: "var(--color-brand-violet)" }}
            />
          </linearGradient>
          <radialGradient id={uid + "glow"} cx=".08" cy="0" r=".7">
            <stop
              offset="0"
              style={{ stopColor: "var(--color-glow-cyan)", stopOpacity: 0.55 }}
            />
            <stop
              offset="1"
              style={{ stopColor: "var(--color-glow-cyan)", stopOpacity: 0 }}
            />
          </radialGradient>
          <radialGradient id={uid + "v"} cx=".5" cy=".78" r=".75">
            <stop
              offset=".45"
              style={{ stopColor: "var(--color-white)", stopOpacity: 0 }}
            />
            <stop
              offset="1"
              style={{
                stopColor: "var(--color-glow-lavender)",
                stopOpacity: 0.35,
              }}
            />
          </radialGradient>
          <linearGradient id={uid + "l"} x1="0" y1="0" x2=".35" y2="1">
            <stop
              offset="0"
              style={{ stopColor: "var(--color-white)", stopOpacity: 0.13 }}
            />
            <stop
              offset=".55"
              style={{ stopColor: "var(--color-white)", stopOpacity: 0 }}
            />
            <stop
              offset="1"
              style={{ stopColor: "var(--color-slate-950)", stopOpacity: 0.14 }}
            />
          </linearGradient>
          <pattern
            id={uid + "g"}
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            <image ref={grainRef} width="160" height="160" />
          </pattern>
          <filter id={uid + "d"} x="-5%" y="-5%" width="110%" height="120%">
            <feDropShadow
              dx="0"
              dy="3"
              stdDeviation="3.5"
              style={{
                floodColor: "var(--color-glow-deep)",
                floodOpacity: 0.32,
              }}
            />
          </filter>
          <filter id={uid + "f"} x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow
              dx="-2"
              dy="4"
              stdDeviation="4"
              style={{
                floodColor: "var(--color-glow-deep)",
                floodOpacity: 0.28,
              }}
            />
          </filter>
          {Array.from({ length: FLAPS * 2 }, (_, k) => (
            <linearGradient
              key={k}
              id={uid + "fg" + k}
              ref={(el) => {
                gradRefs.current[k] = el;
              }}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" style={{ stopColor: flapStop(34) }} />
              <stop offset=".5" style={{ stopColor: flapStop(8) }} />
              <stop offset="1" style={{ stopColor: "var(--color-white)" }} />
            </linearGradient>
          ))}
          <path id={uid + "s"} ref={sheetRef} />
        </defs>
        <rect className="tpf-paper" width="100%" height="100%" />
        <rect
          width="100%"
          height="100%"
          fill={`url(#${uid}v)`}
          style={{ mixBlendMode: "multiply" }}
        />
        <rect width="100%" height="100%" fill={`url(#${uid}g)`} opacity=".3" />
        <g className="tpf-sheet-g" filter={`url(#${uid}d)`}>
          <path ref={rimRef} className="tpf-rim" />
          <use href={`#${uid}s`} fill={`url(#${uid}sg)`} />
        </g>
        <use href={`#${uid}s`} fill={`url(#${uid}glow)`} />
        <use href={`#${uid}s`} fill={`url(#${uid}l)`} />
        <use href={`#${uid}s`} fill={`url(#${uid}g)`} opacity=".45" />
        <g filter={`url(#${uid}f)`}>
          {Array.from({ length: FLAPS * 2 }, (_, k) => (
            <path
              key={k}
              ref={(el) => {
                flapRefs.current[k] = el;
              }}
              fill={`url(#${uid}fg${k})`}
            />
          ))}
        </g>
      </svg>

      {/* ---- on the sheet ---- */}
      <div className="tpf-z tpf-top">
        <div className="tpf-row tpf-h" style={I(0)}>
          <button
            type="button"
            className="tpf-ib tpf-up"
            onClick={toTop}
            aria-label="Back to top"
          >
            <Icon name="chevL" />
          </button>
          <span style={{ width: ".6em" }} />
          {socials.map((l) => (
            <A key={l.label} href={l.href} className="tpf-ib" label={l.label}>
              <Icon name={l.icon} />
            </A>
          ))}
        </div>
        <a href="#home" className="tpf-logo tpf-h" style={I(1)}>
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            sizes="200px"
          />
        </a>
        <div className="tpf-h" style={{ ...I(2), position: "relative" }}>
          <button
            type="button"
            className="tpf-mail"
            onClick={copyPhone}
            aria-label={`Copy our WhatsApp number, ${phone.display}`}
          >
            <span>{phone.display}</span>
            <Icon name="copy" />
          </button>
          <span
            className={"tpf-toast" + (toast ? " on" : "")}
            role="status"
            aria-live="polite"
          >
            {toast}
          </span>
        </div>
      </div>

      <form className="tpf-z tpf-news tpf-h" style={I(3)} onSubmit={submit}>
        <label htmlFor={uid + "m"}>{quickMessage.label}</label>
        <div className="tpf-pill" data-sent={sent}>
          <input
            id={uid + "m"}
            type="text"
            placeholder={quickMessage.placeholder}
            maxLength={300}
            value={message}
            disabled={sent}
            onChange={(e) => setMessage(e.target.value)}
          />
          <span className="tpf-sent" aria-live="polite">
            {sent ? (
              <>
                <Icon name="check" /> opening WhatsApp…
              </>
            ) : null}
          </span>
          <button
            type="submit"
            className="tpf-knob"
            aria-label="Send on WhatsApp (opens WhatsApp)"
            disabled={sent}
          >
            <Icon name={sent ? "check" : "arrow"} />
          </button>
        </div>
      </form>

      <span className="tpf-z tpf-flank tpf-h" style={{ ...I(4), left: "24%" }}>
        {tagline}
      </span>
      <span
        className="tpf-z tpf-flank tpf-h"
        style={{ ...I(4), left: "76%" }}
        title={"Local time, " + clock.timeZone}
      >
        <Clock zone={clock.timeZone} label={clock.label} />
      </span>

      <A href={statusHref} className="tpf-z tpf-status tpf-h" style={I(5)}>
        <i className="tpf-live" aria-hidden="true" />
        <span>{statusLine}</span>
      </A>

      {columns.slice(0, 2).map((c, i) => (
        <nav
          key={c.title}
          className={"tpf-z tpf-col tpf-h " + (i ? "r" : "l")}
          style={I(6 + i)}
          aria-label={c.title}
        >
          <h2>
            {c.title}
            <Icon name="squiggle" />
          </h2>
          <ul>
            {c.links.map((l) => (
              <li key={l.label}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
          {c.cta ? (
            <A href={c.cta.href} className="tpf-big">
              {c.cta.label}
            </A>
          ) : null}
        </nav>
      ))}

      {/* ---- the pin ---- */}
      <button
        ref={pinRef}
        type="button"
        className="tpf-pin"
        data-pin={pin}
        onClick={repin}
        aria-label="Pull the pin to tear a new edge"
      >
        <span className="tpf-shadow" aria-hidden="true" />
        <span className="tpf-tilt">
          <span className="tpf-drop">
            <span className="tpf-body">
              <Pin id={uid + "p"} />
            </span>
          </span>
        </span>
      </button>

      {/* ---- printed on the paper ---- */}
      <div className="tpf-z tpf-brand tpf-ink">
        <div className="tpf-brand-top tpf-p" style={I(0)}>
          <span className="tpf-eye">{tagline}</span>
          <A href={chat.href} className="tpf-bub" label={chat.label}>
            <span className="tpf-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <b>{chat.label}</b>
          </A>
        </div>
        <a
          href="#home"
          className="tpf-word"
          aria-label={`${brandName}, back to top`}
        >
          <span>{wordmark}</span>
        </a>
      </div>

      {sideLinks.slice(0, 2).map((l, i) => (
        <A
          key={l.label}
          href={l.href}
          className={"tpf-z tpf-side tpf-ink tpf-p " + (i ? "r" : "l")}
          style={{ ...I(1 + i), left: i ? "71.5%" : "29.5%" }}
        >
          <span>{l.label}</span>
          <Icon name={l.icon} />
        </A>
      ))}

      <div className="tpf-z tpf-foot tpf-ink">
        <span className="tpf-p" style={I(3)}>
          {copyright}
        </span>
        <span className="tpf-credit tpf-p" style={I(4)}>
          {credit}
        </span>
        <A href={handle.href} className="tpf-handle tpf-p" style={I(5)}>
          {handle.label}
        </A>
      </div>
    </footer>
  );
}
