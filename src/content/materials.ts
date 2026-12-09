import type { Localized } from "@/i18n/locales";

/** Section 6: Printable surfaces. List from PDF page 6, copy amended Dec 2026. */
export const materialsSection = {
  eyebrow: { en: "Ink & surfaces", ms: "Dakwat & permukaan" },
  title: {
    lead: { en: "Printable", ms: "Permukaan" },
    emphasis: { en: "surfaces", ms: "yang boleh dicetak" },
  },
  /** "this page focus abit on ink and surface" (website2.pdf page 6) */
  intro: {
    en: "From painted walls and decorative panels to glass and tile, we print your artwork directly onto the surface in rich colour and fine detail. Our low-odour ink sets under UV light as we print, so your artwork is dry to the touch as soon as we finish.",
    ms: "Dinding bercat, panel hiasan, kaca, jubin dan banyak lagi, kami cetak artwork anda terus pada permukaannya dengan warna yang cantik dan detail yang halus. Dakwat UV kami tak berbau kuat dan terus kering masa dicetak, jadi bila siap boleh terus sentuh.",
  },
  stats: {
    surfaces: { en: "Surfaces", ms: "Permukaan" },
    ink: { en: "Ink", ms: "Dakwat" },
    inkValue: {
      en: "Low-odour UV, dry as we finish",
      ms: "UV, kurang bau, terus kering",
    },
  },
  note: {
    en: "Swatches are illustrations made from stock photos, showing artwork printed across each surface. Not sure about your wall? Send us a photo and we’ll advise.",
    ms: "Contoh ini ilustrasi daripada foto stok, untuk tunjuk rupa artwork yang dicetak pada setiap permukaan. Tak pasti dinding anda sesuai? Hantar gambar, kami akan bagi nasihat.",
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
    name: { en: "Brick", ms: "Batu bata" },
    slug: "brick",
    note: {
      en: "Exposed brick and cladding",
      ms: "Dinding bata dan cladding",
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
    name: { en: "Fabric", ms: "Kain" },
    slug: "fabric",
    note: { en: "Fabric-covered panels", ms: "Panel berbalut kain" },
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
    name: { en: "Metal", ms: "Besi" },
    slug: "metal",
    note: {
      en: "Doors, shutters and panels",
      ms: "Pintu, roller shutter dan panel",
    },
  },
  {
    name: { en: "Canvas", ms: "Kanvas" },
    slug: "canvas",
    note: { en: "Stretched canvas pieces", ms: "Kanvas berbingkai" },
  },
  {
    name: { en: "Uneven surfaces", ms: "Permukaan tak rata" },
    slug: "uneven",
    note: {
      en: "Rough stone and textured walls",
      ms: "Batu kasar dan dinding bertekstur",
    },
  },
  {
    name: { en: "Glass", ms: "Kaca" },
    slug: "glass",
    note: {
      en: "Textured and clear glass",
      ms: "Kaca bercorak dan kaca lut sinar",
    },
  },
  {
    name: { en: "Leather", ms: "Kulit" },
    slug: "leather",
    note: {
      en: "Leather and faux-leather finishes",
      ms: "Kulit asli dan kulit tiruan",
    },
  },
  {
    name: { en: "Concrete", ms: "Simen" },
    slug: "concrete",
    note: {
      en: "Bare and polished concrete",
      ms: "Simen kasar dan simen licin",
    },
  },
  {
    name: { en: "Wallpaper", ms: "Wallpaper" },
    slug: "wallpaper",
    note: {
      en: "Existing wallpapered walls",
      ms: "Dinding yang dah ada wallpaper",
    },
  },
];
