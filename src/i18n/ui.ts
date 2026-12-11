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
  carousel: "carousel",
  pictureRail: "picture rail gallery",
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
    swipe: "Swipe",
    swipeLabel: "Swipe to the next wall",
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
  skipToContent: "Langkau ke kandungan utama",
  opensWhatsapp: "(membuka WhatsApp)",
  opensInstagram: "(membuka Instagram)",
  opensGoogle: "(membuka Google Maps)",
  pauseAutoplay: "Jeda main automatik",
  playAutoplay: "Mainkan secara automatik",
  carousel: "karusel",
  pictureRail: "galeri rel gambar",
  nav: {
    main: "Utama",
    menu: "Menu",
    openMenu: "Buka menu",
    getQuote: "Dapatkan sebut harga",
    chatAria: "Hubungi kami melalui WhatsApp (membuka WhatsApp)",
    whatsappGreeting:
      "Hai Print Era! Saya ingin bertanya tentang cetakan untuk dinding saya.",
    language: "Bahasa",
    switchTo: "Switch to English",
  },
  hero: {
    carouselLabel: "Dinding yang pernah kami cetak",
    finishedProject: "Projek siap",
    overview: "Ringkasan",
    details: "Butiran",
    projectInfo: "Maklumat projek",
    location: "Lokasi",
    askLikeThis: "Tanya tentang dinding seperti ini",
    readMore: "Baca selanjutnya",
    showLess: "Ringkaskan",
    previous: "Projek sebelumnya",
    next: "Projek seterusnya",
    swipe: "Leret",
    swipeLabel: "Leret ke dinding seterusnya",
    show: "Papar",
    projectOf: (i: number, n: number) => `Projek ${i} daripada ${n}`,
    enquiry: (name: string) =>
      `Hai Print Era! Saya melihat dinding "${name}" di laman web anda dan berminat untuk membuat rekaan yang serupa.`,
  },
  video: {
    pause: "Jeda video",
    play: "Mainkan video",
  },
  highlights: {
    pause: "Jeda sorotan",
    play: "Mainkan sorotan",
  },
  showcase: {
    choose: "Pilih jenis dinding",
    previous: "Jenis sebelumnya",
    next: "Jenis seterusnya",
    show: "Papar",
    itemOf: (i: number, n: number, title: string) =>
      `Jenis ${i} daripada ${n}: ${title}`,
  },
  materials: {
    illustration: "ilustrasi",
    previous: "Permukaan sebelumnya",
    next: "Permukaan seterusnya",
    pause: "Jeda tayangan permukaan",
    play: "Mainkan tayangan permukaan",
  },
  reviews: {
    pause: "Jeda ulasan yang bergerak",
    play: "Mainkan ulasan yang bergerak",
    rated: (n: number) => `Penilaian ${n} daripada 5`,
    ratedSentence: (n: number) => `Penilaian ${n} daripada 5.`,
  },
  projects: {
    rail: {
      front: "Karya",
      back: "Butiran projek",
      close: "Tutup",
      open: "Ketik untuk membuka",
    },
    choosePrint: "pilih cetakan",
    show: "Papar",
    onWall: "Di dinding pelanggan",
    onWallNote: "Hasil kerja sebenar, dirakam di lokasi pelanggan.",
    printedBy: "Dicetak terus di dinding oleh Print Era",
    location: "Lokasi",
  },
  process: {
    stepItems: (n: string, count: number) => `Langkah ${n} · ${count} item`,
    step: "Langkah",
    insideFolder: "Kandungan langkah ini",
    openHint: "Ketik folder atau mana-mana item di bawah untuk melihatnya.",
    open: "Buka",
    close: "Tutup",
    folderAria: (open: boolean, label: string, count: number) =>
      `${open ? "Tutup" : "Buka"} ${label}, ${count} item`,
    contents: (label: string) => `Isi ${label}`,
    itemCount: (n: number) => `${n} item`,
  },
  photos: {
    show: (i: number, caption?: string) =>
      `Papar gambar ${i}${caption ? `: ${caption}` : ""}`,
    pause: "Jeda tayangan gambar",
    play: "Mainkan tayangan gambar",
  },
  form: {
    enterNumber: "Masukkan nombor",
    numbersOnly: "Masukkan nombor sahaja, contohnya 7 atau 2.5",
    moreThanZero: "Nilai mestilah lebih daripada 0",
    name: "Masukkan nama anda",
    location: "Di manakah lokasi dinding? Nama bandar sudah memadai",
    chooseUnit: "Pilih unit",
    chooseSpace: "Pilih jenis ruang",
    optional: "pilihan",
    sending: "Membuka WhatsApp…",
  },
  footer: {
    backToTop: "Kembali ke atas",
    copyNumber: (n: string) => `Salin nombor WhatsApp kami, ${n}`,
    copied: "Nombor telah disalin",
    copyFailed: "Gagal menyalin nombor",
    send: "Hantar melalui WhatsApp (membuka WhatsApp)",
    opening: "membuka WhatsApp…",
    pin: "Tarik pin untuk mengoyakkan tepi kertas yang baharu",
    toTop: (brand: string) => `${brand}, kembali ke atas`,
  },
};

export const ui: Record<Locale, UiStrings> = { en, ms };
