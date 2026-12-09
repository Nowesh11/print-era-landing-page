import type { Localized } from "@/i18n/locales";

/** Section 6: Printable surfaces. List from PDF page 6, copy amended Dec 2026. */
export const materialsSection = {
  eyebrow: { en: "Ink & surfaces", ms: "Dakwat & permukaan" },
  title: {
    lead: { en: "Printable", ms: "Permukaan" },
    emphasis: { en: "surfaces", ms: "boleh cetak" },
  },
  /** "this page focus abit on ink and surface" (website2.pdf page 6) */
  intro: {
    en: "From painted walls and decorative panels to glass and tile, we print your artwork directly onto the surface in rich colour and fine detail. Our low-odour ink sets under UV light as we print, so your artwork is dry to the touch as soon as we finish.",
    ms: "Dari dinding bercat dan panel hiasan hinggalah kaca dan jubin, karya seni anda dicetak terus pada permukaan dengan warna yang kaya serta butiran yang halus. Dakwat UV kami kurang berbau dan mengeras serta-merta semasa proses cetakan, jadi hasilnya sudah kering sebaik sahaja kerja selesai.",
  },
  stats: {
    surfaces: { en: "Surfaces", ms: "Permukaan" },
    ink: { en: "Ink", ms: "Dakwat" },
    inkValue: {
      en: "Low-odour UV, dry as we finish",
      ms: "UV kurang bau, kering serta-merta",
    },
  },
  note: {
    en: "Swatches are illustrations made from stock photos, showing artwork printed across each surface. Not sure about your wall? Send us a photo and we’ll advise.",
    ms: "Contoh di atas ialah ilustrasi berdasarkan foto stok yang menggambarkan karya seni dicetak pada setiap jenis permukaan. Kurang pasti tentang dinding anda? Hantarkan fotonya kepada kami untuk mendapatkan nasihat.",
  },
  galleryLabel: { en: "Choose a surface", ms: "Pilih permukaan" },
} as const;

/**
 * Swatches for the Materials gallery: a stock surface photo with a stock
 * artwork blended onto part of it (public/images/surfaces/CREDITS.md).
 * The client asked for stock images here, not their project photos.
 */
export const materialSwatches: readonly {
  name: Localized;
  slug: string;
  note: Localized;
}[] = [
  {
    name: { en: "Wood", ms: "Kayu" },
    slug: "wood",
    note: {
      en: "Panels, doors and feature boards",
      ms: "Panel, pintu dan papan hiasan",
    },
  },
  {
    name: { en: "Brick", ms: "Bata" },
    slug: "brick",
    note: {
      en: "Exposed brick and cladding",
      ms: "Bata ekspos dan kemasan pelapis",
    },
  },
  {
    name: { en: "Tile", ms: "Jubin" },
    slug: "tile",
    note: {
      en: "Kitchen, bathroom and shop tiles",
      ms: "Jubin dapur, bilik air dan kedai",
    },
  },
  {
    name: { en: "Fabric", ms: "Fabrik" },
    slug: "fabric",
    note: { en: "Fabric-covered panels", ms: "Panel berbalut fabrik" },
  },
  {
    name: { en: "Plaster", ms: "Plaster" },
    slug: "plaster",
    note: {
      en: "Painted and textured plaster",
      ms: "Dinding plaster bercat dan bertekstur",
    },
  },
  {
    name: { en: "Metal", ms: "Logam" },
    slug: "metal",
    note: {
      en: "Doors, shutters and panels",
      ms: "Pintu, pintu gulung dan panel",
    },
  },
  {
    name: { en: "Canvas", ms: "Kanvas" },
    slug: "canvas",
    note: { en: "Stretched canvas pieces", ms: "Kanvas berbingkai regang" },
  },
  {
    name: { en: "Uneven surfaces", ms: "Permukaan tidak rata" },
    slug: "uneven",
    note: {
      en: "Rough stone and textured walls",
      ms: "Dinding batu kasar dan bertekstur",
    },
  },
  {
    name: { en: "Glass", ms: "Kaca" },
    slug: "glass",
    note: {
      en: "Textured and clear glass",
      ms: "Kaca bercorak dan kaca jernih",
    },
  },
  {
    name: { en: "Leather", ms: "Kulit" },
    slug: "leather",
    note: {
      en: "Leather and faux-leather finishes",
      ms: "Kemasan kulit dan kulit tiruan",
    },
  },
  {
    name: { en: "Concrete", ms: "Konkrit" },
    slug: "concrete",
    note: {
      en: "Bare and polished concrete",
      ms: "Konkrit mentah dan konkrit bergilap",
    },
  },
  {
    name: { en: "Wallpaper", ms: "Kertas dinding" },
    slug: "wallpaper",
    note: {
      en: "Existing wallpapered walls",
      ms: "Dinding yang sudah dilapisi kertas dinding",
    },
  },
];
