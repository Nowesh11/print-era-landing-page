import type { ContentStatus } from "./types";

/** Section 2: Highlights. Copy from PDF page 2. */
export const highlights = {
  status: "confirmed" satisfies ContentStatus,
  title: "Malaysia's 1st large-scale wall printing provider",
  intro:
    "From a family portrait in your living room to a mural across your restaurant wall, Print Era designs artwork to fit your space and prints it directly onto the surface.",
  cards: [
    {
      id: "quality",
      title: "Quality Assured",
      eyebrow: "Print resolution",
      stat: "2,400 DPI",
      body: "Up to 2,400 DPI captures vibrant colour, facial details, fine lettering and intricate patterns.",
      image: {
        src: "/images/highlights/quality.webp",
        alt: "Close-up of a printed artwork: a smiling child's face, sharp down to the eyelashes",
      },
      status: "confirmed" satisfies ContentStatus,
    },
    {
      id: "fast",
      title: "Fast and Simple",
      body: "Durable prints with direct wall application: no waiting for the finished mural to air dry, no drilling and no dust.",
      image: {
        src: "/images/highlights/fast.webp",
        alt: "The Print Era printer on its rail, printing a flute and peacock feather design onto a balcony wall",
      },
      status: "confirmed" satisfies ContentStatus,
    },
    {
      id: "options",
      title: "Endless Options",
      /** NEEDS CONFIRMATION: PDF says "23 ft" here and "7 meter" on page 4; draft site said "2.7 m standard". */
      body: "Prints up to 23 ft high and any width, compatible with nearly all surfaces and techniques.",
      image: {
        src: "/images/highlights/options.webp",
        alt: "A restaurant wall printed edge to edge with one long, wide mural",
      },
      status: "needs-confirmation" satisfies ContentStatus,
    },
  ],
} as const;
