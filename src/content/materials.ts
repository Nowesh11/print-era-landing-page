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
    ms: "Daripada dinding bercat dan panel hiasan hingga kaca dan jubin, kami mencetak karya seni anda terus pada permukaan dengan warna yang kaya dan perincian halus. Dakwat kami yang rendah bau mengeras di bawah cahaya UV semasa kami mencetak, jadi karya seni anda kering apabila disentuh sebaik kami selesai.",
  },
  stats: {
    surfaces: { en: "Surfaces", ms: "Permukaan" },
    ink: { en: "Ink", ms: "Dakwat" },
    inkValue: {
      en: "Low-odour UV, dry as we finish",
      ms: "UV rendah bau, kering sebaik siap",
    },
  },
  note: {
    en: "Swatches are illustrations made from stock photos, showing artwork printed across each surface. Not sure about your wall? Send us a photo and we’ll advise.",
    ms: "Contoh ini ialah ilustrasi daripada foto stok, menunjukkan karya seni dicetak pada setiap permukaan. Tidak pasti tentang dinding anda? Hantar foto kepada kami dan kami akan menasihati anda.",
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
      ms: "Panel, pintu dan papan ciri",
    },
  },
  {
    name: { en: "Brick", ms: "Bata" },
    slug: "brick",
    note: {
      en: "Exposed brick and cladding",
      ms: "Bata terdedah dan pelapis",
    },
  },
  {
    name: { en: "Tile", ms: "Jubin" },
    slug: "tile",
    note: {
      en: "Kitchen, bathroom and shop tiles",
      ms: "Jubin dapur, bilik mandi dan kedai",
    },
  },
  {
    name: { en: "Fabric", ms: "Fabrik" },
    slug: "fabric",
    note: { en: "Fabric-covered panels", ms: "Panel bersalut fabrik" },
  },
  {
    name: { en: "Plaster", ms: "Plaster" },
    slug: "plaster",
    note: {
      en: "Painted and textured plaster",
      ms: "Plaster bercat dan bertekstur",
    },
  },
  {
    name: { en: "Metal", ms: "Logam" },
    slug: "metal",
    note: {
      en: "Doors, shutters and panels",
      ms: "Pintu, pengatup dan panel",
    },
  },
  {
    name: { en: "Canvas", ms: "Kanvas" },
    slug: "canvas",
    note: { en: "Stretched canvas pieces", ms: "Kanvas berbingkai" },
  },
  {
    name: { en: "Uneven surfaces", ms: "Permukaan tidak rata" },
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
      ms: "Kaca bertekstur dan jernih",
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
      ms: "Konkrit kasar dan digilap",
    },
  },
  {
    name: { en: "Wallpaper", ms: "Kertas dinding" },
    slug: "wallpaper",
    note: {
      en: "Existing wallpapered walls",
      ms: "Dinding yang sedia berkertas dinding",
    },
  },
];
