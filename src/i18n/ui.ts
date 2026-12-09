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
  opensWhatsapp: "(buka WhatsApp)",
  opensInstagram: "(buka Instagram)",
  opensGoogle: "(buka Google Maps)",
  pauseAutoplay: "Berhenti main automatik",
  playAutoplay: "Main automatik",
  nav: {
    main: "Utama",
    menu: "Menu",
    openMenu: "Buka menu",
    getQuote: "Dapatkan sebut harga",
    chatAria: "Chat dengan kami di WhatsApp (buka WhatsApp)",
    whatsappGreeting: "Hai Print Era! Saya nak tanya tentang cetakan dinding.",
    language: "Bahasa",
    switchTo: "Switch to English",
  },
  hero: {
    carouselLabel: "Dinding yang pernah kami cetak",
    finishedProject: "Projek siap",
    overview: "Ringkasan",
    details: "Detail",
    projectInfo: "Info projek",
    location: "Lokasi",
    askLikeThis: "Nak dinding macam ini",
    readMore: "Baca lagi",
    showLess: "Tutup",
    previous: "Projek sebelum",
    next: "Projek seterusnya",
    show: "Tunjuk",
    projectOf: (i: number, n: number) => `Projek ${i} daripada ${n}`,
    enquiry: (name: string) =>
      `Hai Print Era! Saya nampak dinding "${name}" di website anda dan nak buat yang macam tu.`,
  },
  video: {
    pause: "Pause video",
    play: "Main video",
  },
  highlights: {
    pause: "Berhenti tayangan",
    play: "Main tayangan",
  },
  showcase: {
    choose: "Pilih jenis dinding",
    previous: "Jenis sebelum",
    next: "Jenis seterusnya",
    show: "Tunjuk",
    itemOf: (i: number, n: number, title: string) =>
      `Jenis ${i} daripada ${n}: ${title}`,
  },
  materials: {
    illustration: "ilustrasi",
    previous: "Permukaan sebelum",
    next: "Permukaan seterusnya",
    pause: "Berhenti tayangan permukaan",
    play: "Main tayangan permukaan",
  },
  reviews: {
    pause: "Berhenti ulasan bergerak",
    play: "Main ulasan bergerak",
    rated: (n: number) => `Rating ${n} daripada 5`,
    ratedSentence: (n: number) => `Rating ${n} daripada 5.`,
  },
  projects: {
    rail: {
      front: "Artwork",
      back: "Info kerja",
      close: "Tutup",
      open: "Tekan untuk buka",
    },
    choosePrint: "pilih satu cetakan",
    show: "Tunjuk",
    onWall: "Di dinding pelanggan",
    onWallNote: "Hasil kerja sebenar, gambar diambil di lokasi.",
    printedBy: "Dicetak terus di dinding oleh Print Era",
    location: "Lokasi",
  },
  process: {
    stepItems: (n: string, count: number) => `Langkah ${n} · ${count} item`,
    step: "Langkah",
    insideFolder: "Dalam langkah ini",
    openHint: "Tekan folder atau mana-mana item di bawah untuk tengok.",
    open: "Buka",
    close: "Tutup",
    folderAria: (open: boolean, label: string, count: number) =>
      `${open ? "Tutup" : "Buka"} ${label}, ${count} item`,
    contents: (label: string) => `Isi ${label}`,
    itemCount: (n: number) => `${n} item`,
  },
  photos: {
    show: (i: number, caption?: string) =>
      `Tunjuk gambar ${i}${caption ? `: ${caption}` : ""}`,
    pause: "Berhenti tayangan gambar",
    play: "Main tayangan gambar",
  },
  form: {
    enterNumber: "Masukkan nombor",
    numbersOnly: "Nombor sahaja, contoh 7 atau 2.5",
    moreThanZero: "Mesti lebih daripada 0",
    name: "Masukkan nama anda",
    location: "Dinding di mana? Nama bandar pun cukup",
    chooseUnit: "Pilih unit",
    chooseSpace: "Pilih jenis ruang",
    optional: "tidak wajib",
    sending: "Sedang buka WhatsApp…",
  },
  footer: {
    backToTop: "Kembali ke atas",
    copyNumber: (n: string) => `Salin nombor WhatsApp kami, ${n}`,
    copied: "Nombor dah disalin",
    copyFailed: "Tak dapat salin",
    send: "Hantar di WhatsApp (buka WhatsApp)",
    opening: "sedang buka WhatsApp…",
    pin: "Tarik pin untuk koyakkan kertas",
    toTop: (brand: string) => `${brand}, kembali ke atas`,
  },
};

export const ui: Record<Locale, UiStrings> = { en, ms };
