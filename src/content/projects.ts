import type { Localized } from "@/i18n/locales";

import type { ContentStatus } from "./types";

export type ProjectCategoryId =
  "premium-wall-panel" | "home-nature" | "devotional" | "commercial";

/** Section 5: "The projects we have done". Categories from PDF page 5. */
export const projectCategories: readonly {
  id: ProjectCategoryId;
  label: Localized;
  featured?: boolean;
  badge?: Localized;
}[] = [
  {
    id: "premium-wall-panel",
    label: {
      en: "Premium UV Wall Panel Series",
      ms: "Siri Panel Dinding UV Premium",
    },
    featured: true, // "make this block bigger"
    badge: { en: "Hot selling", ms: "Paling laris" }, // "mark as our hot selling product"
  },
  {
    id: "home-nature",
    label: { en: "Home & Nature", ms: "Rumah & Alam" },
  },
  { id: "devotional", label: { en: "Devotional", ms: "Keagamaan" } },
  { id: "commercial", label: { en: "Commercial", ms: "Komersial" } },
];

/** How the job was made (the green line under each title in website2.pdf). */
export type ProjectService = "direct" | "panel";

export const serviceLabels: Record<ProjectService, Localized> = {
  direct: { en: "Direct wall printing", ms: "Cetakan terus ke dinding" },
  panel: {
    en: "Premium UV Wall Panel Series",
    ms: "Siri Panel Dinding UV Premium",
  },
};

export const projectsSection = {
  title: {
    en: "The projects we have done",
    ms: "Projek yang telah kami siapkan",
  },
  intro: {
    en: "Real walls we have printed for homes, prayer rooms and businesses. Move along the rail, then open a piece to see it on the client's wall.",
    ms: "Dinding sebenar yang telah kami cetak untuk kediaman, bilik sembahyang dan premis perniagaan. Susuri rel ini, kemudian buka mana-mana karya untuk melihatnya di dinding pelanggan.",
  },
  /** Adapted from the draft site's inspiration note. */
  disclaimer: {
    en: "Photos of finished Print Era jobs. Final artwork, scale and finish are agreed for each project. 3D and frame effects are printed visual effects.",
    ms: "Gambar hasil kerja sebenar Print Era. Karya seni, skala dan kemasan akhir dipersetujui bagi setiap projek. Kesan 3D dan bingkai ialah kesan visual yang dicetak.",
  },
} as const;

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
  /** Full title, as the client wrote it. Used for enquiries and screen readers. */
  name: Localized;
  /** Thin first title line, e.g. "Seven". */
  title: Localized;
  /** Heavy second title line, e.g. "Horses". */
  subtitle: Localized;
  category: ProjectCategoryId;
  service: ProjectService;
  /** Type of space, e.g. "Home". */
  space?: Localized;
  /** Town and state, from the client. */
  location?: string;
  description: Localized;
  details: readonly Localized[];
  /** Square crop of the finished wall (public/images/projects). */
  image: { src: string; alt: Localized };
  accent: ShowcaseAccent;
  status: ContentStatus;
};

const home: Localized = { en: "Home", ms: "Rumah" };
const barbershop: Localized = { en: "Barbershop", ms: "Kedai gunting rambut" };

/**
 * Hero showcase: the client's own project write-ups and locations
 * (website2.pdf pages 2–4, Dec 2026), with their new photos in /images.
 * Two typos fixed: "Ithis" → "This", and a sentence pasted in from the
 * Madinah text dropped from the Porsche description. Space labels follow
 * the client (Nanas Thai: Home); Golden Buddha shows no space label.
 */
