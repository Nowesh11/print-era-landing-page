import type { Localized } from "@/i18n/locales";

import type { ContentStatus } from "./types";

/** Section 1: Home / hero. Copy from PDF page 1, amended Dec 2026 (website2.pdf). */
export const hero = {
  status: "confirmed" satisfies ContentStatus,
  /** Client wording, Dec 2026: "Introducing Malaysia 1st Large-Scale UV Wall Printing provider" */
  badge: {
    en: "Introducing Malaysia’s 1st large-scale UV wall printing provider",
    ms: "Memperkenalkan penyedia cetakan dinding UV berskala besar yang pertama di Malaysia",
  } satisfies Localized,
  headline: {
    lead: { en: "A New Way to Experience", ms: "Cara Baharu Menikmati" },
    emphasis: { en: "Your Walls", ms: "Dinding Anda" },
  },
  ctas: {
    primary: {
      label: { en: "Create my wall", ms: "Reka dinding saya" },
      href: "#contact",
    },
    secondary: {
      label: { en: "Explore designs", ms: "Lihat rekaan" },
      href: "#projects",
    },
  },
  /** Plain line under the CTAs (replaced "Goodbye Boring Walls, Hello Bold Designs", Dec 2026). */
  tagline: {
    en: "UV wall printing specialist · Malaysia & Singapore",
    ms: "Pakar cetakan dinding UV · Malaysia & Singapura",
  } satisfies Localized,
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
      ms: "Idea Anda, Dicetak",
    },
    emphasis: {
      en: "Directly on Your Wall",
      ms: "Terus di Dinding Anda",
    },
  },
  body: {
    before: { en: "Print Era is ", ms: "Print Era ialah " },
    highlight: {
      en: "Malaysia’s trusted wall printing specialist",
      ms: "pakar cetakan dinding yang dipercayai di Malaysia",
    },
    after: {
      en: ", creating custom feature walls for homes and businesses across Malaysia and Singapore. We print artwork directly onto your walls and offer decorative panels that add texture and depth. Our interior design background guides every choice, from the scale of a mural to the way a panel catches the light.",
      ms: ". Kami menghasilkan feature wall yang direka khas untuk kediaman dan premis perniagaan di seluruh Malaysia dan Singapura. Karya seni dicetak terus pada dinding anda, dan kami turut menawarkan panel hiasan yang menambah tekstur serta dimensi. Berbekalkan latar belakang dalam reka bentuk dalaman, setiap pilihan kami dibuat dengan teliti, daripada skala mural hinggalah cara panel menangkap cahaya.",
    },
  },
} as const;
