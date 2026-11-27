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
  /** From the draft site's inspiration section. */
  disclaimer:
    "Design inspiration and visual concepts shown. Final artwork, scale and finish are agreed for each project. 3D effects are printed visual effects.",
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
