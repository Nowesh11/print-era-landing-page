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
    ms: "Mudah dari awal hingga siap",
  },
  title: [
    { en: "Your idea to your wall.", ms: "Dari idea ke dinding anda." },
    { en: "In 3 easy steps.", ms: "Dalam 3 langkah mudah." },
  ],
  intro: {
    en: "We guide you from your first idea through to the final print.",
    ms: "Kami membimbing anda dari idea pertama hinggalah cetakan akhir.",
  },
  cta: {
    label: {
      en: "Let's start with your wall",
      ms: "Mulakan dengan dinding anda",
    },
    href: "#contact",
  },
  steps: [
    {
      n: "01",
      title: {
        en: "Consultation & online site assessment",
        ms: "Konsultasi & penilaian tapak dalam talian",
      },
      body: {
        en: "Send your wall size (width × height), a wall photo, your location and your design idea. We assess your space online and advise you.",
        ms: "Hantarkan saiz dinding (lebar × tinggi), gambar dinding, lokasi dan idea rekaan anda. Kami akan menilai ruang anda secara dalam talian dan memberi nasihat.",
      },
      folder: {
        label: { en: "Consultation", ms: "Konsultasi" },
        art: "sky",
        seed: 4,
        files: [
          {
            name: { en: "What to send us", ms: "Perkara yang perlu dihantar" },
            meta: { en: "Checklist", ms: "Senarai semak" },
            lines: [
              {
                en: "Wall size (width × height)",
                ms: "Ukuran dinding (lebar × tinggi)",
              },
              { en: "A photo of the wall", ms: "Gambar dinding" },
              { en: "Your location", ms: "Lokasi anda" },
              { en: "Your design idea", ms: "Idea rekaan anda" },
            ],
            href: "#contact",
          },
          {
            name: { en: "Measuring the height", ms: "Mengukur ketinggian" },
            meta: photo,
            image: "/images/process/measure-height.webp",
            full: "/images/process/measure-height-full.webp",
            alt: {
              en: "A Print Era team member measuring the height of a white wall with a tape measure",
              ms: "Ahli pasukan Print Era mengukur ketinggian dinding putih dengan pita pengukur",
            },
          },
          {
            name: { en: "Measuring the width", ms: "Mengukur lebar" },
            meta: photo,
            image: "/images/process/measure-width.webp",
            full: "/images/process/measure-width-full.webp",
            alt: {
              en: "A Print Era team member measuring the width of a wall with a tape measure",
              ms: "Ahli pasukan Print Era mengukur lebar dinding dengan pita pengukur",
            },
          },
        ],
      },
    },
    {
      n: "02",
      title: {
        en: "Mockup approval & booking",
        ms: "Kelulusan mockup & tempahan",
      },
      body: {
        en: "Review the design for your space. Once the mockup and quotation are approved, confirm your booking with a deposit.",
        ms: "Semak rekaan untuk ruang anda. Setelah mockup dan sebut harga diluluskan, sahkan tempahan anda dengan membayar deposit.",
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
                ms: "Rekaan untuk ruang anda",
              },
              { en: "Size and finish", ms: "Saiz dan kemasan" },
              {
                en: "Clear quotation to approve",
                ms: "Sebut harga yang jelas untuk diluluskan",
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
                ms: "Deposit mengesahkan tarikh anda",
              },
            ],
          },
          {
            name: {
              en: "Designing your mockup",
              ms: "Mereka bentuk mockup anda",
            },
            meta: photo,
            image: "/images/process/design-mockup.webp",
            full: "/images/process/design-mockup-full.webp",
            alt: {
              en: "A Print Era designer preparing an artwork on a laptop",
              ms: "Pereka Print Era sedang menyediakan karya seni di komputer riba",
            },
          },
        ],
      },
    },
    {
      n: "03",
      title: { en: "Setup & printing", ms: "Pemasangan & cetakan" },
      body: {
        en: "Our team arrives, sets up the equipment and prints the approved artwork directly onto your prepared surface.",
        ms: "Pasukan kami akan tiba, memasang peralatan dan mencetak karya seni yang telah diluluskan terus pada permukaan yang telah disediakan.",
      },
      folder: {
        label: { en: "Setup & printing", ms: "Pemasangan & cetakan" },
        art: "glow",
        seed: 15,
        files: [
          {
            name: { en: "Setting up", ms: "Persediaan" },
            meta: photo,
            image: "/images/process/setup-printer.webp",
            full: "/images/process/setup-printer-full.webp",
            alt: {
              en: "Two Print Era team members setting up the wall printer on site",
              ms: "Dua ahli pasukan Print Era memasang mesin cetak dinding di lokasi",
            },
          },
          {
            name: { en: "Assembling the printer", ms: "Memasang mesin cetak" },
            meta: photo,
            image: "/images/process/assemble.webp",
            full: "/images/process/assemble-full.webp",
            alt: {
              en: "Print Era team members assembling the wall printer's print head",
              ms: "Ahli pasukan Print Era memasang kepala cetak mesin cetak dinding",
            },
          },
          {
            name: { en: "Calibrating", ms: "Kalibrasi" },
            meta: photo,
            image: "/images/process/calibrate.webp",
            full: "/images/process/calibrate-full.webp",
            alt: {
              en: "A Print Era team member calibrating the wall printer beside its ink bottles",
              ms: "Ahli pasukan Print Era membuat kalibrasi mesin cetak dinding di sebelah botol dakwat",
            },
          },
          {
            name: { en: "Printing on the wall", ms: "Mencetak pada dinding" },
            meta: photo,
            image: "/images/process/printing.webp",
            full: "/images/process/printing-full.webp",
            alt: {
              en: "The wall printer printing a flute and peacock feather design onto a white balcony wall",
              ms: "Mesin cetak dinding sedang mencetak rekaan seruling dan bulu merak pada dinding putih balkoni",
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
