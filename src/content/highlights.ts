import type { ContentStatus } from "./types";

/** Section 2: Highlights. Copy from PDF page 2, amended Dec 2026. */
export const highlights = {
  status: "confirmed" satisfies ContentStatus,
  eyebrow: { en: "Why Print Era", ms: "Kenapa Pilih Print Era" },
  title: {
    lead: {
      en: "Designed for your space,",
      ms: "Direka khas untuk ruang anda,",
    },
    emphasis: { en: "printed onto it", ms: "dicetak terus di atasnya" },
  },
  intro: {
    en: "From a family portrait in your living room to a mural across your restaurant wall, Print Era designs artwork to fit your space and prints it directly onto the surface.",
    ms: "Sama ada potret keluarga di ruang tamu atau mural sepanjang dinding restoran, Print Era mereka karya seni yang sepadan dengan ruang anda lalu mencetaknya terus pada permukaan dinding.",
  },
  cards: [
    {
      id: "quality",
      title: { en: "Quality Assured", ms: "Kualiti Terjamin" },
      eyebrow: { en: "print resolution", ms: "resolusi cetakan" },
      stat: "2,400 DPI",
      body: {
        en: "Up to 2,400 DPI captures vibrant colour, facial details, fine lettering and intricate patterns.",
        ms: "Resolusi sehingga 2,400 DPI menghasilkan warna yang terang dan hidup, raut wajah yang jelas, tulisan halus serta corak yang terperinci.",
      },
      image: {
        src: "/images/highlights/quality.webp",
        alt: {
          en: "Close-up of a printed artwork: a smiling child's face, sharp down to the eyelashes",
          ms: "Gambar dekat karya seni yang dicetak: wajah kanak-kanak tersenyum, jelas hingga ke helaian bulu mata",
        },
      },
      status: "confirmed" satisfies ContentStatus,
    },
    {
      id: "fast",
      /** "change fast and Easy" (website2.pdf page 5) */
      title: { en: "Fast and Easy", ms: "Pantas dan Mudah" },
      body: {
        en: "Durable prints with direct wall application: no waiting for the finished mural to air dry, no drilling and no dust.",
        ms: "Cetakan tahan lama yang dicetak terus pada dinding: tiada masa menunggu mural kering, tiada kerja menggerudi dan tiada habuk.",
      },
      image: {
        src: "/images/highlights/fast-easy.webp",
        alt: {
          en: "Three mountain lake prints on a grey living room wall above a corner sofa",
          ms: "Tiga cetakan pemandangan tasik dan gunung pada dinding kelabu ruang tamu, di atas sofa sudut",
        },
      },
      status: "confirmed" satisfies ContentStatus,
    },
    {
      id: "options",
      title: { en: "Endless Options", ms: "Pilihan Tanpa Batasan" },
      eyebrow: { en: "high, any width", ms: "tinggi, lebar tanpa had" },
      stat: "23 ft",
      body: {
        en: "Prints up to 23 ft high and any width, compatible with nearly all surfaces and techniques.",
        ms: "Boleh mencetak setinggi 23 kaki dengan lebar tanpa had, sesuai untuk hampir semua jenis permukaan dan teknik.",
      },
      image: {
        src: "/images/highlights/options.webp",
        alt: {
          en: "A restaurant wall printed edge to edge with one long, wide mural",
          ms: "Dinding restoran yang dicetak dari hujung ke hujung dengan satu mural panjang",
        },
      },
      status: "confirmed" satisfies ContentStatus,
    },
  ],
} as const;
