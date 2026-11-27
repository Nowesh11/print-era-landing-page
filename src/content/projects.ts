import type { ContentStatus } from "./types";

export type ProjectCategoryId =
  "premium-wall-panel" | "home-nature" | "devotional" | "commercial";

/** Section 5: "The projects we have done". Categories from PDF page 5. */
export const projectCategories: readonly {
  id: ProjectCategoryId;
  label: string;
  featured?: boolean;
  badge?: string;
}[] = [
  {
    id: "premium-wall-panel",
    label: "Premium Wall Panel Series",
    featured: true, // "make this block bigger"
    badge: "Hot selling", // "mark as our hot selling product"
  },
  { id: "home-nature", label: "Home & Nature" },
  { id: "devotional", label: "Devotional" },
  { id: "commercial", label: "Commercial" },
];

export type Project = {
  id: string;
  title: string;
  category: ProjectCategoryId;
  image: { src: string; alt: string };
  location?: string;
  status: ContentStatus;
};

export const projectsSection = {
  title: "The projects we have done",
  intro:
    "Real walls we have printed for homes, prayer rooms and businesses. Move along the rail, then open a piece to see it on the client's wall.",
  /** Adapted from the draft site's inspiration note. */
  disclaimer:
    "Photos of finished Print Era jobs. Final artwork, scale and finish are agreed for each project. 3D and frame effects are printed visual effects.",
};

/**
 * PLACEHOLDER: no real project photos supplied yet. The draft site only
 * had design concepts (tiger, Buddha, Thai mural), not completed jobs.
 * Do not label concepts as "projects we have done".
 */
export const projects: readonly Project[] = projectCategories.map((c) => ({
  id: `placeholder-${c.id}`,
  title: `PLACEHOLDER: ${c.label} project`,
  category: c.id,
  image: { src: "", alt: "" },
  status: "placeholder",
}));

/** Brand colour tokens a showcase slide can use for its accent band. */
export type ShowcaseAccent =
  | "brand-sky"
  | "brand-blue"
  | "brand-purple"
  | "brand-green"
  | "glow-cyan"
  | "glow-lavender";

export type ShowcaseProject = {
  id: string;
  /** Thin first title line, e.g. "Seven". */
  title: string;
  /** Heavy second title line, e.g. "Horses". */
  subtitle: string;
  category: ProjectCategoryId;
  /** Where the print sits, as seen in the photo. */
  space: string;
  description: string;
  details: readonly string[];
  /** Square crop of the finished wall (public/images/projects). */
  image: { src: string; alt: string };
  accent: ShowcaseAccent;
  status: ContentStatus;
};

/**
 * Hero showcase: finished jobs from the client's photo folders (Nov 2026).
 * Descriptions only state what the photos show: no locations, client names
 * or figures. Permission to publish each photo still needs a written OK
 * (docs/OPEN-ITEMS.md #4), hence "needs-confirmation".
 */
