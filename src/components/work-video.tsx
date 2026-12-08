"use client";

import { Pause, Play } from "lucide-react";
import * as React from "react";

import { useUi } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const no = () => false;

/**
 * The client's showreel (no sound). It loads only when it scrolls into view,
 * plays muted on a loop while on screen, and always has a pause button
 * (WCAG 2.2.2). Under reduced motion it waits for the visitor to press play.
 */
export function WorkVideo({
  label,
  poster,
  sources,
  className,
}: {
  /** Accessible description of what the video shows. */
  label: string;
  poster: string;
  /** Smallest first; `media` picks the phone file. */
  sources: readonly { src: string; media?: string }[];
  className?: string;
}) {
  const ui = useUi();
  const ref = React.useRef<HTMLVideoElement>(null);
  const reduced = React.useSyncExternalStore(subscribeReduced, getReduced, no);
  const [userPaused, setUserPaused] = React.useState<boolean | null>(null);
  const [inView, setInView] = React.useState(false);
  const [near, setNear] = React.useState(false);
  const wantPlay = userPaused === null ? !reduced : !userPaused;

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e) return;
        setInView(e.isIntersecting);
        if (e.isIntersecting) setNear(true);
      },
      { rootMargin: "200px 0px", threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The <source> tags arrive with `near`; load them once.
  const loaded = React.useRef(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !near) return;
    if (!loaded.current) {
      loaded.current = true;
      el.load();
    }
    if (wantPlay && inView) el.play().catch(() => {});
    else el.pause();
  }, [wantPlay, inView, near]);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-card-lg bg-slate-950 shadow-lifted ring-1 ring-white/60",
        className,
      )}
    >
      <video
        ref={ref}
        aria-label={label}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        className="aspect-video w-full object-cover"
      >
        {near &&
          sources.map((s) => (
            <source key={s.src} src={s.src} media={s.media} type="video/mp4" />
          ))}
      </video>
      <button
        type="button"
        onClick={() => setUserPaused(wantPlay)}
        aria-label={wantPlay ? ui.video.pause : ui.video.play}
        className="glass-pill absolute right-3 bottom-3 grid size-11 place-items-center text-ink"
      >
        {wantPlay ? (
          <Pause className="size-4" aria-hidden="true" />
        ) : (
          <Play className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
