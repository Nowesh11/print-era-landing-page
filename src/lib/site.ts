import type { Locale, Localized } from "@/i18n/locales";

/**
 * Print Era site config: the single source of truth for business details.
 * Facts here come from the client's sample PDF and the current draft site.
 * Anything not yet confirmed by the client is tracked in docs/OPEN-ITEMS.md.
 */

/**
 * Public URL. Set NEXT_PUBLIC_SITE_URL on Vercel once the custom domain is
 * live; until then Vercel's production URL is used, so canonical links,
 * the sitemap and Open Graph never point at localhost.
 */
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const site = {
  name: "Print Era",
  tagline: "A New Age of Printing",
  description: {
    en: "Penang-based UV wall printing specialist. We print murals, 3D-effect art, devotional walls and UV wall panels directly onto walls across Malaysia and Singapore. Rated 5.0 on Google.",
    ms: "Pakar cetakan dinding UV yang berpangkalan di Pulau Pinang. Kami mencetak mural, seni kesan 3D, dinding keagamaan dan panel dinding UV terus pada dinding di seluruh Malaysia dan Singapura. Penilaian 5.0 di Google.",
  } satisfies Localized,
  title: {
    en: "Print Era | UV Wall Printing Specialist in Penang, Malaysia",
    ms: "Print Era | Pakar Cetakan Dinding UV di Pulau Pinang, Malaysia",
  } satisfies Localized,
  keywords: {
    en: [
      "wall printing Penang",
      "UV wall printing Malaysia",
      "direct to wall printing",
      "wall mural printing",
      "3D wall art Malaysia",
      "feature wall Penang",
      "devotional wall art",
      "prayer room wall art",
      "UV wall panel",
      "acrylic printing Malaysia",
      "restaurant mural Malaysia",
      "wall printing Singapore",
      "Print Era",
    ],
    ms: [
      "cetakan dinding Pulau Pinang",
      "cetakan dinding UV Malaysia",
      "cetak terus ke dinding",
      "mural dinding",
      "seni dinding 3D Malaysia",
      "feature wall Pulau Pinang",
      "seni dinding keagamaan",
      "mural bilik sembahyang",
      "cetakan dinding Singapura",
      "panel dinding UV",
      "cetakan akrilik",
      "Print Era",
    ],
  },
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
  /** Google Business Profile, found Dec 2026 (all 10 reviews are 5 stars). */
  google: {
    name: "Wall Printing Malaysia – Print Era",
    mapsUrl: "https://maps.google.com/?cid=7395335610294647736",
    rating: 5,
    reviewCount: 10,
    category: "Digital printing service",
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
  { id: "materials", label: { en: "Materials", ms: "Permukaan" } },
  { id: "reviews", label: { en: "Reviews", ms: "Ulasan" } },
  { id: "projects", label: { en: "Projects", ms: "Projek" } },
  {
    id: "how-it-works",
    label: { en: "How it works", ms: "Proses kerja" },
  },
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
    w: "W",
    h: "H",
  },
  ms: {
    intro: "Hai Print Era! Saya ingin bertanya tentang perkhidmatan cetakan.",
    name: "Nama",
    location: "Lokasi",
    size: "Ukuran dinding",
    space: "Jenis ruang",
    idea: "Idea rekaan",
    noIdea: "Saya memerlukan cadangan daripada pihak anda.",
    photo: "Saya akan melampirkan gambar dinding saya di sini.",
    w: "L",
    h: "T",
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
    `${l.size}: ${details.width} ${l.w} × ${details.height} ${l.h} (${details.unit})`,
    `${l.space}: ${details.space}`,
    `${l.idea}: ${idea}`,
    "",
    l.photo,
  ].join("\n");
}