export const showcaseProjects: readonly ShowcaseProject[] = [
  {
    id: "madinah",
    name: { en: "The Arches of Madinah", ms: "Gerbang Madinah" },
    title: { en: "The Arches", ms: "Gerbang" },
    subtitle: { en: "of Madinah", ms: "Madinah" },
    category: "devotional",
    service: "direct",
    space: home,
    location: "Serene Heights, Semenyih, Selangor",
    description: {
      en: "Inspired by the architecture of the Prophet’s Mosque in Madinah, this artwork draws the eye through a series of black-and-ivory arches towards a sunlit doorway. Warm lantern light catches the intricate gold detailing atop white marble columns. The symmetry gives the scene a sense of depth, while the soft reflections along the central aisle lend it a quiet, contemplative mood.",
      ms: "Diilhamkan daripada seni bina Masjid Nabawi di Madinah, karya ini membawa mata melalui deretan gerbang hitam dan putih gading menuju ke pintu yang disinari cahaya matahari. Cahaya tanglung yang hangat menyerlahkan ukiran emas di atas tiang marmar putih. Susunan yang simetri memberikan kesan kedalaman, manakala pantulan lembut di sepanjang laluan tengah mewujudkan suasana yang tenang dan penuh renungan.",
    },
    details: [
      { en: "Floor-to-ceiling mural", ms: "Mural dari lantai ke siling" },
      { en: "Fine gold detail", ms: "Ukiran emas yang halus" },
    ],
    image: {
      src: "/images/projects/madinah.webp",
      alt: {
        en: "Mural of the black-and-ivory arches of the Prophet’s Mosque printed on a living room wall, with the Print Era printer beside it",
        ms: "Mural gerbang hitam dan putih gading Masjid Nabawi di dinding ruang tamu, dengan mesin Print Era di sebelah",
      },
    },
    accent: "brand-sky",
    status: "confirmed",
  },
  {
    id: "nanas-thai",
    name: {
      en: "Nanas Thai Restaurant | 3D Illusion Mural",
      ms: "Restoran Nanas Thai | Mural Ilusi 3D",
    },
    title: { en: "Nanas Thai", ms: "Nanas Thai" },
    subtitle: { en: "3D Illusion", ms: "Ilusi 3D" },
    category: "commercial",
    service: "direct",
    space: home,
    location: "Paradigm Mall Johor Bahru",
    description: {
      en: "We printed this custom mural directly onto the restaurant wall at Nanas Thai. Designed to look like an Instagram post, it shows a platter of prawn pad Thai being offered to diners. The rim of the platter and a purple orchid appear to extend beyond the frame, creating the 3D illusion that the dish is being served straight from the wall.",
      ms: "Kami mencetak mural khas ini terus pada dinding restoran Nanas Thai. Direka menyerupai hantaran Instagram, mural ini memaparkan sepinggan pad Thai udang yang dihulurkan kepada pengunjung. Bibir pinggan dan sekuntum orkid ungu kelihatan terkeluar dari bingkai, mewujudkan ilusi 3D seolah-olah hidangan itu disajikan terus dari dinding.",
    },
    details: [
      { en: "3D illusion", ms: "Ilusi 3D" },
      { en: "Brand wall", ms: "Dinding jenama" },
    ],
    image: {
      src: "/images/projects/nanas-thai.webp",
      alt: {
        en: "Restaurant wall printed like an Instagram post, with a woman offering a platter of prawn pad Thai that appears to come out of the frame",
        ms: "Dinding restoran yang dicetak menyerupai hantaran Instagram, dengan seorang wanita menghulurkan sepinggan pad Thai udang yang kelihatan terkeluar dari bingkai",
      },
    },
    accent: "brand-purple",
    status: "confirmed",
  },
  {
    id: "seven-horses",
    name: {
      en: "Seven Horses | 3D Water Splash Wall Print",
      ms: "Tujuh Ekor Kuda | Cetakan Dinding Percikan Air 3D",
    },
    title: { en: "Seven", ms: "Tujuh" },
    subtitle: { en: "Horses", ms: "Ekor Kuda" },
    category: "home-nature",
    service: "direct",
    space: home,
    location: "Klang, Selangor",
    description: {
      en: "We print this mural directly onto the wall, creating the illusion that water is splashing out of the gold frame and into the room. Seven horses gallop towards you, their hooves sending droplets beyond the frame’s edges for a striking sense of depth and movement.",
      ms: "Kami mencetak mural ini terus pada dinding, mewujudkan ilusi air yang terpercik keluar dari bingkai emas ke dalam bilik. Tujuh ekor kuda berlari ke arah anda, dan titisan air dari kaki mereka melepasi tepi bingkai, memberikan kesan kedalaman dan pergerakan yang menakjubkan.",
    },
    details: [
      { en: "Printed 3D frame", ms: "Bingkai 3D yang dicetak" },
      { en: "Splash-out effect", ms: "Kesan air terpercik" },
    ],
    image: {
      src: "/images/projects/seven-horses-splash.webp",
      alt: {
        en: "Seven galloping horses in a printed gold frame, with water splashing out of the frame onto a white wall",
        ms: "Tujuh ekor kuda berlari dalam bingkai emas yang dicetak, dengan air terpercik keluar ke dinding putih",
      },
    },
    accent: "glow-cyan",
    status: "confirmed",
  },
  {
    id: "golden-buddha",
    name: {
      en: "Golden Buddha & Peacocks | Devotional Wall Mural",
      ms: "Buddha Emas & Merak | Mural Dinding Keagamaan",
    },
    title: { en: "Golden Buddha", ms: "Buddha Emas" },
    subtitle: { en: "& Peacocks", ms: "& Merak" },
    category: "devotional",
    service: "direct",
    location: "Jempol, Negeri Sembilan",
    description: {
      en: "A golden Buddha sits on a sculpted lotus, framed by two peacocks and a landscape of misty peaks and waterfalls. We print this artwork directly onto your wall, capturing the warm glow of the halo and the deep blues and greens of the peacocks’ feathers. A verse on health and contentment offers a quiet focus for a prayer room or meditation space.",
      ms: "Buddha emas duduk di atas teratai berukir, diapit dua ekor merak dengan latar gunung berkabus dan air terjun. Kami mencetak karya ini terus pada dinding anda, memaparkan cahaya halo yang hangat serta warna biru dan hijau pekat pada bulu merak. Sebaris kata-kata tentang kesihatan dan kesyukuran menjadi tumpuan yang tenang untuk bilik sembahyang atau ruang meditasi.",
    },
    details: [
      { en: "Gold detail", ms: "Perincian emas" },
      { en: "Vivid colour", ms: "Warna terang" },
    ],
    image: {
      src: "/images/projects/golden-buddha.webp",
      alt: {
        en: "Golden Buddha seated on a lotus between two peacocks, with misty mountains and waterfalls behind",
        ms: "Buddha emas duduk di atas teratai antara dua ekor merak, dengan gunung berkabus dan air terjun di belakang",
      },
    },
    accent: "brand-green",
    status: "confirmed",
  },
  {
    id: "radha-krishna",
    name: {
      en: "Radha & Krishna | Moonlit Devotion",
      ms: "Radha & Krishna | Kasih di Bawah Cahaya Bulan",
    },
    title: { en: "Radha &", ms: "Radha &" },
    subtitle: { en: "Krishna", ms: "Krishna" },
    category: "devotional",
    service: "direct",
    space: home,
    location: "Muar, Johor",
    description: {
      en: "Beneath a flower-covered stone arch, Radha rests her head on Lord Krishna’s shoulder as he holds his golden flute. We print this devotional artwork directly onto your wall, where the arch frames a moonlit lake and gives the room the feeling of opening onto a quiet garden.",
      ms: "Di bawah gerbang batu yang dihiasi bunga, Radha melentokkan kepala di bahu Dewa Krishna yang memegang seruling emas. Kami mencetak karya keagamaan ini terus pada dinding anda, dengan gerbang yang membingkai tasik di bawah cahaya bulan, seolah-olah bilik anda terbuka ke sebuah taman yang damai.",
    },
    details: [
      { en: "Fine detail", ms: "Perincian halus" },
      { en: "Moonlit scene", ms: "Suasana malam berbulan" },
    ],
    image: {
      src: "/images/projects/radha-krishna-moonlit.webp",
      alt: {
        en: "Radha resting her head on Krishna’s shoulder beneath a flowered stone arch, with a full moon over a lake",
        ms: "Radha melentokkan kepala di bahu Krishna di bawah gerbang batu berbunga, dengan bulan purnama di atas tasik",
      },
    },
    accent: "glow-lavender",
    status: "confirmed",
  },
  {
    id: "porsche-911",
    name: {
      en: "Porsche 911 GT3 RS | Personalised Motorsport Wall Print",
      ms: "Porsche 911 GT3 RS | Cetakan Dinding Sukan Permotoran Peribadi",
    },
    title: { en: "Porsche", ms: "Porsche" },
    subtitle: { en: "911 GT3 RS", ms: "911 GT3 RS" },
    category: "home-nature",
    service: "direct",
    space: home,
    location: "Tampin, Negeri Sembilan",
    description: {
      en: "This custom mural places his portrait beside an ice-blue Porsche 911 GT3 RS. Close-ups of the headlight, alloy wheel and rear wing give the layout the feel of a motorsport poster, with his name in script beneath the car. We print the complete design directly onto the wall.",
      ms: "Mural khas ini meletakkan potretnya di sebelah Porsche 911 GT3 RS berwarna biru ais. Gambar dekat lampu hadapan, rim aloi dan sayap belakang memberikan susun atur ala poster sukan permotoran, dengan namanya dalam tulisan berangkai di bawah kereta. Keseluruhan rekaan dicetak terus pada dinding.",
    },
    details: [
      { en: "Personalised portrait", ms: "Potret peribadi" },
      { en: "Poster layout", ms: "Gaya poster" },
    ],
    image: {
      src: "/images/projects/porsche-911.webp",
      alt: {
        en: "Motorsport-style wall print of a boy standing beside an ice-blue Porsche 911 GT3 RS, with close-ups of the wheel and rear wing",
        ms: "Cetakan dinding gaya sukan permotoran: seorang budak lelaki berdiri di sebelah Porsche 911 GT3 RS biru ais, dengan gambar dekat rim dan sayap belakang",
      },
    },
    accent: "brand-blue",
    status: "confirmed",
  },
  {
    id: "scenes-of-thailand",
    name: { en: "Scenes of Thailand", ms: "Pemandangan Thailand" },
    title: { en: "Scenes of", ms: "Pemandangan" },
    subtitle: { en: "Thailand", ms: "Thailand" },
    category: "premium-wall-panel",
    service: "panel",
    space: home,
    location: "Paradigm Mall Johor Bahru",
    description: {
      en: "For Nanas Thai at Paradigm Mall Johor Bahru, we UV-printed a Thai riverside panorama across a series of glossy wall panels. Temple spires, traditional boats and orchids frame the restaurant’s logo in the warm light of sunset. A matching panel on the adjoining wall carries the scene around the corner, tying the dining space together.",
      ms: "Untuk Nanas Thai di Paradigm Mall Johor Bahru, kami mencetak panorama tepi sungai Thailand secara UV pada satu siri panel dinding berkilat. Puncak kuil, perahu tradisional dan bunga orkid membingkai logo restoran dalam cahaya senja yang hangat. Panel sepadan di dinding bersebelahan menyambung pemandangan hingga ke sudut, menyatukan keseluruhan ruang makan.",
    },
    details: [
      { en: "Glossy wall panels", ms: "Panel dinding berkilat" },
      { en: "Wraps the corner", ms: "Bersambung ke sudut" },
    ],
    image: {
      src: "/images/projects/scenes-of-thailand.webp",
      alt: {
        en: "Restaurant dining area with a Thai riverside panorama and the Nanas Thai logo printed across glossy wall panels",
        ms: "Ruang makan restoran dengan pemandangan tepi sungai Thailand dan logo Nanas Thai pada panel dinding berkilat",
      },
    },
    accent: "brand-purple",
    status: "confirmed",
  },
  {
    id: "buddha-lotus",
    name: { en: "3D Buddha & the Lotus", ms: "Buddha 3D & Teratai" },
    title: { en: "3D Buddha", ms: "Buddha 3D" },
    subtitle: { en: "& the Lotus", ms: "& Teratai" },
    category: "premium-wall-panel",
    service: "panel",
    space: home,
    location: "Kubang Semang, Pulau Pinang",
    description: {
      en: "A golden halo frames the Buddha’s serene face, while a single pink lotus rests against the ivory folds of his robe. Delicate shadows beneath the petals and leaves give this UV-printed panel the appearance of carved stone, creating a quiet focal point for a prayer room or meditation space.",
      ms: "Halo emas membingkai wajah Buddha yang tenang, manakala sekuntum teratai merah jambu terletak pada lipatan jubahnya yang berwarna putih gading. Bayang halus di bawah kelopak dan daun memberikan panel bercetak UV ini rupa batu ukir, menjadikannya titik tumpuan yang tenang untuk bilik sembahyang atau ruang meditasi.",
    },
    details: [
      { en: "Carved-stone look", ms: "Rupa batu ukir" },
      { en: "UV-printed panel", ms: "Panel bercetak UV" },
    ],
    image: {
      src: "/images/projects/buddha-lotus.webp",
      alt: {
        en: "Wall panel of a serene Buddha with a golden halo and a pink lotus, in soft stone tones",
        ms: "Panel dinding Buddha yang tenang dengan halo emas dan teratai merah jambu, dalam warna batu yang lembut",
      },
    },
    accent: "brand-sky",
    status: "confirmed",
  },
  {
    id: "baby-murugan",
    name: {
      en: "Baby Murugan & His Peacock | Devotional Wall Art",
      ms: "Bayi Murugan & Meraknya | Seni Dinding Keagamaan",
    },
    title: { en: "Baby Murugan", ms: "Bayi Murugan" },
    subtitle: { en: "& His Peacock", ms: "& Meraknya" },
    category: "devotional",
    service: "direct",
    space: home,
    location: "Klang, Selangor",
    description: {
      en: "A joyful portrait of Baby Murugan fills the wall, with his peacock beside him in deep blue and emerald green. In the foreground, a smaller figure of Murugan holds his golden Vel and stands among the peacock’s sweeping tail feathers. The layered composition gives the artwork depth, while his upward gaze draws the eye back to his smile.",
      ms: "Potret Bayi Murugan yang ceria memenuhi dinding, dengan meraknya di sebelah dalam warna biru pekat dan hijau zamrud. Di depan, Murugan yang lebih kecil memegang Vel emas sambil berdiri di antara bulu ekor merak. Susunan berlapis ini memberikan kedalaman pada karya, manakala pandangannya yang mendongak menarik perhatian kembali kepada senyumannya.",
    },
    details: [
      { en: "Layered composition", ms: "Susunan berlapis" },
      { en: "Vivid colour", ms: "Warna terang" },
    ],
    image: {
      src: "/images/projects/baby-murugan.webp",
      alt: {
        en: "Wall print of a smiling Baby Murugan beside a blue peacock, with a smaller Murugan holding a golden Vel",
        ms: "Cetakan dinding Bayi Murugan tersenyum di sebelah merak biru, dengan Murugan kecil memegang Vel emas",
      },
    },
    accent: "glow-cyan",
    status: "confirmed",
  },
  {
    id: "boss-barber",
    name: { en: "Boss Barber Empire", ms: "Boss Barber Empire" },
    title: { en: "Boss", ms: "Boss" },
    subtitle: { en: "Barber", ms: "Barber" },
    category: "commercial",
    service: "direct",
    space: barbershop,
    description: {
      en: "A gold crest logo and barber tools printed across a shop wall, so the brand greets every customer at full scale.",
      ms: "Logo lencana emas dan peralatan gunting rambut dicetak merentasi dinding kedai, supaya jenama ini menyambut setiap pelanggan dalam skala penuh.",
    },
    details: [
      { en: "Brand wall", ms: "Dinding jenama" },
      { en: "Metallic-look print", ms: "Cetakan kesan metalik" },
    ],
    image: {
      src: "/images/projects/boss-barber-crest.webp",
      alt: {
        en: "Gold Boss Barber Empire crest with a brush, clippers, scissors and comb printed on a barbershop wall",
        ms: "Lencana emas Boss Barber Empire dengan berus, mesin pencukur, gunting dan sikat di dinding kedai gunting rambut",
      },
    },
    accent: "brand-green",
    status: "needs-confirmation",
  },
];

