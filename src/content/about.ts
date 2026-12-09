import type { Localized } from "@/i18n/locales";

import type { ContentStatus } from "./types";

/** Section 3: About. Copy from PDF page 3, amended Dec 2026 (website2.pdf). */
export const about = {
  status: "confirmed" satisfies ContentStatus,
  eyebrow: { en: "About Print Era", ms: "Tentang Print Era" },
  title: {
    lead: { en: "Innovative prints that", ms: "Cetakan moden yang" },
    emphasis: { en: "bring walls to life", ms: "buat dinding lebih hidup" },
  },
  paragraphs: [
    {
      en: "At Print Era, we're bringing a new way to experience art to Malaysia. Through direct-to-wall UV printing, the wall itself becomes the canvas. A detail drawn from local heritage can stretch across an entire room, giving people a fresh way to see a place they've known for years.",
      ms: "Print Era bawa cara baru untuk nikmati seni di Malaysia. Dengan cetakan UV terus ke dinding, dinding anda sendiri jadi kanvas. Motif warisan tempatan boleh dicetak memenuhi satu ruang, jadi tempat yang anda dah biasa tengok bertahun-tahun pun nampak lain terus.",
    },
    {
      en: "We design each piece around the space and the people who share it, so the finished wall tells a story that belongs there.",
      ms: "Setiap design kami buat ikut ruang dan orang yang tinggal di situ, supaya dinding yang siap nanti betul-betul ada cerita dan sesuai dengan tempatnya.",
    },
  ],
  /** Printer features ("add more info", website2.pdf page 5). */
  featuresTitle: {
    en: "What our printer does",
    ms: "Apa yang mesin kami boleh buat",
  },
  features: [
    {
      id: "seamless",
      title: { en: "Seamless printing", ms: "Cetakan tanpa sambungan" },
      body: {
        en: "One continuous print across the wall, with no joins or seams.",
        ms: "Satu cetakan penuh di sepanjang dinding, tak ada sambungan atau garisan.",
      },
    },
    {
      id: "resolution",
      title: { en: "High resolution", ms: "Resolusi tinggi" },
      body: {
        en: "Up to 2,400 DPI for sharp faces, lettering and fine patterns.",
        ms: "Sehingga 2,400 DPI, jadi wajah, tulisan dan corak halus semuanya jelas.",
      },
    },
    {
      id: "uv",
      title: { en: "UV curing", ms: "Kering dengan cahaya UV" },
      body: {
        en: "The ink sets under UV light as we print, so it is dry to the touch when we finish.",
        ms: "Dakwat terus kering dengan cahaya UV masa kami cetak, jadi bila siap boleh terus sentuh.",
      },
    },
    {
      id: "waterproof",
      title: {
        en: "Waterproof & fade-resistant",
        ms: "Kalis air & warna tak pudar",
      },
      body: {
        en: "Cured UV ink stands up to water and keeps its colour.",
        ms: "Dakwat UV yang dah kering tahan air dan warnanya kekal cantik.",
      },
    },
    {
      id: "laser",
      title: { en: "Laser alignment", ms: "Laser untuk ketepatan" },
      body: {
        en: "Lasers line the printer up with your wall for accurate placement.",
        ms: "Laser bantu luruskan mesin dengan dinding anda supaya kedudukan cetakan tepat.",
      },
    },
    {
      id: "indoor-outdoor",
      title: { en: "Indoor & outdoor use", ms: "Dalam & luar rumah" },
      body: {
        en: "Suitable for walls inside your home or business, and outside.",
        ms: "Sesuai untuk dinding di dalam atau di luar, sama ada rumah atau kedai.",
      },
    },
  ],
  /** The client's showreel (copy_….MOV, Dec 2026), re-encoded for the web without sound. */
  video: {
    eyebrow: { en: "See us at work", ms: "Tengok kami bekerja" },
    title: {
      lead: { en: "From screen", ms: "Dari skrin" },
      emphasis: { en: "to wall", ms: "ke dinding" },
    },
    body: {
      en: "The Porsche 911 GT3 RS poster going onto the wall, our team designing and setting up the printer, and finished walls such as the Golden Buddha & Peacocks.",
      ms: "Poster Porsche 911 GT3 RS sedang dicetak, team kami buat design dan pasang mesin, dan dinding yang dah siap seperti Buddha Emas & Merak.",
    },
    label: {
      en: "Print Era showreel: the wall printer printing a Porsche 911 GT3 RS poster, the design on a laptop, the team setting up and smiling, and finished walls including the Golden Buddha & Peacocks and a devotional family mural. No sound.",
      ms: "Video Print Era: mesin cetak dinding sedang cetak poster Porsche 911 GT3 RS, design di laptop, team kami pasang mesin sambil senyum, dan dinding yang dah siap termasuk Buddha Emas & Merak serta mural keagamaan keluarga. Tanpa bunyi.",
    },
    poster: "/videos/print-era-at-work-poster.jpg",
    sources: [
      { src: "/videos/print-era-at-work-720.mp4", media: "(max-width: 767px)" },
      { src: "/videos/print-era-at-work-1080.mp4" },
    ],
    /** For VideoObject structured data. */
    durationIso: "PT19S",
    uploadDate: "2026-12-08T00:00:00+08:00",
  },
  servicesEyebrow: { en: "What we print", ms: "Apa yang kami cetak" },
  /** "add 1 more: uv wall panel series" (website2.pdf page 10) */
  servicesTitle: {
    en: "Five kinds of wall we print",
    ms: "Lima jenis dinding yang kami buat",
  },
  /** Service cards from the draft site ("What we do"). */
  services: [
    {
      tag: { en: "01 — Personal", ms: "01 — Peribadi" },
      title: {
        en: "Home & feature walls",
        ms: "Dinding rumah & feature wall",
      },
      body: {
        en: "Nature, statement art and meaningful family portraits, tailored to the heart of your home.",
        ms: "Pemandangan alam, seni yang menonjol dan potret keluarga yang bermakna, khas untuk rumah anda.",
      },
      image: {
        src: "/images/about/home-walls.webp",
        alt: {
          en: "Seven galloping horses printed across a living room wall",
          ms: "Tujuh ekor kuda berlari dicetak di dinding ruang tamu",
        },
      },
    },
    {
      tag: { en: "02 — Meaningful", ms: "02 — Bermakna" },
      title: { en: "Devotional artwork", ms: "Seni keagamaan" },
      body: {
        en: "Detailed, personalised designs that bring warmth and character to your prayer space.",
        ms: "Design yang terperinci dan ikut citarasa anda, untuk ruang sembahyang yang lebih tenang dan istimewa.",
      },
      image: {
        src: "/images/about/devotional.webp",
        alt: {
          en: "A visitor looking up at three devotional prints on a white wall",
          ms: "Seorang pelawat melihat tiga cetakan keagamaan di dinding putih",
        },
      },
    },
    {
      tag: { en: "03 — Distinctive", ms: "03 — Lain daripada lain" },
      title: { en: "Business & branding", ms: "Perniagaan & branding" },
      body: {
        en: "Logos, restaurant murals and feature walls that express your brand and welcome your customers.",
        ms: "Logo, mural restoran dan feature wall yang tonjolkan jenama anda dan sambut pelanggan dengan gaya.",
      },
      image: {
        src: "/images/about/business.webp",
        alt: {
          en: "A restaurant wall printed with a chef, spices and the Shivaani Evergreen name",
          ms: "Dinding restoran dengan gambar chef, rempah dan nama Shivaani Evergreen",
        },
      },
    },
    {
      tag: { en: "04 — Expressive", ms: "04 — Ekspresif" },
      /** "& acrylic" struck out by the client (website2.pdf page 10). */
      title: { en: "3D-effect", ms: "Kesan 3D" },
      body: {
        en: "Artwork with the illusion of depth, printed straight onto the wall.",
        ms: "Seni yang nampak macam timbul, tapi dicetak terus di dinding.",
      },
      image: {
        src: "/images/about/3d-effect.webp",
        alt: {
          en: "Horses bursting out of a printed gold frame with water splashing onto the wall",
          ms: "Kuda seolah-olah melompat keluar dari bingkai emas, dengan air terpercik ke dinding",
        },
      },
    },
    {
      tag: { en: "05 — Premium", ms: "05 — Premium" },
      title: { en: "UV wall panel series", ms: "Siri panel dinding UV" },
      body: {
        en: "UV-printed decorative panels that add texture and depth, from carved-stone looks to glossy panoramas.",
        ms: "Panel hiasan cetakan UV yang beri tekstur dan dimensi, daripada rupa batu ukir hingga pemandangan berkilat.",
      },
      image: {
        src: "/images/about/panel-series.webp",
        alt: {
          en: "UV-printed wall panel of a Buddha with a golden halo and a pink lotus, with a carved-stone look",
          ms: "Panel dinding cetakan UV bergambar Buddha dengan halo emas dan bunga teratai merah jambu, nampak macam batu ukir",
        },
      },
    },
  ],
  /** Cut out of the client's "Print Era Wall Printing Machine.svg" (Nov 2026). */
  machineImage: {
    status: "confirmed" satisfies ContentStatus,
    src: "/images/brand/printer-machine.webp",
    alt: {
      en: "The Print Era vertical UV wall printer on its rail system, with the Print Era logo on its screen",
      ms: "Mesin cetak dinding UV Print Era di atas relnya, dengan logo Print Era di skrin",
    },
    width: 1281,
    height: 1400,
  },
} as const satisfies {
  features: readonly { id: string; title: Localized; body: Localized }[];
  [key: string]: unknown;
};
