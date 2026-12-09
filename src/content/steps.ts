import type { Localized } from "@/i18n/locales";

/** A file inside a step's glass folder: a photo, or a paper note. */
export type ProcessFile = {
  name: string;
  meta?: string;
  /** Landscape crop shown on the sheet (public/images/process). */
  image?: string;
  /** Uncropped photo for the viewer. */
  full?: string;
  alt?: string;
  /** Text on a paper note. */
  lines?: readonly string[];
  href?: string;
};

type LocalizedFile = {
  name: Localized;
  meta: Localized;
  image?: string;
  full?: string;
  alt?: Localized;
  lines?: readonly Localized[];
  href?: string;
};

const photo: Localized = { en: "Photo", ms: "Gambar" };
const note: Localized = { en: "Note", ms: "Nota" };

/** Section 7: How it works. Copy from PDF page 7 / draft site. */
export const howItWorks = {
  eyebrow: {
    en: "Simple from start to finish",
    ms: "Mudah dari mula sampai siap",
  },
  title: [
    { en: "Your idea to your wall.", ms: "Dari idea ke dinding anda." },
    { en: "In 3 easy steps.", ms: "Dalam 3 langkah mudah." },
  ],
  intro: {
    en: "We guide you from your first idea through to the final print.",
    ms: "Kami bantu anda dari idea pertama sampai cetakan siap.",
  },
  cta: {
    label: {
      en: "Let's start with your wall",
      ms: "Jom mula dengan dinding anda",
    },
    href: "#contact",
  },
  steps: [
    {
      n: "01",
      title: {
        en: "Consultation & online site assessment",
        ms: "Konsultasi & semakan tapak secara online",
      },
      body: {
        en: "Send your wall size (width × height), a wall photo, your location and your design idea. We assess your space online and advise you.",
        ms: "Hantar ukuran dinding (lebar × tinggi), gambar dinding, lokasi dan idea design anda. Kami akan semak ruang anda secara online dan beri nasihat.",
      },
      folder: {
        label: { en: "Consultation", ms: "Konsultasi" },
        art: "sky",
        seed: 4,
        files: [
          {
            name: { en: "What to send us", ms: "Apa yang perlu dihantar" },
            meta: { en: "Checklist", ms: "Senarai semak" },
            lines: [
              {
                en: "Wall size (width × height)",
                ms: "Ukuran dinding (lebar × tinggi)",
              },
              { en: "A photo of the wall", ms: "Gambar dinding" },
              { en: "Your location", ms: "Lokasi anda" },
              { en: "Your design idea", ms: "Idea design anda" },
            ],
            href: "#contact",
          },
          {
            name: { en: "Measuring the height", ms: "Ukur tinggi dinding" },
            meta: photo,
            image: "/images/process/measure-height.webp",
            full: "/images/process/measure-height-full.webp",
            alt: {
              en: "A Print Era team member measuring the height of a white wall with a tape measure",
              ms: "Team Print Era mengukur tinggi dinding putih dengan pita ukur",
            },
          },
          {
            name: { en: "Measuring the width", ms: "Ukur lebar dinding" },
            meta: photo,
            image: "/images/process/measure-width.webp",
            full: "/images/process/measure-width-full.webp",
            alt: {
              en: "A Print Era team member measuring the width of a wall with a tape measure",
              ms: "Team Print Era mengukur lebar dinding dengan pita ukur",
            },
          },
        ],
      },
    },
    {
      n: "02",
      title: {
        en: "Mockup approval & booking",
        ms: "Sahkan mockup & tempahan",
      },
      body: {
        en: "Review the design for your space. Once the mockup and quotation are approved, confirm your booking with a deposit.",
        ms: "Semak design untuk ruang anda. Bila mockup dan sebut harga dah okey, sahkan tempahan dengan bayar deposit.",
      },
      folder: {
        label: { en: "Mockup & booking", ms: "Mockup & tempahan" },
        art: "violet",
        seed: 9,
        files: [
          {
            name: { en: "Quotation", ms: "Sebut harga" },
            meta: note,
            lines: [
              {
                en: "Design for your space",
                ms: "Design untuk ruang anda",
              },
              { en: "Size and finish", ms: "Saiz dan kemasan" },
              {
                en: "Clear quotation to approve",
                ms: "Sebut harga yang jelas",
              },
            ],
          },
          {
            name: { en: "Booking", ms: "Tempahan" },
            meta: note,
            lines: [
              { en: "Mockup approved", ms: "Mockup diluluskan" },
              { en: "Quotation approved", ms: "Sebut harga diluluskan" },
              {
                en: "Deposit confirms your date",
                ms: "Deposit untuk sahkan tarikh",
              },
            ],
          },
          {
            name: {
              en: "Designing your mockup",
              ms: "Kami sediakan mockup anda",
            },
            meta: photo,
            image: "/images/process/design-mockup.webp",
            full: "/images/process/design-mockup-full.webp",
            alt: {
              en: "A Print Era designer preparing an artwork on a laptop",
              ms: "Designer Print Era sedang sediakan artwork di laptop",
            },
          },
        ],
      },
    },
    {
      n: "03",
      title: { en: "Setup & printing", ms: "Pasang mesin & cetak" },
      body: {
        en: "Our team arrives, sets up the equipment and prints the approved artwork directly onto your prepared surface.",
        ms: "Team kami akan datang, pasang mesin dan cetak artwork yang dah diluluskan terus di dinding anda.",
      },
      folder: {
        label: { en: "Setup & printing", ms: "Pasang mesin & cetak" },
        art: "glow",
        seed: 15,
        files: [
          {
            name: { en: "Setting up", ms: "Sediakan peralatan" },
            meta: photo,
            image: "/images/process/setup-printer.webp",
            full: "/images/process/setup-printer-full.webp",
            alt: {
              en: "Two Print Era team members setting up the wall printer on site",
              ms: "Dua orang team Print Era memasang mesin cetak dinding di lokasi",
            },
          },
          {
            name: { en: "Assembling the printer", ms: "Pasang mesin cetak" },
            meta: photo,
            image: "/images/process/assemble.webp",
            full: "/images/process/assemble-full.webp",
            alt: {
              en: "Print Era team members assembling the wall printer's print head",
              ms: "Team Print Era memasang kepala cetak mesin dinding",
            },
          },
          {
            name: { en: "Calibrating", ms: "Kalibrasi mesin" },
            meta: photo,
            image: "/images/process/calibrate.webp",
            full: "/images/process/calibrate-full.webp",
            alt: {
              en: "A Print Era team member calibrating the wall printer beside its ink bottles",
              ms: "Team Print Era membuat kalibrasi mesin cetak dinding di sebelah botol dakwat",
            },
          },
          {
            name: { en: "Printing on the wall", ms: "Cetak di dinding" },
            meta: photo,
            image: "/images/process/printing.webp",
            full: "/images/process/printing-full.webp",
            alt: {
              en: "The wall printer printing a flute and peacock feather design onto a white balcony wall",
              ms: "Mesin sedang mencetak design seruling dan bulu merak di dinding putih balkoni",
            },
          },
        ],
      },
    },
  ],
} as const satisfies {
  steps: readonly {
    folder: { files: readonly LocalizedFile[]; [k: string]: unknown };
    [k: string]: unknown;
  }[];
  [k: string]: unknown;
};

export type LocalizedProcessFile = LocalizedFile;