export type GalleryProject = {
  id: string;
  title: Localized;
  category: ProjectCategoryId;
  space: Localized;
  location?: string;
  description: Localized;
  details: readonly Localized[];
  /** Close crop of the artwork (public/images/gallery). */
  image: { src: string; alt: Localized };
  /** The same job in the room, 4:5. */
  wallImage: { src: string; alt: Localized };
  /** Width ÷ height of the artwork crop. */
  aspect: number;
  /** Short wall label, e.g. "Hot selling" for the Premium Wall Panel Series. */
  tag?: Localized;
  /** Extra hang drop in frame units, so the wall doesn't look ruled. */
  drop?: number;
  status: ContentStatus;
};

const panelSeries: Localized = {
  en: "Premium UV Wall Panel Series",
  ms: "Siri Panel Dinding UV Premium",
};
const directUv: Localized = {
  en: "Direct-to-wall UV",
  ms: "UV terus ke dinding",
};
const hotSelling: Localized = { en: "Hot selling", ms: "Paling laris" };

/**
 * Projects section (#projects): a picture rail of finished jobs from the
 * client's photo folders (Nov 2026), plus the six photos added in
 * website2.pdf page 8 (Dec 2026). Text only states what the photos show.
 */
export const galleryProjects: readonly GalleryProject[] = [
  {
    id: "ganesha-panel",
    title: { en: "Ganesha Panel", ms: "Panel Ganesha" },
    category: "premium-wall-panel",
    space: { en: "Stairway wall", ms: "Dinding tangga" },
    description: {
      en: "A floor-to-ceiling Ganesha panel with a carved-relief look, printed straight onto the wall beside the stairs.",
      ms: "Panel Ganesha dari lantai ke siling dengan rupa ukiran timbul, dicetak terus pada dinding di sebelah tangga.",
    },
    details: [
      panelSeries,
      { en: "Carved-relief look", ms: "Rupa ukiran timbul" },
      { en: "Floor to ceiling", ms: "Dari lantai ke siling" },
    ],
    image: {
      src: "/images/gallery/ganesha-panel.webp",
      alt: {
        en: "Tall Ganesha panel in orange and gold with a carved-relief look",
        ms: "Panel Ganesha yang tinggi berwarna oren dan emas, dengan rupa ukiran timbul",
      },
    },
    wallImage: {
      src: "/images/gallery/ganesha-panel-wall.webp",
      alt: {
        en: "The Ganesha panel on a narrow wall next to a staircase",
        ms: "Panel Ganesha di dinding sempit di sebelah tangga",
      },
    },
    aspect: 0.459,
    tag: hotSelling,
    status: "needs-confirmation",
  },
  {
    id: "buddha-panel",
    title: { en: "Buddha & the Lotus", ms: "Buddha & Teratai" },
    category: "premium-wall-panel",
    space: { en: "Home", ms: "Rumah" },
    location: "Kubang Semang, Pulau Pinang",
    description: {
      en: "A calm Buddha with a pink lotus and drifting leaves, in soft stone tones with a sculpted-relief look.",
      ms: "Buddha yang tenang dengan teratai merah jambu dan daun yang berguguran, dalam warna batu yang lembut dengan rupa ukiran timbul.",
    },
    details: [
      panelSeries,
      { en: "Sculpted-relief look", ms: "Rupa ukiran timbul" },
      { en: "Soft stone tones", ms: "Warna batu yang lembut" },
    ],
    image: {
      src: "/images/gallery/buddha-panel.webp",
      alt: {
        en: "Buddha panel in white stone tones with a pink lotus and leaves",
        ms: "Panel Buddha berwarna batu putih dengan teratai merah jambu dan daun",
      },
    },
    wallImage: {
      src: "/images/gallery/buddha-panel-wall.webp",
      alt: {
        en: "The Buddha panel on a white wall above a small altar table",
        ms: "Panel Buddha di dinding putih di atas meja altar kecil",
      },
    },
    aspect: 0.522,
    tag: hotSelling,
    drop: 0.08,
    status: "confirmed",
  },
  {
    id: "tree-of-life",
    title: { en: "Tree of Life", ms: "Pokok Kehidupan" },
    category: "premium-wall-panel",
    space: { en: "Prayer corner", ms: "Sudut sembahyang" },
    description: {
      en: "A golden tree with a serene face in its canopy and a cow and calf at its roots, on a deep black ground.",
      ms: "Pokok emas dengan wajah yang tenang di celah daunnya serta seekor lembu dan anaknya di pangkal akar, berlatarkan hitam pekat.",
    },
    details: [
      panelSeries,
      { en: "Gold on black", ms: "Emas di atas hitam" },
      { en: "Metallic-look print", ms: "Cetakan kesan metalik" },
    ],
    image: {
      src: "/images/gallery/tree-of-life.webp",
      alt: {
        en: "Golden tree of life with a face in the canopy and a cow and calf below, on black",
        ms: "Pokok kehidupan emas dengan wajah di daunnya serta lembu dan anaknya di bawah, latar hitam",
      },
    },
    wallImage: {
      src: "/images/gallery/tree-of-life-wall.webp",
      alt: {
        en: "The tree of life panel on a white wall beside a doorway",
        ms: "Panel pokok kehidupan di dinding putih di sebelah pintu",
      },
    },
    aspect: 0.64,
    tag: hotSelling,
    drop: -0.02,
    status: "needs-confirmation",
  },
  {
    id: "baby-murugan",
    title: { en: "Baby Murugan", ms: "Bayi Murugan" },
    category: "devotional",
    space: { en: "Home", ms: "Rumah" },
    location: "Klang, Selangor",
    description: {
      en: "A joyful Baby Murugan with his peacock in deep blue and emerald green, and a smaller Murugan holding his golden Vel among the tail feathers.",
      ms: "Bayi Murugan yang ceria dengan meraknya dalam warna biru pekat dan hijau zamrud, serta Murugan kecil memegang Vel emas di antara bulu ekor.",
    },
    details: [{ en: "Layered composition", ms: "Susunan berlapis" }, directUv],
    image: {
      src: "/images/gallery/baby-murugan.webp",
      alt: {
        en: "Baby Murugan smiling beside a blue peacock, printed on a white wall",
        ms: "Bayi Murugan tersenyum di sebelah merak biru, dicetak di dinding putih",
      },
    },
    wallImage: {
      src: "/images/gallery/baby-murugan-wall.webp",
      alt: {
        en: "The Baby Murugan print on a white wall above a power socket",
        ms: "Cetakan Bayi Murugan di dinding putih di atas soket elektrik",
      },
    },
    aspect: 0.75,
    drop: 0.04,
    status: "confirmed",
  },
  {
    id: "shiva",
    title: { en: "Shiva", ms: "Shiva" },
    category: "devotional",
    space: { en: "Hallway", ms: "Koridor" },
    description: {
      en: "Lord Shiva against a blazing cosmic sky, inside an ornate frame that is printed too. No nails, no bulky frame.",
      ms: "Dewa Shiva berlatarkan langit kosmik yang menyala, dalam bingkai berhias yang turut dicetak. Tanpa paku, tanpa bingkai yang besar.",
    },
    details: [
      { en: "Printed frame", ms: "Bingkai turut dicetak" },
      { en: "Vivid colour", ms: "Warna terang" },
      directUv,
    ],
    image: {
      src: "/images/gallery/shiva.webp",
      alt: {
        en: "Lord Shiva against a fiery blue and orange sky inside a printed ornate frame",
        ms: "Dewa Shiva dengan latar langit biru dan oren yang menyala dalam bingkai berhias yang dicetak",
      },
    },
    wallImage: {
      src: "/images/gallery/shiva-wall.webp",
      alt: {
        en: "The Shiva print on a hallway wall next to two other devotional prints",
        ms: "Cetakan Shiva di dinding koridor, di sebelah dua lagi cetakan keagamaan",
      },
    },
    aspect: 0.778,
    drop: 0.1,
    status: "needs-confirmation",
  },
  {
    id: "adiyogi",
    title: { en: "Adiyogi at Dusk", ms: "Adiyogi Waktu Senja" },
    category: "devotional",
    space: { en: "Feature wall", ms: "Feature wall" },
    description: {
      en: "The Adiyogi figure under a glowing halo and a starry dusk sky, above a lit temple on a mountainside.",
      ms: "Adiyogi di bawah halo yang bercahaya dan langit senja berbintang, di atas kuil yang terang di lereng gunung.",
    },
    details: [{ en: "Night-sky colours", ms: "Warna langit malam" }, directUv],
    image: {
      src: "/images/gallery/adiyogi.webp",
      alt: {
        en: "Adiyogi figure with a glowing halo over a lit mountain temple at dusk",
        ms: "Adiyogi dengan halo bercahaya di atas kuil gunung waktu senja",
      },
    },
    wallImage: {
      src: "/images/gallery/adiyogi-wall.webp",
      alt: {
        en: "The Adiyogi print on a wall beside wooden slats and a kitchen cabinet",
        ms: "Cetakan Adiyogi di dinding di sebelah bilah kayu dan kabinet dapur",
      },
    },
    aspect: 0.75,
    drop: -0.01,
    status: "confirmed",
  },
  {
    id: "radha-krishna",
    title: { en: "Radha Krishna", ms: "Radha Krishna" },
    category: "devotional",
    space: { en: "Living area", ms: "Ruang tamu" },
    description: {
      en: "Radha and Krishna under a moonlit arch, surrounded by flowers, with a carved wooden frame printed around them.",
      ms: "Radha dan Krishna di bawah gerbang bercahaya bulan, dikelilingi bunga, dengan bingkai kayu ukir yang turut dicetak.",
    },
    details: [
      { en: "Printed carved frame", ms: "Bingkai ukir yang dicetak" },
      { en: "Fine detail", ms: "Perincian halus" },
      directUv,
    ],
    image: {
      src: "/images/gallery/radha-krishna.webp",
      alt: {
        en: "Radha and Krishna seated among flowers beneath a full moon",
        ms: "Radha dan Krishna duduk di antara bunga di bawah bulan purnama",
      },
    },
    wallImage: {
      src: "/images/gallery/radha-krishna-wall.webp",
      alt: {
        en: "The Radha Krishna print above a white piano in a living area",
        ms: "Cetakan Radha Krishna di atas piano putih di ruang tamu",
      },
    },
    aspect: 0.75,
    drop: 0.03,
    status: "needs-confirmation",
  },
  {
    id: "tree-of-life-cow",
    title: { en: "Sacred Tree & Cow", ms: "Pokok Suci & Lembu" },
    category: "devotional",
    space: { en: "Feature wall", ms: "Feature wall" },
    description: {
      en: "A sculpted-look tree with a decorated cow and calf beneath it, standing among pink lotuses with a peacock at its side.",
      ms: "Pokok berupa ukiran dengan seekor lembu berhias dan anaknya di bawahnya, di tengah-tengah teratai merah jambu dengan seekor merak di sisi.",
    },
    details: [{ en: "Carved-relief look", ms: "Rupa ukiran timbul" }, directUv],
    image: {
      src: "/images/gallery/tree-of-life-cow.webp",
      alt: {
        en: "Tree with a decorated cow and calf among pink lotuses, printed on a white wall",
        ms: "Pokok dengan lembu berhias dan anaknya di antara teratai merah jambu, dicetak di dinding putih",
      },
    },
    wallImage: {
      src: "/images/gallery/tree-of-life-cow-wall.webp",
      alt: {
        en: "The sacred tree print on a white wall beside a doorway",
        ms: "Cetakan pokok suci di dinding putih di sebelah pintu",
      },
    },
    aspect: 0.75,
    drop: 0.06,
    status: "confirmed",
  },
  {
    id: "green-buddha",
    title: { en: "Jade Buddha & Koi", ms: "Buddha Jed & Ikan Koi" },
    category: "devotional",
    space: { en: "Feature wall", ms: "Feature wall" },
    description: {
      en: "A jade-green Buddha in meditation on a lotus, with a golden halo, koi fish and splashing water around him.",
      ms: "Buddha warna hijau jed sedang bermeditasi di atas teratai, dengan halo emas, ikan koi dan percikan air di sekelilingnya.",
    },
    details: [{ en: "Splash effect", ms: "Kesan percikan air" }, directUv],
    image: {
      src: "/images/gallery/green-buddha.webp",
      alt: {
        en: "Jade-green Buddha meditating on a lotus with koi fish and a golden halo",
        ms: "Buddha hijau jed bermeditasi di atas teratai dengan ikan koi dan halo emas",
      },
    },
    wallImage: {
      src: "/images/gallery/green-buddha-wall.webp",
      alt: {
        en: "The jade Buddha print on a white wall",
        ms: "Cetakan Buddha jed di dinding putih",
      },
    },
    aspect: 0.75,
    drop: -0.02,
    status: "confirmed",
  },
  {
    id: "trishul",
    title: { en: "Trishul & Hand", ms: "Trishul & Tangan" },
    category: "devotional",
    space: { en: "Feature wall", ms: "Feature wall" },
    description: {
      en: "A blue hand raising a trishul against flowing red cloth, inside a printed wooden frame above a prayer candle.",
      ms: "Tangan biru mengangkat trishul dengan latar kain merah yang beralun, dalam bingkai kayu yang dicetak, di atas lilin sembahyang.",
    },
    details: [{ en: "Printed frame", ms: "Bingkai turut dicetak" }, directUv],
    image: {
      src: "/images/gallery/trishul.webp",
      alt: {
        en: "Blue hand holding a trishul against red cloth inside a printed wooden frame",
        ms: "Tangan biru memegang trishul dengan latar kain merah dalam bingkai kayu yang dicetak",
      },
    },
    wallImage: {
      src: "/images/gallery/trishul-wall.webp",
      alt: {
        en: "The trishul print on a white wall above a lit candle",
        ms: "Cetakan trishul di dinding putih atas lilin yang menyala",
      },
    },
    aspect: 0.75,
    drop: 0.05,
    status: "confirmed",
  },
  {
    id: "boss-barber",
    title: { en: "Boss Barber", ms: "Boss Barber" },
    category: "commercial",
    space: { en: "Barbershop", ms: "Kedai gunting rambut" },
    description: {
      en: "A sharp-suited barber with a striped pole and grooming products, printed life-size across a shop wall.",
      ms: "Tukang gunting bersut segak dengan tiang barber berjalur dan produk dandanan, dicetak dalam saiz sebenar merentasi dinding kedai.",
    },
    details: [
      { en: "Brand wall", ms: "Dinding jenama" },
      { en: "Life-size figure", ms: "Figura saiz sebenar" },
      directUv,
    ],
    image: {
      src: "/images/gallery/boss-barber.webp",
      alt: {
        en: "Life-size barber in a cream suit beside a gold and white barber pole",
        ms: "Tukang gunting saiz sebenar dalam sut krim di sebelah tiang barber emas dan putih",
      },
    },
    wallImage: {
      src: "/images/gallery/boss-barber-wall.webp",
      alt: {
        en: "The Boss Barber Empire shop wall with the crest, tools and barber figure",
        ms: "Dinding kedai Boss Barber Empire dengan logo, alatan dan figura tukang gunting",
      },
    },
    aspect: 0.589,
    drop: 0.05,
    status: "needs-confirmation",
  },
  {
    id: "stitch-moon",
    title: { en: "Stitch on the Moon", ms: "Stitch di Bulan" },
    category: "home-nature",
    space: { en: "Feature wall", ms: "Feature wall" },
    description: {
      en: "Stitch sitting on a crescent moon with a fishing rod and a glowing star, over a calm night sea.",
      ms: "Stitch duduk di atas bulan sabit dengan joran dan bintang bercahaya, di atas laut malam yang tenang.",
    },
    details: [{ en: "Night-sky colours", ms: "Warna langit malam" }, directUv],
    image: {
      src: "/images/gallery/stitch-moon.webp",
      alt: {
        en: "Stitch fishing from a crescent moon with a glowing star, in deep blues",
        ms: "Stitch memancing dari bulan sabit dengan bintang bercahaya, dalam warna biru gelap",
      },
    },
    wallImage: {
      src: "/images/gallery/stitch-moon-wall.webp",
      alt: {
        en: "The Stitch moon mural printed on a white wall",
        ms: "Mural Stitch di bulan dicetak di dinding putih",
      },
    },
    aspect: 0.75,
    drop: 0.02,
    status: "confirmed",
  },
  {
    id: "mountain-lake",
    title: { en: "Mountain Lake", ms: "Tasik di Pergunungan" },
    category: "home-nature",
    space: { en: "Living room", ms: "Ruang tamu" },
    description: {
      en: "Snow peaks mirrored in a still lake, one of a set of three printed above the sofa in soft morning light.",
      ms: "Gunung bersalji terpantul di tasik yang tenang, salah satu daripada set tiga cetakan di atas sofa, dalam cahaya pagi yang lembut.",
    },
    details: [
      { en: "Set of three", ms: "Set tiga keping" },
      { en: "Scenic print", ms: "Cetakan pemandangan" },
      directUv,
    ],
    image: {
      src: "/images/gallery/mountain-lake.webp",
      alt: {
        en: "Snow-capped mountain reflected in a still lake inside a dark border",
        ms: "Gunung bersalji terpantul di tasik yang tenang dalam bingkai gelap",
      },
    },
    wallImage: {
      src: "/images/gallery/mountain-lake-wall.webp",
      alt: {
        en: "Three mountain lake prints on a grey living room wall above a sofa",
        ms: "Tiga cetakan gunung dan tasik di dinding kelabu ruang tamu, di atas sofa",
      },
    },
    aspect: 0.684,
    drop: -0.03,
    status: "needs-confirmation",
  },
  {
    id: "village-sunset",
    title: { en: "Village Sunset", ms: "Senja di Kampung" },
    category: "home-nature",
    space: { en: "Feature wall", ms: "Feature wall" },
    description: {
      en: "A tiled-roof village house among coconut palms and banana leaves, with a garden path in warm evening light.",
      ms: "Rumah kampung beratap genting di celah pokok kelapa dan daun pisang, dengan lorong taman dalam cahaya petang yang hangat.",
    },
    details: [
      { en: "Scenic mural", ms: "Mural pemandangan" },
      { en: "Full-colour print", ms: "Cetakan penuh warna" },
      directUv,
    ],
    image: {
      src: "/images/gallery/village-sunset.webp",
      alt: {
        en: "Village house with a tiled roof among coconut palms at sunset",
        ms: "Rumah kampung beratap genting di celah pokok kelapa waktu senja",
      },
    },
    wallImage: {
      src: "/images/gallery/village-sunset-wall.webp",
      alt: {
        en: "The village mural printed freely across a white wall",
        ms: "Mural kampung dicetak bebas di dinding putih",
      },
    },
    aspect: 0.75,
    drop: 0.07,
    status: "needs-confirmation",
  },
];
