import type { Locale, Localized } from "@/i18n/locales";

/**
 * Print Era site config: the single source of truth for business details.
 * Facts here come from the client's sample PDF and the current draft site.
 * Anything not yet confirmed by the client is tracked in docs/OPEN-ITEMS.md.
 */

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const site = {
  name: "Print Era",
  tagline: "A New Age of Printing",
  description: {
    en: "Direct-to-wall UV printing for homes and businesses in Malaysia and Singapore. Based in Penang.",
    ms: "Cetakan UV terus ke dinding untuk kediaman dan perniagaan di Malaysia dan Singapura. Berpangkalan di Pulau Pinang.",
  } satisfies Localized,
  title: {
    en: "Print Era | UV wall printing specialist in Malaysia & Singapore",
    ms: "Print Era | Pakar cetakan dinding UV di Malaysia & Singapura",
  } satisfies Localized,
  url: siteUrl,
  whatsapp: {
    /** E.164 digits only, used to build wa.me links */
    number: "60173066563",
    /** How the number is shown to people */
    display: "+60 17-306 6563",
  },
  social: {
    handle: "@print.era.my",
    instagram: "https://www.instagram.com/print.era.my/",
    tiktok: "https://www.tiktok.com/@print.era.my",
  },
  location: {
    city: "Penang",
    country: "Malaysia",
    label: "Penang, Malaysia",
  },
  serviceArea: ["Malaysia", "Singapore"],
} as const;

/** Section anchors, in page order (client's arrangement, Dec 2026). */
export const navLinks = [
  { id: "home", label: { en: "Home", ms: "Utama" } },
  { id: "about", label: { en: "About", ms: "Tentang" } },
  { id: "materials", label: { en: "Materials", ms: "Bahan" } },
  { id: "reviews", label: { en: "Reviews", ms: "Ulasan" } },
  { id: "projects", label: { en: "Projects", ms: "Projek" } },
  { id: "how-it-works", label: { en: "How it works", ms: "Cara kerja" } },
  { id: "contact", label: { en: "Contact", ms: "Hubungi" } },
  { id: "faq", label: { en: "FAQs", ms: "Soalan lazim" } },
] as const satisfies readonly { id: string; label: Localized }[];

export type SectionId = (typeof navLinks)[number]["id"];

/** `#services` is kept as an alias of `#projects` for old links. */
export const sectionAliases = { services: "projects" } as const;

/** Build a wa.me link, optionally with a prefilled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsapp.number}`;
  const text = message?.trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export type MeasurementUnit = "Feet" | "Inches" | "Centimetres" | "Metres";

export type EnquiryDetails = {
  name: string;
  location: string;
  width: string | number;
  height: string | number;
  unit: string;
  space: string;
  idea?: string;
};

const enquiryLabels: Record<Locale, Record<string, string>> = {
  en: {
    intro: "Hi Print Era! I would like to enquire about printing.",
    name: "Name",
    location: "Location",
    size: "Wall size",
    space: "Space",
    idea: "Design idea",
    noIdea: "I would like your advice.",
    photo: "I will attach my wall photo here.",
  },
  ms: {
    intro: "Hai Print Era! Saya ingin bertanya tentang cetakan.",
    name: "Nama",
    location: "Lokasi",
    size: "Saiz dinding",
    space: "Ruang",
    idea: "Idea reka bentuk",
    noIdea: "Saya ingin mendapatkan nasihat anda.",
    photo: "Saya akan lampirkan foto dinding saya di sini.",
  },
};

/**
 * The consultation form message. Same wording as the draft site's form,
 * so the client receives enquiries in the format they already know.
 */
export function buildEnquiryMessage(
  details: EnquiryDetails,
  locale: Locale = "en",
): string {
  const l = enquiryLabels[locale];
  const idea = details.idea?.trim() || l.noIdea;
  return [
    l.intro,
    "",
    `${l.name}: ${details.name}`,
    `${l.location}: ${details.location}`,
    `${l.size}: ${details.width} W × ${details.height} H (${details.unit})`,
    `${l.space}: ${details.space}`,
    `${l.idea}: ${idea}`,
    "",
    l.photo,
  ].join("\n");
}
