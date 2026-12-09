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
    label: { en: "Home & Nature", ms: "Kediaman & Alam Semula Jadi" },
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
    ms: "Hasil cetakan dinding sebenar kami untuk kediaman, bilik sembahyang dan premis perniagaan. Tatal di sepanjang rel, kemudian buka mana-mana karya untuk melihatnya di dinding pelanggan.",
  },
  /** Adapted from the draft site's inspiration note. */
  disclaimer: {
    en: "Photos of finished Print Era jobs. Final artwork, scale and finish are agreed for each project. 3D and frame effects are printed visual effects.",
    ms: "Foto hasil kerja sebenar Print Era. Karya seni, saiz dan kemasan akhir dipersetujui bersama pelanggan bagi setiap projek. Kesan 3D dan bingkai ialah ilusi visual yang turut dicetak.",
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

const home: Localized = { en: "Home", ms: "Kediaman" };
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
      ms: "Berinspirasikan seni bina Masjid Nabawi di Madinah, karya ini membawa pandangan menyusuri deretan gerbang hitam dan gading menuju ke pintu yang disimbahi cahaya matahari. Cahaya tanglung yang hangat menyerlahkan ukiran emas yang halus pada tiang marmar putih. Susunannya yang simetri memberikan dimensi pada pemandangan, manakala pantulan lembut di sepanjang laluan tengah menghadirkan suasana yang tenang dan khusyuk.",
    },
    details: [
      { en: "Floor-to-ceiling mural", ms: "Mural dari lantai ke siling" },
      { en: "Fine gold detail", ms: "Ukiran emas yang halus" },
    ],
    image: {
      src: "/images/projects/madinah.webp",
      alt: {
        en: "Mural of the black-and-ivory arches of the Prophet’s Mosque printed on a living room wall, with the Print Era printer beside it",
        ms: "Mural gerbang hitam dan gading Masjid Nabawi yang dicetak pada dinding ruang tamu, dengan mesin cetak Print Era di sebelahnya",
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
      ms: "Mural khas ini kami cetak terus pada dinding restoran Nanas Thai. Direka seperti hantaran Instagram, ia memaparkan sepinggan pad Thai udang yang sedang dihidangkan kepada pelanggan. Bibir pinggan dan sekuntum orkid ungu seakan-akan terkeluar dari bingkai, menghasilkan ilusi 3D seolah-olah hidangan itu disajikan terus dari dinding.",
    },
    details: [
      { en: "3D illusion", ms: "Ilusi 3D" },
      { en: "Brand wall", ms: "Dinding identiti jenama" },
    ],
    image: {
      src: "/images/projects/nanas-thai.webp",
      alt: {
        en: "Restaurant wall printed like an Instagram post, with a woman offering a platter of prawn pad Thai that appears to come out of the frame",
        ms: "Dinding restoran yang dicetak seperti hantaran Instagram, memaparkan seorang wanita menghidangkan sepinggan pad Thai udang yang seolah-olah keluar dari bingkai",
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
    subtitle: { en: "Horses", ms: "Kuda" },
    category: "home-nature",
    service: "direct",
    space: home,
    location: "Klang, Selangor",
    description: {
      en: "We print this mural directly onto the wall, creating the illusion that water is splashing out of the gold frame and into the room. Seven horses gallop towards you, their hooves sending droplets beyond the frame’s edges for a striking sense of depth and movement.",
      ms: "Mural ini dicetak terus pada dinding dengan ilusi air yang memercik keluar dari bingkai emas ke dalam ruang. Tujuh ekor kuda berlari ke arah anda, kuku mereka memercikkan air melepasi tepi bingkai, menghasilkan kesan dimensi dan pergerakan yang memukau.",
    },
    details: [
      { en: "Printed 3D frame", ms: "Bingkai 3D bercetak" },
      { en: "Splash-out effect", ms: "Kesan percikan air" },
    ],
    image: {
      src: "/images/projects/seven-horses-splash.webp",
      alt: {
        en: "Seven galloping horses in a printed gold frame, with water splashing out of the frame onto a white wall",
        ms: "Tujuh ekor kuda berlari dalam bingkai emas yang dicetak, dengan air memercik keluar dari bingkai ke dinding putih",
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
      ms: "Buddha emas bersila di atas teratai berukir, diapit dua ekor merak berlatarkan puncak gunung berkabus dan air terjun. Karya ini dicetak terus pada dinding, menyerlahkan sinar hangat lingkaran cahaya serta warna biru dan hijau pekat pada bulu merak. Kata-kata hikmah tentang kesihatan dan rasa syukur menjadikannya tumpuan yang menenangkan untuk bilik sembahyang atau ruang meditasi.",
    },
    details: [
      { en: "Gold detail", ms: "Sentuhan emas" },
      { en: "Vivid colour", ms: "Warna yang hidup" },
    ],
    image: {
      src: "/images/projects/golden-buddha.webp",
      alt: {
        en: "Golden Buddha seated on a lotus between two peacocks, with misty mountains and waterfalls behind",
        ms: "Buddha emas bersila di atas teratai di antara dua ekor merak, berlatarkan gunung berkabus dan air terjun",
      },
    },
    accent: "brand-green",
    status: "confirmed",
  },
  {
    id: "radha-krishna",
    name: {
      en: "Radha & Krishna | Moonlit Devotion",
      ms: "Radha & Krishna | Kasih di Bawah Bulan",
    },
    title: { en: "Radha &", ms: "Radha &" },
    subtitle: { en: "Krishna", ms: "Krishna" },
    category: "devotional",
    service: "direct",
    space: home,
    location: "Muar, Johor",
    description: {
      en: "Beneath a flower-covered stone arch, Radha rests her head on Lord Krishna’s shoulder as he holds his golden flute. We print this devotional artwork directly onto your wall, where the arch frames a moonlit lake and gives the room the feeling of opening onto a quiet garden.",
      ms: "Di bawah gerbang batu yang dihiasi bunga-bungaan, Radha melentokkan kepala di bahu Dewa Krishna yang memegang seruling emas. Karya keagamaan ini dicetak terus pada dinding, dengan gerbang yang membingkai tasik bermandikan cahaya bulan, seolah-olah ruang itu terbuka ke sebuah taman yang damai.",
    },
    details: [
      { en: "Fine detail", ms: "Butiran halus" },
      { en: "Moonlit scene", ms: "Suasana malam bulan purnama" },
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
      ms: "Porsche 911 GT3 RS | Cetakan Dinding Bertema Sukan Permotoran",
    },
    title: { en: "Porsche", ms: "Porsche" },
    subtitle: { en: "911 GT3 RS", ms: "911 GT3 RS" },
    category: "home-nature",
    service: "direct",
    space: home,
    location: "Tampin, Negeri Sembilan",
    description: {
      en: "This custom mural places his portrait beside an ice-blue Porsche 911 GT3 RS. Close-ups of the headlight, alloy wheel and rear wing give the layout the feel of a motorsport poster, with his name in script beneath the car. We print the complete design directly onto the wall.",
      ms: "Mural khas ini menampilkan potret pemiliknya di sisi Porsche 911 GT3 RS berwarna biru ais. Gambar dekat lampu hadapan, rim aloi dan sayap belakang memberikan gaya poster sukan permotoran, lengkap dengan nama pemilik dalam tulisan sambung di bawah kereta. Keseluruhan rekaan dicetak terus pada dinding.",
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
      ms: "Untuk Nanas Thai di Paradigm Mall Johor Bahru, kami menghasilkan cetakan UV panorama tepian sungai Thailand pada satu siri panel dinding berkilat. Menara kuil, perahu tradisional dan bunga orkid membingkai logo restoran dalam suasana senja yang hangat. Panel yang sepadan pada dinding bersebelahan menyambung pemandangan di sudut, sekali gus menyatukan keseluruhan ruang makan.",
    },
    details: [
      { en: "Glossy wall panels", ms: "Panel dinding berkilat" },
      { en: "Wraps the corner", ms: "Bersambung di sudut" },
    ],
    image: {
      src: "/images/projects/scenes-of-thailand.webp",
      alt: {
        en: "Restaurant dining area with a Thai riverside panorama and the Nanas Thai logo printed across glossy wall panels",
        ms: "Ruang makan restoran dengan panorama tepian sungai Thailand dan logo Nanas Thai yang dicetak pada panel dinding berkilat",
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
      ms: "Lingkaran cahaya keemasan membingkai wajah Buddha yang tenang, manakala sekuntum teratai merah jambu terletak pada lipatan jubahnya yang berwarna gading. Bayang halus di bawah kelopak dan daun memberikan panel cetakan UV ini kemasan seakan batu ukiran, menjadikannya tumpuan yang menenangkan untuk bilik sembahyang atau ruang meditasi.",
    },
    details: [
      { en: "Carved-stone look", ms: "Kemasan seakan batu ukiran" },
      { en: "UV-printed panel", ms: "Panel cetakan UV" },
    ],
    image: {
      src: "/images/projects/buddha-lotus.webp",
      alt: {
        en: "Wall panel of a serene Buddha with a golden halo and a pink lotus, in soft stone tones",
        ms: "Panel dinding Buddha yang tenang dengan lingkaran cahaya keemasan dan teratai merah jambu, dalam ton batu yang lembut",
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
      ms: "Potret ceria Bayi Murugan memenuhi dinding, ditemani meraknya dalam warna biru pekat dan hijau zamrud. Di hadapan, figura Murugan yang lebih kecil memegang Vel emas sambil berdiri di antara bulu ekor merak yang mengembang. Susunan berlapis memberikan dimensi pada karya ini, manakala renungannya yang mendongak menarik perhatian kembali kepada senyumannya.",
    },
    details: [
      { en: "Layered composition", ms: "Susunan berlapis" },
      { en: "Vivid colour", ms: "Warna yang hidup" },
    ],
    image: {
      src: "/images/projects/baby-murugan.webp",
      alt: {
        en: "Wall print of a smiling Baby Murugan beside a blue peacock, with a smaller Murugan holding a golden Vel",
        ms: "Cetakan dinding Bayi Murugan yang tersenyum di sebelah merak biru, dengan Murugan yang lebih kecil memegang Vel emas",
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
      ms: "Logo jata emas dan peralatan gunting rambut dicetak pada dinding kedai dalam skala besar, menyambut setiap pelanggan yang melangkah masuk.",
    },
    details: [
      { en: "Brand wall", ms: "Dinding identiti jenama" },
      { en: "Metallic-look print", ms: "Cetakan kesan metalik" },
    ],
    image: {
      src: "/images/projects/boss-barber-crest.webp",
      alt: {
        en: "Gold Boss Barber Empire crest with a brush, clippers, scissors and comb printed on a barbershop wall",
        ms: "Jata emas Boss Barber Empire dengan berus, pemotong rambut, gunting dan sikat dicetak pada dinding kedai gunting rambut",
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
      ms: "Panel Ganesha dari lantai ke siling dengan kemasan seakan ukiran timbul, dicetak terus pada dinding di sisi tangga.",
    },
    details: [
      panelSeries,
      { en: "Carved-relief look", ms: "Kemasan ukiran timbul" },
      { en: "Floor to ceiling", ms: "Lantai ke siling" },
    ],
    image: {
      src: "/images/gallery/ganesha-panel.webp",
      alt: {
        en: "Tall Ganesha panel in orange and gold with a carved-relief look",
        ms: "Panel Ganesha tinggi berwarna jingga dan emas dengan kemasan seakan ukiran timbul",
      },
    },
    wallImage: {
      src: "/images/gallery/ganesha-panel-wall.webp",
      alt: {
        en: "The Ganesha panel on a narrow wall next to a staircase",
        ms: "Panel Ganesha pada dinding sempit di sisi tangga",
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
    space: { en: "Home", ms: "Kediaman" },
    location: "Kubang Semang, Pulau Pinang",
    description: {
      en: "A calm Buddha with a pink lotus and drifting leaves, in soft stone tones with a sculpted-relief look.",
      ms: "Buddha yang tenang dengan teratai merah jambu dan daun berguguran, dalam rona batu yang lembut dan kemasan seakan ukiran timbul.",
    },
    details: [
      panelSeries,
      { en: "Sculpted-relief look", ms: "Kemasan ukiran timbul" },
      { en: "Soft stone tones", ms: "Rona batu yang lembut" },
    ],
    image: {
      src: "/images/gallery/buddha-panel.webp",
      alt: {
        en: "Buddha panel in white stone tones with a pink lotus and leaves",
        ms: "Panel Buddha dalam rona batu putih dengan teratai merah jambu dan dedaun",
      },
    },
    wallImage: {
      src: "/images/gallery/buddha-panel-wall.webp",
      alt: {
        en: "The Buddha panel on a white wall above a small altar table",
        ms: "Panel Buddha pada dinding putih di atas meja altar kecil",
      },
    },
    aspect: 0.522,
    tag: hotSelling,
    drop: 0.08,
    status: "confirmed",
  },
  {
    id: "tree-of-life",
    title: { en: "Tree of Life", ms: "Pohon Kehidupan" },
    category: "premium-wall-panel",
    space: { en: "Prayer corner", ms: "Sudut sembahyang" },
    description: {
      en: "A golden tree with a serene face in its canopy and a cow and calf at its roots, on a deep black ground.",
      ms: "Pohon emas dengan wajah yang tenang pada rimbunan daunnya, serta seekor lembu dan anaknya di pangkal akar, berlatarkan warna hitam pekat.",
    },
    details: [
      panelSeries,
      { en: "Gold on black", ms: "Emas berlatarkan hitam" },
      { en: "Metallic-look print", ms: "Cetakan kesan metalik" },
    ],
    image: {
      src: "/images/gallery/tree-of-life.webp",
      alt: {
        en: "Golden tree of life with a face in the canopy and a cow and calf below, on black",
        ms: "Pohon kehidupan emas dengan wajah pada rimbunan daun serta lembu dan anaknya di bawah, berlatarkan hitam",
      },
    },
    wallImage: {
      src: "/images/gallery/tree-of-life-wall.webp",
      alt: {
        en: "The tree of life panel on a white wall beside a doorway",
        ms: "Panel pohon kehidupan pada dinding putih di sebelah pintu",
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
    space: { en: "Home", ms: "Kediaman" },
    location: "Klang, Selangor",
    description: {
      en: "A joyful Baby Murugan with his peacock in deep blue and emerald green, and a smaller Murugan holding his golden Vel among the tail feathers.",
      ms: "Bayi Murugan yang ceria bersama meraknya dalam warna biru pekat dan hijau zamrud, serta figura Murugan yang lebih kecil memegang Vel emas di antara bulu ekor merak.",
    },
    details: [{ en: "Layered composition", ms: "Susunan berlapis" }, directUv],
    image: {
      src: "/images/gallery/baby-murugan.webp",
      alt: {
        en: "Baby Murugan smiling beside a blue peacock, printed on a white wall",
        ms: "Bayi Murugan tersenyum di sebelah merak biru, dicetak pada dinding putih",
      },
    },
    wallImage: {
      src: "/images/gallery/baby-murugan-wall.webp",
      alt: {
        en: "The Baby Murugan print on a white wall above a power socket",
        ms: "Cetakan Bayi Murugan pada dinding putih di atas soket elektrik",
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
    space: { en: "Hallway", ms: "Laluan rumah" },
    description: {
      en: "Lord Shiva against a blazing cosmic sky, inside an ornate frame that is printed too. No nails, no bulky frame.",
      ms: "Dewa Shiva berlatarkan langit kosmik yang menyala, dalam bingkai berhias yang turut dicetak. Tanpa paku, tanpa bingkai yang berat.",
    },
    details: [
      { en: "Printed frame", ms: "Bingkai bercetak" },
      { en: "Vivid colour", ms: "Warna yang hidup" },
      directUv,
    ],
    image: {
      src: "/images/gallery/shiva.webp",
      alt: {
        en: "Lord Shiva against a fiery blue and orange sky inside a printed ornate frame",
        ms: "Dewa Shiva berlatarkan langit biru dan jingga yang menyala, dalam bingkai berhias bercetak",
      },
    },
    wallImage: {
      src: "/images/gallery/shiva-wall.webp",
      alt: {
        en: "The Shiva print on a hallway wall next to two other devotional prints",
        ms: "Cetakan Shiva pada dinding laluan, bersebelahan dua cetakan keagamaan lain",
      },
    },
    aspect: 0.778,
    drop: 0.1,
    status: "needs-confirmation",
  },
  {
    id: "adiyogi",
    title: { en: "Adiyogi at Dusk", ms: "Adiyogi di Kala Senja" },
    category: "devotional",
    space: { en: "Feature wall", ms: "Dinding tema" },
    description: {
      en: "The Adiyogi figure under a glowing halo and a starry dusk sky, above a lit temple on a mountainside.",
      ms: "Figura Adiyogi di bawah lingkaran cahaya yang bersinar dan langit senja berbintang, menaungi kuil yang bercahaya di lereng gunung.",
    },
    details: [{ en: "Night-sky colours", ms: "Warna langit malam" }, directUv],
    image: {
      src: "/images/gallery/adiyogi.webp",
      alt: {
        en: "Adiyogi figure with a glowing halo over a lit mountain temple at dusk",
        ms: "Figura Adiyogi dengan lingkaran cahaya di atas kuil gunung yang bercahaya pada waktu senja",
      },
    },
    wallImage: {
      src: "/images/gallery/adiyogi-wall.webp",
      alt: {
        en: "The Adiyogi print on a wall beside wooden slats and a kitchen cabinet",
        ms: "Cetakan Adiyogi pada dinding bersebelahan panel kayu dan kabinet dapur",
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
      ms: "Radha dan Krishna di bawah gerbang yang disinari cahaya bulan, dikelilingi bunga-bungaan dan dibingkai ukiran kayu yang turut dicetak.",
    },
    details: [
      { en: "Printed carved frame", ms: "Bingkai ukiran bercetak" },
      { en: "Fine detail", ms: "Butiran halus" },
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
    title: { en: "Sacred Tree & Cow", ms: "Pohon Suci & Lembu" },
    category: "devotional",
    space: { en: "Feature wall", ms: "Dinding tema" },
    description: {
      en: "A sculpted-look tree with a decorated cow and calf beneath it, standing among pink lotuses with a peacock at its side.",
      ms: "Pohon berkemasan seakan ukiran dengan seekor lembu berhias dan anaknya di bawahnya, berdiri di antara teratai merah jambu dan seekor merak di sisi.",
    },
    details: [
      { en: "Carved-relief look", ms: "Kemasan ukiran timbul" },
      directUv,
    ],
    image: {
      src: "/images/gallery/tree-of-life-cow.webp",
      alt: {
        en: "Tree with a decorated cow and calf among pink lotuses, printed on a white wall",
        ms: "Pohon dengan lembu berhias dan anaknya di antara teratai merah jambu, dicetak pada dinding putih",
      },
    },
    wallImage: {
      src: "/images/gallery/tree-of-life-cow-wall.webp",
      alt: {
        en: "The sacred tree print on a white wall beside a doorway",
        ms: "Cetakan pohon suci pada dinding putih di sebelah pintu",
      },
    },
    aspect: 0.75,
    drop: 0.06,
    status: "confirmed",
  },
  {
    id: "green-buddha",
    title: { en: "Jade Buddha & Koi", ms: "Buddha Jed & Koi" },
    category: "devotional",
    space: { en: "Feature wall", ms: "Dinding tema" },
    description: {
      en: "A jade-green Buddha in meditation on a lotus, with a golden halo, koi fish and splashing water around him.",
      ms: "Buddha berwarna hijau jed sedang bermeditasi di atas teratai, dengan lingkaran cahaya keemasan, ikan koi dan percikan air di sekelilingnya.",
    },
    details: [{ en: "Splash effect", ms: "Kesan percikan air" }, directUv],
    image: {
      src: "/images/gallery/green-buddha.webp",
      alt: {
        en: "Jade-green Buddha meditating on a lotus with koi fish and a golden halo",
        ms: "Buddha hijau jed bermeditasi di atas teratai dengan ikan koi dan lingkaran cahaya keemasan",
      },
    },
    wallImage: {
      src: "/images/gallery/green-buddha-wall.webp",
      alt: {
        en: "The jade Buddha print on a white wall",
        ms: "Cetakan Buddha jed pada dinding putih",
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
    space: { en: "Feature wall", ms: "Dinding tema" },
    description: {
      en: "A blue hand raising a trishul against flowing red cloth, inside a printed wooden frame above a prayer candle.",
      ms: "Tangan biru mengangkat trishul berlatarkan kain merah yang beralun, dalam bingkai kayu bercetak di atas lilin sembahyang.",
    },
    details: [{ en: "Printed frame", ms: "Bingkai bercetak" }, directUv],
    image: {
      src: "/images/gallery/trishul.webp",
      alt: {
        en: "Blue hand holding a trishul against red cloth inside a printed wooden frame",
        ms: "Tangan biru memegang trishul berlatarkan kain merah dalam bingkai kayu bercetak",
      },
    },
    wallImage: {
      src: "/images/gallery/trishul-wall.webp",
      alt: {
        en: "The trishul print on a white wall above a lit candle",
        ms: "Cetakan trishul pada dinding putih di atas lilin yang menyala",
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
      ms: "Tukang gunting bersut kemas bersama tiang berjalur dan produk dandanan rambut, dicetak dalam saiz sebenar pada dinding kedai.",
    },
    details: [
      { en: "Brand wall", ms: "Dinding identiti jenama" },
      { en: "Life-size figure", ms: "Figura saiz sebenar" },
      directUv,
    ],
    image: {
      src: "/images/gallery/boss-barber.webp",
      alt: {
        en: "Life-size barber in a cream suit beside a gold and white barber pole",
        ms: "Tukang gunting saiz sebenar dalam sut krim di sebelah tiang gunting rambut emas dan putih",
      },
    },
    wallImage: {
      src: "/images/gallery/boss-barber-wall.webp",
      alt: {
        en: "The Boss Barber Empire shop wall with the crest, tools and barber figure",
        ms: "Dinding kedai Boss Barber Empire dengan jata, peralatan dan figura tukang gunting",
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
    space: { en: "Feature wall", ms: "Dinding tema" },
    description: {
      en: "Stitch sitting on a crescent moon with a fishing rod and a glowing star, over a calm night sea.",
      ms: "Stitch duduk di atas bulan sabit sambil memegang joran, dikelilingi bintang bergemerlapan di atas laut malam yang tenang.",
    },
    details: [{ en: "Night-sky colours", ms: "Warna langit malam" }, directUv],
    image: {
      src: "/images/gallery/stitch-moon.webp",
      alt: {
        en: "Stitch fishing from a crescent moon with a glowing star, in deep blues",
        ms: "Stitch memancing dari bulan sabit dikelilingi bintang bergemerlapan, dalam warna biru pekat",
      },
    },
    wallImage: {
      src: "/images/gallery/stitch-moon-wall.webp",
      alt: {
        en: "The Stitch moon mural printed on a white wall",
        ms: "Mural Stitch di bulan dicetak pada dinding putih",
      },
    },
    aspect: 0.75,
    drop: 0.02,
    status: "confirmed",
  },
  {
    id: "mountain-lake",
    title: { en: "Mountain Lake", ms: "Tasik Pergunungan" },
    category: "home-nature",
    space: { en: "Living room", ms: "Ruang tamu" },
    description: {
      en: "Snow peaks mirrored in a still lake, one of a set of three printed above the sofa in soft morning light.",
      ms: "Puncak gunung bersalji terpantul pada tasik yang tenang, sebahagian daripada set tiga cetakan di atas sofa dalam suasana pagi yang lembut.",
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
        ms: "Gunung bersalji terpantul pada tasik yang tenang dalam bingkai gelap",
      },
    },
    wallImage: {
      src: "/images/gallery/mountain-lake-wall.webp",
      alt: {
        en: "Three mountain lake prints on a grey living room wall above a sofa",
        ms: "Tiga cetakan pemandangan tasik dan gunung pada dinding kelabu ruang tamu, di atas sofa",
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
    space: { en: "Feature wall", ms: "Dinding tema" },
    description: {
      en: "A tiled-roof village house among coconut palms and banana leaves, with a garden path in warm evening light.",
      ms: "Rumah kampung beratap genting di celah pohon kelapa dan pokok pisang, dengan denai taman dalam suasana petang yang hangat.",
    },
    details: [
      { en: "Scenic mural", ms: "Mural pemandangan" },
      { en: "Full-colour print", ms: "Cetakan warna penuh" },
      directUv,
    ],
    image: {
      src: "/images/gallery/village-sunset.webp",
      alt: {
        en: "Village house with a tiled roof among coconut palms at sunset",
        ms: "Rumah kampung beratap genting di celah pohon kelapa pada waktu senja",
      },
    },
    wallImage: {
      src: "/images/gallery/village-sunset-wall.webp",
      alt: {
        en: "The village mural printed freely across a white wall",
        ms: "Mural kampung yang dicetak bebas tanpa bingkai pada dinding putih",
      },
    },
    aspect: 0.75,
    drop: 0.07,
    status: "needs-confirmation",
  },
];
