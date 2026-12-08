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
    lead: { en: "A New Way to Experience", ms: "Cara Baharu Menikmati" },
    emphasis: { en: "Your Walls", ms: "Dinding Anda" },
  },
  ctas: {
    primary: {
      label: { en: "Create my wall", ms: "Cipta dinding saya" },
      href: "#contact",
    },
    secondary: {
      label: { en: "Explore designs", ms: "Terokai reka bentuk" },
      href: "#projects",
    },
  },
  tagline: {
    lead: {
      en: "Goodbye Boring Walls,",
      ms: "Selamat Tinggal Dinding Kosong,",
    },
    emphasis: [
      { en: "Hello Bold", ms: "Hai Reka Bentuk" },
      { en: "Designs", ms: "Berani" },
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
      ms: "Visi Anda, Dicetak",
    },
    emphasis: {
      en: "Directly on Your Wall",
      ms: "Terus pada Dinding Anda",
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
      ms: ", yang menghasilkan dinding ciri tersuai untuk kediaman dan perniagaan di seluruh Malaysia dan Singapura. Kami mencetak karya seni terus pada dinding anda dan menawarkan panel hiasan yang menambah tekstur serta kedalaman. Latar belakang reka bentuk dalaman kami membimbing setiap pilihan, daripada skala mural hingga cara panel menangkap cahaya.",
    },
  },
} as const;
