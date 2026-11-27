import type { ContentStatus } from "./types";

/** Section 10: Footer (torn-poster footer). */
export const footer = {
  status: "confirmed" satisfies ContentStatus,
  /** Printed huge on the paper under the tear. */
  wordmark: "print era.",
  /** WhatsApp quick-message box on the sheet. */
  quickMessage: {
    label: "Tell us about your wall, we reply on WhatsApp",
    placeholder: "e.g. 3 m feature wall in Penang",
    greeting: "Hi Print Era!",
  },
  /** Line under the box: facts from src/lib/site.ts. */
  statusLine: "Based in Penang · Printing across Malaysia & Singapore",
  clock: { timeZone: "Asia/Kuala_Lumpur", label: "MYT" },
  columns: [
    {
      title: "explore",
      links: [
        { label: "About", href: "#about" },
        { label: "Projects", href: "#projects" },
        { label: "How it works", href: "#how-it-works" },
      ],
      cta: { label: "our work.", href: "#projects" },
    },
    {
      title: "say hello",
      links: [
        { label: "Reviews", href: "#reviews" },
        { label: "FAQs", href: "#faq" },
        { label: "Get a quote", href: "#contact" },
      ],
      /** href filled with the WhatsApp link in the footer component */
      cta: { label: "talk.", href: "" },
    },
  ],
  sideLinks: [
    { icon: "doc", label: "faqs", href: "#faq" },
    { icon: "globe", label: "penang, my", href: "#contact" },
  ],
  copyright: "© 2026 Print Era",
  credit: "printed straight onto the wall",
} as const;
