import type { Localized } from "@/i18n/locales";

import type { ContentStatus } from "./types";

/** Section 3: About. Copy from PDF page 3, amended Dec 2026 (website2.pdf). */
export const about = {
  status: "confirmed" satisfies ContentStatus,
  eyebrow: { en: "About Print Era", ms: "Mengenai Print Era" },
  title: {
    lead: { en: "Innovative prints that", ms: "Cetakan inovatif yang" },
    emphasis: { en: "bring walls to life", ms: "menghidupkan dinding" },
  },
  paragraphs: [
    {
      en: "At Print Era, we're bringing a new way to experience art to Malaysia. Through direct-to-wall UV printing, the wall itself becomes the canvas. A detail drawn from local heritage can stretch across an entire room, giving people a fresh way to see a place they've known for years.",
      ms: "Print Era memperkenalkan pengalaman baharu menghayati seni di Malaysia. Dengan teknologi cetakan UV terus ke dinding, dinding itu sendiri dijadikan kanvas. Motif yang berinspirasikan warisan tempatan boleh menghiasi seluruh ruang, sekali gus memberikan wajah baharu kepada tempat yang sudah lama anda kenali.",
    },
    {
      en: "We design each piece around the space and the people who share it, so the finished wall tells a story that belongs there.",
      ms: "Setiap karya kami reka berdasarkan ruang dan penghuninya, supaya hasil akhirnya menyampaikan kisah yang benar-benar serasi dengan ruang tersebut.",
    },
  ],
  /** Printer features ("add more info", website2.pdf page 5). */
  featuresTitle: {
    en: "What our printer does",
    ms: "Keupayaan mesin cetak kami",
  },
  features: [
    {
      id: "seamless",
      title: { en: "Seamless printing", ms: "Cetakan tanpa sambungan" },
      body: {
        en: "One continuous print across the wall, with no joins or seams.",
        ms: "Satu cetakan yang bersambung rapi di sepanjang dinding, tanpa garis cantuman.",
      },
    },
    {
      id: "resolution",
      title: { en: "High resolution", ms: "Resolusi tinggi" },
      body: {
        en: "Up to 2,400 DPI for sharp faces, lettering and fine patterns.",
        ms: "Sehingga 2,400 DPI untuk raut wajah, tulisan dan corak halus yang tajam.",
      },
    },
    {
      id: "uv",
      title: { en: "UV curing", ms: "Pengeringan UV" },
      body: {
        en: "The ink sets under UV light as we print, so it is dry to the touch when we finish.",
        ms: "Dakwat mengeras serta-merta di bawah cahaya UV semasa proses cetakan, jadi permukaan sudah kering sebaik sahaja kerja selesai.",
      },
    },
    {
      id: "waterproof",
      title: {
        en: "Waterproof & fade-resistant",
        ms: "Kalis air & tahan pudar",
      },
      body: {
        en: "Cured UV ink stands up to water and keeps its colour.",
        ms: "Dakwat UV yang telah kering tahan air dan warnanya kekal terang.",
      },
    },
    {
      id: "laser",
      title: { en: "Laser alignment", ms: "Penjajaran laser" },
      body: {
        en: "Lasers line the printer up with your wall for accurate placement.",
        ms: "Sistem laser menyelaraskan mesin cetak dengan dinding anda supaya kedudukan cetakan tepat.",
      },
    },
    {
      id: "indoor-outdoor",
      title: { en: "Indoor & outdoor use", ms: "Dalaman & luaran" },
      body: {
        en: "Suitable for walls inside your home or business, and outside.",
        ms: "Sesuai untuk dinding dalaman dan luaran, sama ada di kediaman atau premis perniagaan.",
      },
    },
  ],
  /** The client's showreel (copy_….MOV, Dec 2026), re-encoded for the web without sound. */
  video: {
    eyebrow: { en: "See us at work", ms: "Saksikan kami beraksi" },
    title: {
      lead: { en: "From screen", ms: "Dari skrin" },
      emphasis: { en: "to wall", ms: "ke dinding" },
    },
    body: {
      en: "The Porsche 911 GT3 RS poster going onto the wall, our team designing and setting up the printer, and finished walls such as the Golden Buddha & Peacocks.",
      ms: "Proses mencetak poster Porsche 911 GT3 RS pada dinding, pasukan kami menyediakan reka bentuk dan memasang mesin cetak, serta hasil siap seperti Buddha Emas & Merak.",
    },
    label: {
      en: "Print Era showreel: the wall printer printing a Porsche 911 GT3 RS poster, the design on a laptop, the team setting up and smiling, and finished walls including the Golden Buddha & Peacocks and a devotional family mural. No sound.",
      ms: "Video Print Era: mesin cetak dinding sedang mencetak poster Porsche 911 GT3 RS, reka bentuk dipaparkan pada komputer riba, pasukan memasang peralatan sambil tersenyum, dan hasil siap termasuk Buddha Emas & Merak serta mural keagamaan keluarga. Tanpa audio.",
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
  servicesEyebrow: { en: "What we print", ms: "Perkhidmatan kami" },
  /** "add 1 more: uv wall panel series" (website2.pdf page 10) */
  servicesTitle: {
    en: "Five kinds of wall we print",
    ms: "Lima jenis cetakan dinding kami",
  },
  /** Service cards from the draft site ("What we do"). */
  services: [
    {
      tag: { en: "01 — Personal", ms: "01 — Peribadi" },
      title: {
        en: "Home & feature walls",
        ms: "Dinding kediaman & dinding tema",
      },
      body: {
        en: "Nature, statement art and meaningful family portraits, tailored to the heart of your home.",
        ms: "Pemandangan alam, seni yang menyerlah dan potret keluarga penuh makna, direka khas untuk menyerikan kediaman anda.",
      },
      image: {
        src: "/images/about/home-walls.webp",
        alt: {
          en: "Seven galloping horses printed across a living room wall",
          ms: "Tujuh ekor kuda berlari yang dicetak di sepanjang dinding ruang tamu",
        },
      },
    },
    {
      tag: { en: "02 — Meaningful", ms: "02 — Bermakna" },
      title: { en: "Devotional artwork", ms: "Karya seni keagamaan" },
      body: {
        en: "Detailed, personalised designs that bring warmth and character to your prayer space.",
        ms: "Rekaan terperinci mengikut citarasa anda yang menambahkan suasana tenang dan istimewa pada ruang ibadah.",
      },
      image: {
        src: "/images/about/devotional.webp",
        alt: {
          en: "A visitor looking up at three devotional prints on a white wall",
          ms: "Seorang pengunjung menatap tiga cetakan keagamaan pada dinding putih",
        },
      },
    },
    {
      tag: { en: "03 — Distinctive", ms: "03 — Tersendiri" },
      title: { en: "Business & branding", ms: "Perniagaan & penjenamaan" },
      body: {
        en: "Logos, restaurant murals and feature walls that express your brand and welcome your customers.",
        ms: "Logo, mural restoran dan dinding tema yang menyerlahkan identiti jenama serta memberi sambutan mesra kepada pelanggan.",
      },
      image: {
        src: "/images/about/business.webp",
        alt: {
          en: "A restaurant wall printed with a chef, spices and the Shivaani Evergreen name",
          ms: "Dinding restoran yang dicetak dengan gambar cef, rempah ratus dan nama Shivaani Evergreen",
        },
      },
    },
    {
      tag: { en: "04 — Expressive", ms: "04 — Ekspresif" },
      /** "& acrylic" struck out by the client (website2.pdf page 10). */
      title: { en: "3D-effect", ms: "Kesan 3D" },
      body: {
        en: "Artwork with the illusion of depth, printed straight onto the wall.",
        ms: "Karya seni dengan ilusi dimensi, dicetak terus pada dinding.",
      },
      image: {
        src: "/images/about/3d-effect.webp",
        alt: {
          en: "Horses bursting out of a printed gold frame with water splashing onto the wall",
          ms: "Kuda-kuda seolah-olah meluru keluar dari bingkai emas bercetak, dengan percikan air ke dinding",
        },
      },
    },
    {
      tag: { en: "05 — Premium", ms: "05 — Premium" },
      title: { en: "UV wall panel series", ms: "Siri panel dinding UV" },
      body: {
        en: "UV-printed decorative panels that add texture and depth, from carved-stone looks to glossy panoramas.",
        ms: "Panel hiasan bercetak UV yang menambahkan tekstur dan dimensi, daripada kemasan seakan batu ukiran hinggalah panorama berkilat.",
      },
      image: {
        src: "/images/about/panel-series.webp",
        alt: {
          en: "UV-printed wall panel of a Buddha with a golden halo and a pink lotus, with a carved-stone look",
          ms: "Panel dinding bercetak UV bergambar Buddha dengan lingkaran cahaya keemasan dan bunga teratai merah jambu, berkemasan seakan batu ukiran",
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
      ms: "Mesin cetak dinding UV menegak Print Era pada sistem relnya, dengan logo Print Era pada skrin",
    },
    width: 1281,
    height: 1400,
  },
} as const satisfies {
  features: readonly { id: string; title: Localized; body: Localized }[];
  [key: string]: unknown;
};
