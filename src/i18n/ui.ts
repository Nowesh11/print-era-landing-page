import type { Locale } from "./locales";

/**
 * Interface text: buttons, labels, hints and screen reader text that
 * isn't page copy. Page copy lives in `src/content/`.
 */
const en = {
  skipToContent: "Skip to content",
  opensWhatsapp: "(opens WhatsApp)",
  opensInstagram: "(opens Instagram)",
  opensGoogle: "(opens Google Maps)",
  pauseAutoplay: "Pause autoplay",
  playAutoplay: "Play autoplay",
  nav: {
    main: "Main",
    menu: "Menu",
    openMenu: "Open menu",
    getQuote: "Get a quote",
    chatAria: "Chat with us on WhatsApp (opens WhatsApp)",
    whatsappGreeting:
      "Hi Print Era! I would like to ask about printing on my wall.",
    language: "Language",
    switchTo: "Tukar ke Bahasa Melayu",
  },
  hero: {
    carouselLabel: "Walls we have printed",
    finishedProject: "Finished project",
    overview: "Overview",
    details: "Details",
    projectInfo: "Project info",
    location: "Location",
    askLikeThis: "Ask about a wall like this",
    readMore: "Read more",
    showLess: "Show less",
    previous: "Previous project",
    next: "Next project",
    show: "Show",
    projectOf: (i: number, n: number) => `Project ${i} of ${n}`,
    enquiry: (name: string) =>
      `Hi Print Era! I saw the "${name}" wall on your website and would like something similar.`,
  },
  video: {
    pause: "Pause the video",
    play: "Play the video",
  },
  highlights: {
    pause: "Pause the highlights",
    play: "Play the highlights",
  },
  showcase: {
    choose: "Choose a type of wall",
    previous: "Previous type",
    next: "Next type",
    show: "Show",
    itemOf: (i: number, n: number, title: string) =>
      `Type ${i} of ${n}: ${title}`,
  },
  materials: {
    illustration: "illustration",
    previous: "Previous surface",
    next: "Next surface",
    pause: "Pause the surfaces",
    play: "Play the surfaces",
  },
  reviews: {
    pause: "Pause the scrolling reviews",
    play: "Play the scrolling reviews",
    rated: (n: number) => `Rated ${n} out of 5`,
    ratedSentence: (n: number) => `Rated ${n} out of 5.`,
  },
  projects: {
    rail: {
      front: "Artwork",
      back: "Job card",
      close: "Close",
      open: "Tap to open",
    },
    choosePrint: "choose a print",
    show: "Show",
    onWall: "On the client’s wall",
    onWallNote: "The finished job, photographed on site.",
    printedBy: "Printed directly on the wall by Print Era",
    location: "Location",
  },
  process: {
    stepItems: (n: string, count: number) => `Step ${n} · ${count} items`,
    step: "Step",
    insideFolder: "Inside this step",
    openHint: "Tap the folder or any item below to see it.",
    open: "Open",
    close: "Close",
    folderAria: (open: boolean, label: string, count: number) =>
      `${open ? "Close" : "Open"} ${label}, ${count} items`,
    contents: (label: string) => `${label} contents`,
    itemCount: (n: number) => `${n} ${n === 1 ? "item" : "items"}`,
  },
  photos: {
    show: (i: number, caption?: string) =>
      `Show photo ${i}${caption ? `: ${caption}` : ""}`,
    pause: "Pause the photos",
    play: "Play the photos",
  },
  form: {
    enterNumber: "Enter a number",
    numbersOnly: "Use numbers only, e.g. 7 or 2.5",
    moreThanZero: "Must be more than 0",
    name: "Tell us your name",
    location: "Where is the wall? A city is enough",
    chooseUnit: "Choose a unit",
    chooseSpace: "Choose your space",
    optional: "optional",
    sending: "Opening WhatsApp…",
  },
  footer: {
    backToTop: "Back to top",
    copyNumber: (n: string) => `Copy our WhatsApp number, ${n}`,
    copied: "Number copied",
    copyFailed: "Copy failed",
    send: "Send on WhatsApp (opens WhatsApp)",
    opening: "opening WhatsApp…",
    pin: "Pull the pin to tear a new edge",
    toTop: (brand: string) => `${brand}, back to top`,
  },
};

export type UiStrings = typeof en;

