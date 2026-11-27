/** Section 6: Printable surfaces. List from PDF page 6. */
export const materialsSection = {
  title: "Printable surfaces",
  intro:
    "Experience our vast range of printing capabilities across numerous surfaces.",
} as const;

export const materials = [
  "Wood",
  "Brick",
  "Tile",
  "Fabric",
  "Plaster",
  "Metal",
  "Canvas",
  "Uneven surfaces",
  "Glass",
  "Leather",
  "Concrete",
  "Wallpaper",
] as const;

export type Material = (typeof materials)[number];

/**
 * Swatches for the Materials gallery. The textures are generated for this
 * site (no stock photos) and show Print Era artwork printed across part of
 * each surface: illustrations, not photos of specific jobs.
 */
export const materialSwatches: readonly {
  name: Material;
  slug: string;
  note: string;
}[] = [
  { name: "Wood", slug: "wood", note: "Panels, doors and feature boards" },
  { name: "Brick", slug: "brick", note: "Exposed brick and cladding" },
  { name: "Tile", slug: "tile", note: "Kitchen, bathroom and shop tiles" },
  { name: "Fabric", slug: "fabric", note: "Fabric-covered panels" },
  { name: "Plaster", slug: "plaster", note: "Painted and textured plaster" },
  { name: "Metal", slug: "metal", note: "Doors, shutters and panels" },
  { name: "Canvas", slug: "canvas", note: "Stretched canvas pieces" },
  {
    name: "Uneven surfaces",
    slug: "uneven",
    note: "Rough stone and textured walls",
  },
  { name: "Glass", slug: "glass", note: "Fluted and clear glass" },
  {
    name: "Leather",
    slug: "leather",
    note: "Leather and faux-leather finishes",
  },
  { name: "Concrete", slug: "concrete", note: "Bare and polished concrete" },
  { name: "Wallpaper", slug: "wallpaper", note: "Existing wallpapered walls" },
];
