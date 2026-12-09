"use client";

import { MessageCircle } from "lucide-react";
import * as React from "react";

import { useLocale, useUi } from "@/components/locale-provider";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Floating WhatsApp button. Appears once the hero has scrolled away and hides
 * while the contact section or the footer is on screen (they have their own).
 */
const copy = {
  en: {
    label: "Chat on WhatsApp",
    message: "Hi Print Era! I would like to ask about wall printing.",
  },
  ms: {
    label: "Hubungi kami di WhatsApp",
    message:
      "Hai Print Era! Saya berminat dengan perkhidmatan cetakan dinding anda.",
  },
};

export function WhatsappFab() {
  const ui = useUi();
  const text = copy[useLocale()];
  const [pastHero, setPastHero] = React.useState(false);
  const [covered, setCovered] = React.useState(false);

  React.useEffect(() => {
    const hero = document.getElementById("home");
    const targets = [
      document.getElementById("contact"),
      document.querySelector("footer"),
    ].filter(Boolean) as Element[];
    const seen = new Set<Element>();
    const io1 = new IntersectionObserver(
      ([e]) => e && setPastHero(!e.isIntersecting),
      {
        threshold: 0.1,
      },
    );
    const io2 = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) seen.add(e.target);
          else seen.delete(e.target);
        }
        setCovered(seen.size > 0);
      },
      { threshold: 0.15 },
    );
    if (hero) io1.observe(hero);
    targets.forEach((t) => io2.observe(t));
    return () => {
      io1.disconnect();
      io2.disconnect();
    };
  }, []);

  const shown = pastHero && !covered;
  return (
    <a
      href={whatsappLink(text.message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={!shown}
      tabIndex={shown ? undefined : -1}
      data-testid="whatsapp-fab"
      className={cn(
        "group fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-gradient-cta py-2 pr-5 pl-2 text-sm font-semibold text-white shadow-lifted ring-1 ring-white/40 transition-[opacity,translate] duration-(--duration-slow) ease-glass sm:right-6 sm:bottom-6",
        shown
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <span className="relative grid size-10 place-items-center rounded-full bg-white/15">
        <MessageCircle className="size-5" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="absolute top-0.5 right-0.5 size-2.5 rounded-full bg-brand-green ring-2 ring-brand-indigo"
        />
      </span>
      {text.label}
      <span className="sr-only">{ui.opensWhatsapp}</span>
    </a>
  );
}
