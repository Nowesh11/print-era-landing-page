import type { ContentStatus } from "./types";

/** Section 2: Highlights. Copy from PDF page 2, amended Dec 2026. */
export const highlights = {
  status: "confirmed" satisfies ContentStatus,
  eyebrow: { en: "Why Print Era", ms: "Kenapa Print Era" },
  title: {
    lead: {
      en: "Designed for your space,",
      ms: "Direka ikut ruang anda,",
    },
    emphasis: { en: "printed onto it", ms: "dicetak terus di situ" },
  },
  intro: {
    en: "From a family portrait in your living room to a mural across your restaurant wall, Print Era designs artwork to fit your space and prints it directly onto the surface.",
    ms: "Daripada potret keluarga di ruang tamu sampai mural di dinding restoran, Print Era reka artwork yang sesuai dengan ruang anda dan cetak terus di permukaannya.",
  },
  cards: [
    {
      id: "quality",
      title: { en: "Quality Assured", ms: "Kualiti Terjamin" },
      eyebrow: { en: "print resolution", ms: "resolusi cetakan" },
      stat: "2,400 DPI",
      body: {
        en: "Up to 2,400 DPI captures vibrant colour, facial details, fine lettering and intricate patterns.",
        ms: "Sehingga 2,400 DPI, warna terang, wajah jelas, tulisan halus dan corak terperinci semuanya tajam.",
      },
      image: {
        src: "/images/highlights/quality.webp",
        alt: {
          en: "Close-up of a printed artwork: a smiling child's face, sharp down to the eyelashes",
          ms: "Gambar dekat cetakan: wajah kanak-kanak tersenyum, jelas sampai ke bulu mata",
        },
      },
      status: "confirmed" satisfies ContentStatus,
    },
    {
      id: "fast",
      /** "change fast and Easy" (website2.pdf page 5) */
      title: { en: "Fast and Easy", ms: "Cepat dan Mudah" },
      body: {
        en: "Durable prints with direct wall application: no waiting for the finished mural to air dry, no drilling and no dust.",
        ms: "Cetakan tahan lama terus di dinding: tak perlu tunggu mural kering, tak perlu gerudi dan tak berhabuk.",
      },
      image: {
        src: "/images/highlights/fast-easy.webp",
        alt: {
          en: "Three mountain lake prints on a grey living room wall above a corner sofa",
          ms: "Tiga cetakan tasik dan gunung di dinding kelabu ruang tamu, atas sofa",
        },
      },
      status: "confirmed" satisfies ContentStatus,
    },
    {
      id: "options",
      title: { en: "Endless Options", ms: "Banyak Pilihan" },
      eyebrow: { en: "high, any width", ms: "tinggi, lebar ikut suka" },
      stat: "23 ft",
      body: {
        en: "Prints up to 23 ft high and any width, compatible with nearly all surfaces and techniques.",
        ms: "Boleh cetak sampai 23 kaki tinggi dan selebar mana pun, sesuai untuk hampir semua jenis permukaan dan teknik.",
      },
      image: {
        src: "/images/highlights/options.webp",
        alt: {
          en: "A restaurant wall printed edge to edge with one long, wide mural",
          ms: "Dinding restoran yang dicetak penuh dengan satu mural panjang",
        },
      },
      status: "confirmed" satisfies ContentStatus,
    },
  ],
} as const;
