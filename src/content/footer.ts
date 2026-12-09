import type { Localized } from "@/i18n/locales";

import type { ContentStatus } from "./types";

/** Section 10: Footer (torn-poster footer). Tidied Dec 2026 ("this page too messy"). */
export const footer = {
  status: "confirmed" satisfies ContentStatus,
  /** Printed huge on the paper under the tear. */
  wordmark: "print era.",
  /** WhatsApp quick-message box on the sheet. */
  quickMessage: {
    label: {
      en: "Tell us about your wall, we reply on WhatsApp",
      ms: "Ceritakan tentang dinding anda, kami akan balas melalui WhatsApp",
    },
    placeholder: {
      en: "e.g. 3 m feature wall in Penang",
      ms: "cth. dinding tema 3 m di Pulau Pinang",
    },
    greeting: { en: "Hi Print Era!", ms: "Hai Print Era!" },
    question: { en: "I have a question.", ms: "Saya ingin bertanya." },
  },
  /** Line under the box: facts from src/lib/site.ts. */
  statusLine: {
    en: "Based in Penang · Printing across Malaysia & Singapore",
    ms: "Berpangkalan di Pulau Pinang · Perkhidmatan ke seluruh Malaysia & Singapura",
  },
  columns: [
    {
      title: { en: "explore", ms: "jelajah" },
      links: [
        { label: { en: "About", ms: "Mengenai" }, href: "#about" },
        { label: { en: "Projects", ms: "Projek" }, href: "#projects" },
        {
          label: { en: "How it works", ms: "Cara ia berfungsi" },
          href: "#how-it-works",
        },
      ],
      cta: {
        label: { en: "our work.", ms: "karya kami." },
        href: "#projects",
      },
    },
    {
      title: { en: "say hello", ms: "hubungi kami" },
      links: [
        { label: { en: "Reviews", ms: "Ulasan" }, href: "#reviews" },
        { label: { en: "FAQs", ms: "Soalan lazim" }, href: "#faq" },
        {
          label: { en: "Get a quote", ms: "Minta sebut harga" },
          href: "#contact",
        },
      ],
      /** href filled with the WhatsApp link in the footer component */
      cta: { label: { en: "talk.", ms: "sembang." }, href: "" },
    },
  ],
  chat: { en: "chat with us", ms: "sembang dengan kami" },
  sideLinks: [
    { icon: "doc", label: { en: "faqs", ms: "soalan lazim" }, href: "#faq" },
    {
      icon: "globe",
      label: { en: "penang, my", ms: "pulau pinang, my" },
      href: "#contact",
    },
  ],
  copyright: { en: "© 2026 Print Era", ms: "© 2026 Print Era" },
  credit: {
    en: "printed straight onto the wall",
    ms: "dicetak terus pada dinding",
  },
} as const satisfies { [k: string]: unknown; chat: Localized };