export const showcaseProjects: readonly ShowcaseProject[] = [
  {
    id: "seven-horses",
    title: "Seven",
    subtitle: "Horses",
    category: "home-nature",
    space: "Living room",
    description:
      "Seven horses at a gallop, with a printed gold frame and water splashing out past its edges. All of it printed straight onto the wall.",
    details: ["Printed 3D frame", "Splash-out effect", "Direct-to-wall UV"],
    image: {
      src: "/images/projects/seven-horses.webp",
      alt: "Mural of seven galloping horses in a printed gold frame, with water splashing out of the frame onto a white living room wall",
    },
    accent: "brand-sky",
    status: "needs-confirmation",
  },
  {
    id: "radha-krishna",
    title: "Radha",
    subtitle: "Krishna",
    category: "devotional",
    space: "Living area",
    description:
      "Radha and Krishna under a moonlit arch, surrounded by flowers, inside a carved wooden frame that is printed too. No nails, no bulky frame.",
    details: ["Printed carved frame", "Fine detail", "Direct-to-wall UV"],
    image: {
      src: "/images/projects/radha-krishna.webp",
      alt: "Wall print of Radha and Krishna seated among flowers beneath a full moon",
    },
    accent: "brand-purple",
    status: "needs-confirmation",
  },
  {
    id: "boss-barber",
    title: "Boss",
    subtitle: "Barber",
    category: "commercial",
    space: "Barbershop",
    description:
      "A gold crest logo and barber tools printed across a shop wall, so the brand greets every customer at full scale.",
    details: ["Brand wall", "Metallic-look print", "Direct-to-wall UV"],
    image: {
      src: "/images/projects/boss-barber.webp",
      alt: "Gold Boss Barber Empire crest with clippers, scissors, brush and comb printed on a barbershop wall",
    },
    accent: "glow-cyan",
    status: "needs-confirmation",
  },
  {
    id: "village-sunset",
    title: "Village",
    subtitle: "Sunset",
    category: "home-nature",
    space: "Feature wall",
    description:
      "A tiled-roof village house among coconut palms and banana leaves, with a garden path in warm evening light.",
    details: ["Scenic mural", "Full-colour print", "Direct-to-wall UV"],
    image: {
      src: "/images/projects/village-sunset.webp",
      alt: "Mural of a village house with a tiled roof among coconut palms and a garden path at sunset",
    },
    accent: "brand-green",
    status: "needs-confirmation",
  },
  {
    id: "ganesha-panel",
    title: "Ganesha",
    subtitle: "Panel",
    category: "premium-wall-panel",
    space: "Stairway wall",
    description:
      "A tall Ganesha panel with a carved-relief look, from the Premium Wall Panel Series, printed floor-to-ceiling beside the stairs.",
    details: ["Premium panel series", "Carved-relief look", "Floor-to-ceiling"],
    image: {
      src: "/images/projects/ganesha-panel.webp",
      alt: "Tall wall panel of Lord Ganesha in an ornate carved style, in orange and gold",
    },
    accent: "brand-blue",
    status: "needs-confirmation",
  },
  {
    id: "blossom-unicorns",
    title: "Blossom",
    subtitle: "Unicorns",
    category: "home-nature",
    space: "Kids room",
    description:
      "A pink blossom tree with two white unicorns, printed above a child's bed. Soft colours that suit a bedroom.",
    details: ["Kids room", "Soft palette", "Direct-to-wall UV"],
    image: {
      src: "/images/projects/blossom-unicorns.webp",
      alt: "Pink cherry blossom tree with two white unicorns printed on a bedroom wall above a bed",
    },
    accent: "glow-lavender",
    status: "needs-confirmation",
  },
];

export type GalleryProject = {
  id: string;
  title: string;
  category: ProjectCategoryId;
  space: string;
  description: string;
  details: readonly string[];
  /** Close crop of the artwork (public/images/gallery). */
  image: { src: string; alt: string };
  /** The same job in the room, 4:5. */
  wallImage: { src: string; alt: string };
  /** Width ÷ height of the artwork crop. */
  aspect: number;
  /** Short wall label, e.g. "Hot selling" for the Premium Wall Panel Series. */
  tag?: string;
  /** Extra hang drop in frame units, so the wall doesn't look ruled. */
  drop?: number;
  status: ContentStatus;
};

/**
 * Projects section (#projects): a picture rail of finished jobs from the
 * client's photo folders (Nov 2026). Text only states what the photos show.
 * Permission to publish still needs a written OK (docs/OPEN-ITEMS.md #4).
 */
