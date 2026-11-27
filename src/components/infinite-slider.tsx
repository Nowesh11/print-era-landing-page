"use client";

/*
 * Infinite Slider: a seamless marquee of its children, vertical or
 * horizontal. Driven by the Web Animations API, so hovering can slow it with
 * playbackRate (no jump), and `paused` stops it cleanly. Under reduced motion
 * it doesn't move and shows a single copy. The duplicate copy is hidden from
 * assistive tech and keyboard.
 */

import * as React from "react";

import { cn } from "@/lib/utils";

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const no = () => false;

export function InfiniteSlider({
  children,
  direction = "horizontal",
  speed = 30,
  speedOnHover,
  gap = 24,
  reverse = false,
  paused = false,
  className,
}: {
  children: React.ReactNode;
  direction?: "horizontal" | "vertical";
  /** Pixels per second. */
  speed?: number;
  speedOnHover?: number;
  gap?: number;
  reverse?: boolean;
  paused?: boolean;
  className?: string;
}) {
  const vertical = direction === "vertical";
  const trackRef = React.useRef<HTMLDivElement>(null);
  const copyRef = React.useRef<HTMLDivElement>(null);
  const animRef = React.useRef<Animation | null>(null);
  const [size, setSize] = React.useState(0);
  const reduced = React.useSyncExternalStore(subscribeReduced, getReduced, no);

  React.useEffect(() => {
    const el = copyRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const box = entry.contentRect;
      setSize(Math.round(vertical ? box.height : box.width));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [vertical]);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track || !size || reduced) return;
    const distance = size + gap;
    const axis = vertical ? "translateY" : "translateX";
    const frames = [
      { transform: `${axis}(0px)` },
      { transform: `${axis}(${-distance}px)` },
    ];
    const anim = track.animate(reverse ? [...frames].reverse() : frames, {
      duration: (distance / speed) * 1000,
      iterations: Infinity,
      easing: "linear",
    });
    animRef.current = anim;
    return () => {
      anim.cancel();
      animRef.current = null;
    };
  }, [size, gap, speed, vertical, reverse, reduced]);

  React.useEffect(() => {
    const anim = animRef.current;
    if (!anim) return;
    if (paused) anim.pause();
    else anim.play();
  }, [paused, size, reduced]);

  const setRate = (rate: number) => {
    const anim = animRef.current;
    if (anim) anim.updatePlaybackRate(rate);
  };

  const flex = vertical ? "flex-col" : "flex-row";
  return (
    <div
      className={cn("overflow-hidden", className)}
      onPointerEnter={() => speedOnHover && setRate(speedOnHover / speed)}
      onPointerLeave={() => setRate(1)}
    >
      <div
        ref={trackRef}
        className={cn("flex w-full will-change-transform", flex)}
        style={{ gap }}
      >
        <div ref={copyRef} className={cn("flex", flex)} style={{ gap }}>
          {children}
        </div>
        {!reduced && (
          <div
            aria-hidden="true"
            inert
            className={cn("flex", flex)}
            style={{ gap }}
          >
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