const ms: UiStrings = {
  skipToContent: "Terus ke kandungan",
  opensWhatsapp: "(dibuka dalam WhatsApp)",
  opensInstagram: "(dibuka dalam Instagram)",
  opensGoogle: "(dibuka dalam Google Maps)",
  pauseAutoplay: "Hentikan main automatik",
  playAutoplay: "Mainkan secara automatik",
  nav: {
    main: "Utama",
    menu: "Menu",
    openMenu: "Buka menu",
    getQuote: "Minta sebut harga",
    chatAria: "Hubungi kami melalui WhatsApp (dibuka dalam WhatsApp)",
    whatsappGreeting:
      "Hai Print Era! Saya berminat untuk mendapatkan maklumat tentang cetakan dinding.",
    language: "Bahasa",
    switchTo: "Switch to English",
  },
  hero: {
    carouselLabel: "Antara dinding yang telah kami siapkan",
    finishedProject: "Hasil siap",
    overview: "Gambaran",
    details: "Perincian",
    projectInfo: "Maklumat projek",
    location: "Lokasi",
    askLikeThis: "Saya mahu dinding seperti ini",
    readMore: "Baca selanjutnya",
    showLess: "Ringkaskan",
    previous: "Projek sebelum",
    next: "Projek seterusnya",
    show: "Lihat",
    projectOf: (i: number, n: number) => `Projek ${i} daripada ${n}`,
    enquiry: (name: string) =>
      `Hai Print Era! Saya tertarik dengan dinding "${name}" di laman web anda dan ingin buat yang seumpamanya.`,
  },
  video: {
    pause: "Hentikan video",
    play: "Mainkan video",
  },
  highlights: {
    pause: "Hentikan paparan sorotan",
    play: "Mainkan paparan sorotan",
  },
  showcase: {
    choose: "Pilih jenis dinding",
    previous: "Jenis sebelum",
    next: "Jenis seterusnya",
    show: "Lihat",
    itemOf: (i: number, n: number, title: string) =>
      `Jenis ${i} daripada ${n}: ${title}`,
  },
  materials: {
    illustration: "gambaran ilustrasi",
    previous: "Permukaan sebelum",
    next: "Permukaan seterusnya",
    pause: "Hentikan paparan permukaan",
    play: "Mainkan paparan permukaan",
  },
  reviews: {
    pause: "Hentikan tatalan ulasan",
    play: "Mainkan tatalan ulasan",
    rated: (n: number) => `Penilaian ${n} daripada 5`,
    ratedSentence: (n: number) => `Penilaian ${n} daripada 5.`,
  },
  projects: {
    rail: {
      front: "Karya seni",
      back: "Butiran kerja",
      close: "Tutup",
      open: "Sentuh untuk buka",
    },
    choosePrint: "pilih satu cetakan",
    show: "Lihat",
    onWall: "Di premis pelanggan",
    onWallNote: "Hasil kerja sebenar, dirakam di lokasi.",
    printedBy: "Dicetak terus pada dinding oleh Print Era",
    location: "Lokasi",
  },
  process: {
    stepItems: (n: string, count: number) => `Langkah ${n} · ${count} item`,
    step: "Langkah",
    insideFolder: "Isi langkah ini",
    openHint: "Sentuh folder atau mana-mana item di bawah untuk melihatnya.",
    open: "Buka",
    close: "Tutup",
    folderAria: (open: boolean, label: string, count: number) =>
      `${open ? "Tutup" : "Buka"} ${label}, ${count} item`,
    contents: (label: string) => `Isi ${label}`,
    itemCount: (n: number) => `${n} item`,
  },
  photos: {
    show: (i: number, caption?: string) =>
      `Lihat foto ${i}${caption ? `: ${caption}` : ""}`,
    pause: "Hentikan paparan foto",
    play: "Mainkan paparan foto",
  },
  form: {
    enterNumber: "Sila masukkan nombor",
    numbersOnly: "Masukkan angka sahaja, contohnya 7 atau 2.5",
    moreThanZero: "Nilai mestilah melebihi 0",
    name: "Sila nyatakan nama anda",
    location: "Di manakah lokasi dinding? Cukup sekadar nama bandar",
    chooseUnit: "Sila pilih unit",
    chooseSpace: "Sila pilih jenis ruang",
    optional: "tidak wajib",
    sending: "Sedang membuka WhatsApp…",
  },
  footer: {
    backToTop: "Kembali ke atas",
    copyNumber: (n: string) => `Salin nombor WhatsApp kami, ${n}`,
    copied: "Nombor telah disalin",
    copyFailed: "Nombor tidak dapat disalin",
    send: "Hantar melalui WhatsApp (dibuka dalam WhatsApp)",
    opening: "sedang membuka WhatsApp…",
    pin: "Tarik pin untuk mengoyakkan sisi baharu",
    toTop: (brand: string) => `${brand}, kembali ke atas`,
  },
};

export const ui: Record<Locale, UiStrings> = { en, ms };
