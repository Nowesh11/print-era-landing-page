import type { Localized } from "@/i18n/locales";

import type { ContentStatus } from "./types";

/** Section 1: Home / hero. Copy from PDF page 1, amended Dec 2026 (website2.pdf). */
export const hero = {
  status: "confirmed" satisfies ContentStatus,
  /** "add uv wall printing specialist text anywhere" */
  badge: {
    en: "UV wall printing specialist · Malaysia & Singapore",
    ms: "Pakar cetakan dinding UV · Malaysia & Singapura",
  } satisfies Localized,
  headline: {
    lead: { en: "A New Way to Experience", ms: "Wajah Baharu untuk" },
    emphasis: { en: "Your Walls", ms: "Dinding Anda" },
  },
  ctas: {
    primary: {
      label: { en: "Create my wall", ms: "Reka dinding saya" },
      href: "#contact",
    },
    secondary: {
      label: { en: "Explore designs", ms: "Lihat koleksi rekaan" },
      href: "#projects",
    },
  },
  tagline: {
    lead: {
      en: "Goodbye Boring Walls,",
      ms: "Selamat Tinggal Dinding Hambar,",
    },
    emphasis: [
      { en: "Hello Bold", ms: "Selamat Datang" },
      { en: "Designs", ms: "Rekaan Berani" },
    ],
  },
  video: {
    /** PLACEHOLDER: files not supplied yet. See public/videos/README.md. */
    status: "placeholder" satisfies ContentStatus,
    mp4: "/videos/hero.mp4",
    webm: "/videos/hero.webm",
    poster: "/videos/hero-poster.jpg",
  },
} as const;

/**
 * The intro under the hero, replacing the old hero paragraph
 * ("Your Vision, Printed Directly on Your Wall", website2.pdf page 1).
 * `highlight` is set in bold inside `body`.
 */
export const intro = {
  status: "confirmed" satisfies ContentStatus,
  title: {
    lead: {
      en: "Your Vision, Printed",
      ms: "Impian Anda, Dicetak",
    },
    emphasis: {
      en: "Directly on Your Wall",
      ms: "Terus pada Dinding",
    },
  },
  body: {
    before: { en: "Print Era is ", ms: "Print Era ialah " },
    highlight: {
      en: "Malaysia’s trusted wall printing specialist",
      ms: "pakar cetakan dinding pilihan ramai di Malaysia",
    },
    after: {
      en: ", creating custom feature walls for homes and businesses across Malaysia and Singapore. We print artwork directly onto your walls and offer decorative panels that add texture and depth. Our interior design background guides every choice, from the scale of a mural to the way a panel catches the light.",
      ms: " yang menghasilkan dinding tema mengikut citarasa untuk kediaman dan premis perniagaan di seluruh Malaysia dan Singapura. Karya seni dicetak terus pada dinding, manakala panel hiasan kami memberikan tekstur dan dimensi tambahan pada ruang. Berbekalkan pengalaman dalam reka bentuk dalaman, setiap keputusan kami teliti, daripada saiz mural hinggalah cara panel memantulkan cahaya.",
    },
  },
} as const;