export const galleryProjects: readonly GalleryProject[] = [
  {
    id: "ganesha-panel",
    title: "Ganesha Panel",
    category: "premium-wall-panel",
    space: "Stairway wall",
    description:
      "A floor-to-ceiling Ganesha panel with a carved-relief look, printed straight onto the wall beside the stairs.",
    details: [
      "Premium Wall Panel Series",
      "Carved-relief look",
      "Floor to ceiling",
    ],
    image: {
      src: "/images/gallery/ganesha-panel.webp",
      alt: "Tall Ganesha panel in orange and gold with a carved-relief look",
    },
    wallImage: {
      src: "/images/gallery/ganesha-panel-wall.webp",
      alt: "The Ganesha panel on a narrow wall next to a staircase",
    },
    aspect: 0.459,
    tag: "Hot selling",
    status: "needs-confirmation",
  },
  {
    id: "buddha-panel",
    title: "Buddha Panel",
    category: "premium-wall-panel",
    space: "Entrance wall",
    description:
      "A calm Buddha with a red lotus and drifting leaves, in soft stone tones with a sculpted-relief look.",
    details: [
      "Premium Wall Panel Series",
      "Sculpted-relief look",
      "Soft stone tones",
    ],
    image: {
      src: "/images/gallery/buddha-panel.webp",
      alt: "Buddha panel in white stone tones with a red lotus and leaves",
    },
    wallImage: {
      src: "/images/gallery/buddha-panel-wall.webp",
      alt: "The Buddha panel on a white wall above a small altar table",
    },
    aspect: 0.522,
    tag: "Hot selling",
    drop: 0.08,
    status: "needs-confirmation",
  },
  {
    id: "tree-of-life",
    title: "Tree of Life",
    category: "premium-wall-panel",
    space: "Prayer corner",
    description:
      "A golden tree with a serene face in its canopy and a cow and calf at its roots, on a deep black ground.",
    details: [
      "Premium Wall Panel Series",
      "Gold on black",
      "Metallic-look print",
    ],
    image: {
      src: "/images/gallery/tree-of-life.webp",
      alt: "Golden tree of life with a face in the canopy and a cow and calf below, on black",
    },
    wallImage: {
      src: "/images/gallery/tree-of-life-wall.webp",
      alt: "The tree of life panel on a white wall beside a doorway",
    },
    aspect: 0.64,
    tag: "Hot selling",
    drop: -0.02,
    status: "needs-confirmation",
  },
  {
    id: "shiva",
    title: "Shiva",
    category: "devotional",
    space: "Hallway",
    description:
      "Lord Shiva against a blazing cosmic sky, inside an ornate frame that is printed too. No nails, no bulky frame.",
    details: ["Printed frame", "Vivid colour", "Direct-to-wall UV"],
    image: {
      src: "/images/gallery/shiva.webp",
      alt: "Lord Shiva against a fiery blue and orange sky inside a printed ornate frame",
    },
    wallImage: {
      src: "/images/gallery/shiva-wall.webp",
      alt: "The Shiva print on a hallway wall next to two other devotional prints",
    },
    aspect: 0.778,
    drop: 0.1,
    status: "needs-confirmation",
  },
  {
    id: "radha-krishna",
    title: "Radha Krishna",
    category: "devotional",
    space: "Living area",
    description:
      "Radha and Krishna under a moonlit arch, surrounded by flowers, with a carved wooden frame printed around them.",
    details: ["Printed carved frame", "Fine detail", "Direct-to-wall UV"],
    image: {
      src: "/images/gallery/radha-krishna.webp",
      alt: "Radha and Krishna seated among flowers beneath a full moon",
    },
    wallImage: {
      src: "/images/gallery/radha-krishna-wall.webp",
      alt: "The Radha Krishna print above a white piano in a living area",
    },
    aspect: 0.75,
    drop: 0.03,
    status: "needs-confirmation",
  },
  {
    id: "boss-barber",
    title: "Boss Barber",
    category: "commercial",
    space: "Barbershop",
    description:
      "A sharp-suited barber with a striped pole and grooming products, printed life-size across a shop wall.",
    details: ["Brand wall", "Life-size figure", "Direct-to-wall UV"],
    image: {
      src: "/images/gallery/boss-barber.webp",
      alt: "Life-size barber in a cream suit beside a gold and white barber pole",
    },
    wallImage: {
      src: "/images/gallery/boss-barber-wall.webp",
      alt: "The Boss Barber Empire shop wall with the crest, tools and barber figure",
    },
    aspect: 0.589,
    drop: 0.05,
    status: "needs-confirmation",
  },
  {
    id: "mountain-lake",
    title: "Mountain Lake",
    category: "home-nature",
    space: "Living room",
    description:
      "Snow peaks mirrored in a still lake, one of a set of three printed above the sofa in soft morning light.",
    details: ["Set of three", "Scenic print", "Direct-to-wall UV"],
    image: {
      src: "/images/gallery/mountain-lake.webp",
      alt: "Snow-capped mountain reflected in a still lake inside a dark border",
    },
    wallImage: {
      src: "/images/gallery/mountain-lake-wall.webp",
      alt: "Three mountain lake prints on a grey living room wall above a sofa",
    },
    aspect: 0.684,
    drop: -0.03,
    status: "needs-confirmation",
  },
  {
    id: "village-sunset",
    title: "Village Sunset",
    category: "home-nature",
    space: "Feature wall",
    description:
      "A tiled-roof village house among coconut palms and banana leaves, with a garden path in warm evening light.",
    details: ["Scenic mural", "Full-colour print", "Direct-to-wall UV"],
    image: {
      src: "/images/gallery/village-sunset.webp",
      alt: "Village house with a tiled roof among coconut palms at sunset",
    },
    wallImage: {
      src: "/images/gallery/village-sunset-wall.webp",
      alt: "The village mural printed freely across a white wall",
    },
    aspect: 0.75,
    drop: 0.07,
    status: "needs-confirmation",
  },
];
