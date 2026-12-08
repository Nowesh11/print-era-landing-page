import type { Localized } from "@/i18n/locales";

import type { ContentStatus } from "./types";

/** Section 3: About. Copy from PDF page 3, amended Dec 2026 (website2.pdf). */
export const about = {
  status: "confirmed" satisfies ContentStatus,
  eyebrow: { en: "About Print Era", ms: "Tentang Print Era" },
  title: {
    lead: { en: "Innovative prints that", ms: "Cetakan inovatif yang" },
    emphasis: { en: "bring walls to life", ms: "menghidupkan dinding" },
  },
  paragraphs: [
    {
      en: "At Print Era, we're bringing a new way to experience art to Malaysia. Through direct-to-wall UV printing, the wall itself becomes the canvas. A detail drawn from local heritage can stretch across an entire room, giving people a fresh way to see a place they've known for years.",
      ms: "Di Print Era, kami membawa cara baharu menikmati seni ke Malaysia. Melalui cetakan UV terus ke dinding, dinding itu sendiri menjadi kanvas. Perincian yang diilhamkan daripada warisan tempatan boleh merentasi seluruh bilik, memberi cara baharu untuk melihat tempat yang telah dikenali sejak bertahun-tahun.",
    },
    {
      en: "We design each piece around the space and the people who share it, so the finished wall tells a story that belongs there.",
      ms: "Kami mereka setiap karya mengikut ruang dan orang yang berkongsinya, supaya dinding yang siap menceritakan kisah yang benar-benar milik ruang itu.",
    },
  ],
  /** Printer features ("add more info", website2.pdf page 5). */
  featuresTitle: { en: "What our printer does", ms: "Kelebihan pencetak kami" },
  features: [
    {
      id: "seamless",
      title: { en: "Seamless printing", ms: "Cetakan tanpa sambungan" },
      body: {
        en: "One continuous print across the wall, with no joins or seams.",
        ms: "Satu cetakan berterusan merentasi dinding, tanpa sambungan atau jahitan.",
      },
    },
    {
      id: "resolution",
      title: { en: "High resolution", ms: "Resolusi tinggi" },
      body: {
        en: "Up to 2,400 DPI for sharp faces, lettering and fine patterns.",
        ms: "Sehingga 2,400 DPI untuk wajah, tulisan dan corak halus yang tajam.",
      },
    },
    {
      id: "uv",
      title: { en: "UV curing", ms: "Pengawetan UV" },
      body: {
        en: "The ink sets under UV light as we print, so it is dry to the touch when we finish.",
        ms: "Dakwat mengeras di bawah cahaya UV semasa kami mencetak, jadi ia kering apabila disentuh sebaik kami selesai.",
      },
    },
    {
      id: "waterproof",
      title: {
        en: "Waterproof & fade-resistant",
        ms: "Kalis air & tahan luntur",
      },
      body: {
        en: "Cured UV ink stands up to water and keeps its colour.",
        ms: "Dakwat UV yang telah mengeras tahan air dan kekal warnanya.",
      },
    },
    {
      id: "laser",
      title: { en: "Laser alignment", ms: "Penjajaran laser" },
      body: {
        en: "Lasers line the printer up with your wall for accurate placement.",
        ms: "Laser menjajarkan pencetak dengan dinding anda untuk kedudukan yang tepat.",
      },
    },
    {
      id: "indoor-outdoor",
      title: { en: "Indoor & outdoor use", ms: "Dalam & luar bangunan" },
      body: {
        en: "Suitable for walls inside your home or business, and outside.",
        ms: "Sesuai untuk dinding di dalam kediaman atau premis perniagaan anda, dan juga di luar.",
      },
    },
  ],
  /** The client's showreel (copy_….MOV, Dec 2026), re-encoded for the web without sound. */
  video: {
    eyebrow: { en: "See us at work", ms: "Lihat kami bekerja" },
    title: {
      lead: { en: "From screen", ms: "Dari skrin" },
      emphasis: { en: "to wall", ms: "ke dinding" },
    },
    body: {
      en: "The Porsche 911 GT3 RS poster going onto the wall, our team designing and setting up the printer, and finished walls such as the Golden Buddha & Peacocks.",
      ms: "Poster Porsche 911 GT3 RS dicetak pada dinding, pasukan kami mereka dan memasang pencetak, serta dinding yang telah siap seperti Buddha Emas & Merak.",
    },
    label: {
      en: "Print Era showreel: the wall printer printing a Porsche 911 GT3 RS poster, the design on a laptop, the team setting up and smiling, and finished walls including the Golden Buddha & Peacocks and a devotional family mural. No sound.",
      ms: "Video Print Era: pencetak dinding mencetak poster Porsche 911 GT3 RS, reka bentuk pada komputer riba, pasukan memasang peralatan, dan dinding siap termasuk Buddha Emas & Merak serta mural keagamaan keluarga. Tiada bunyi.",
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
    ms: "Lima jenis dinding yang kami cetak",
  },
  /** Service cards from the draft site ("What we do"). */
  services: [
    {
      tag: { en: "01 — Personal", ms: "01 — Peribadi" },
      title: { en: "Home & feature walls", ms: "Dinding kediaman & ciri" },
      body: {
        en: "Nature, statement art and meaningful family portraits, tailored to the heart of your home.",
        ms: "Alam semula jadi, seni yang menonjol dan potret keluarga yang bermakna, disesuaikan untuk nadi kediaman anda.",
      },
      image: {
        src: "/images/about/home-walls.webp",
        alt: {
          en: "Seven galloping horses printed across a living room wall",
          ms: "Tujuh ekor kuda berlari dicetak merentasi dinding ruang tamu",
        },
      },
    },
    {
      tag: { en: "02 — Meaningful", ms: "02 — Bermakna" },
      title: { en: "Devotional artwork", ms: "Karya seni keagamaan" },
      body: {
        en: "Detailed, personalised designs that bring warmth and character to your prayer space.",
        ms: "Reka bentuk terperinci dan peribadi yang membawa kehangatan dan keperibadian ke ruang sembahyang anda.",
      },
      image: {
        src: "/images/about/devotional.webp",
        alt: {
          en: "A visitor looking up at three devotional prints on a white wall",
          ms: "Seorang pengunjung melihat tiga cetakan keagamaan pada dinding putih",
        },
      },
    },
    {
      tag: { en: "03 — Distinctive", ms: "03 — Tersendiri" },
      title: { en: "Business & branding", ms: "Perniagaan & penjenamaan" },
      body: {
        en: "Logos, restaurant murals and feature walls that express your brand and welcome your customers.",
        ms: "Logo, mural restoran dan dinding ciri yang menonjolkan jenama anda dan menyambut pelanggan anda.",
      },
      image: {
        src: "/images/about/business.webp",
        alt: {
          en: "A restaurant wall printed with a chef, spices and the Shivaani Evergreen name",
          ms: "Dinding restoran dicetak dengan seorang chef, rempah dan nama Shivaani Evergreen",
        },
      },
    },
    {
      tag: { en: "04 — Expressive", ms: "04 — Ekspresif" },
      /** "& acrylic" struck out by the client (website2.pdf page 10). */
      title: { en: "3D-effect", ms: "Kesan 3D" },
      body: {
        en: "Artwork with the illusion of depth, printed straight onto the wall.",
        ms: "Karya seni dengan ilusi kedalaman, dicetak terus pada dinding.",
      },
      image: {
        src: "/images/about/3d-effect.webp",
        alt: {
          en: "Horses bursting out of a printed gold frame with water splashing onto the wall",
          ms: "Kuda meluru keluar dari bingkai emas yang dicetak dengan air memercik ke dinding",
        },
      },
    },
    {
      tag: { en: "05 — Premium", ms: "05 — Premium" },
      title: { en: "UV wall panel series", ms: "Siri panel dinding UV" },
      body: {
        en: "UV-printed decorative panels that add texture and depth, from carved-stone looks to glossy panoramas.",
        ms: "Panel hiasan bercetak UV yang menambah tekstur dan kedalaman, daripada rupa batu berukir hingga panorama berkilat.",
      },
      image: {
        src: "/images/about/panel-series.webp",
        alt: {
          en: "UV-printed wall panel of a Buddha with a golden halo and a pink lotus, with a carved-stone look",
          ms: "Panel dinding bercetak UV Buddha dengan lingkaran cahaya keemasan dan teratai merah jambu, berupa batu berukir",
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
      ms: "Pencetak dinding UV menegak Print Era pada sistem relnya, dengan logo Print Era pada skrinnya",
    },
    width: 1281,
    height: 1400,
  },
} as const satisfies {
  features: readonly { id: string; title: Localized; body: Localized }[];
  [key: string]: unknown;
};
