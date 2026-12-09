import type { Localized } from "@/i18n/locales";

/** Section 9: FAQs. Questions and answers from the draft site. */
export const faqSection = {
  eyebrow: {
    en: "A few things to know",
    ms: "Perkara yang perlu anda tahu",
  },
  title: [
    { en: "Good questions.", ms: "Ada soalan?" },
    { en: "Clear answers.", ms: "Kami ada jawapannya." },
  ],
  intro: {
    en: "Tap a question and we’ll answer it here. Anything else, ask us directly on WhatsApp.",
    ms: "Ketik pada soalan dan jawapannya akan dipaparkan di sini. Ada pertanyaan lain? Hubungi kami terus melalui WhatsApp.",
  },
  ask: { en: "Ask on WhatsApp", ms: "Tanya melalui WhatsApp" },
  askMessage: {
    en: "Hi Print Era! I have a question about wall printing.",
    ms: "Hai Print Era! Saya ada soalan tentang cetakan dinding.",
  },
  chatSubtitle: {
    en: "Answers to the questions we hear most",
    ms: "Jawapan kepada soalan yang paling kerap kami terima",
  },
  notFound: {
    en: "Didn’t find your question?",
    ms: "Tidak menemui soalan anda?",
  },
  message: {
    en: "Message us on WhatsApp",
    ms: "Hubungi kami di WhatsApp",
  },
} as const;

export const faqs: readonly { q: Localized; a: Localized }[] = [
  {
    q: {
      en: "Is this wallpaper or a sticker?",
      ms: "Adakah ini kertas dinding atau pelekat?",
    },
    a: {
      en: "No. The artwork is printed directly onto the wall using a UV wall printer. There is no wallpaper sheet or sticker layer.",
      ms: "Bukan. Karya seni dicetak terus pada dinding menggunakan mesin cetak dinding UV. Tiada lapisan kertas dinding atau pelekat.",
    },
  },
  {
    q: {
      en: "Can I customise my own design?",
      ms: "Bolehkah saya menggunakan rekaan sendiri?",
    },
    a: {
      en: "Yes. Share your idea, reference image or artwork with us. We customise the design for your wall and review a mockup with you before printing.",
      ms: "Boleh. Kongsikan idea, gambar rujukan atau karya seni anda. Kami akan menyesuaikan rekaan dengan dinding anda dan menyemak mockup bersama anda sebelum proses cetakan.",
    },
  },
  {
    q: {
      en: "How do I get a price?",
      ms: "Bagaimanakah cara mendapatkan harga?",
    },
    a: {
      en: "Send your wall width and height, a photo of the wall, your location and your preferred design. We'll assess your requirements and provide a personalised quotation.",
      ms: "Hantarkan lebar dan tinggi dinding, gambar dinding, lokasi serta rekaan pilihan anda. Kami akan menilai keperluan anda dan menyediakan sebut harga yang khusus untuk anda.",
    },
  },
  {
    q: {
      en: "Do you visit the site before quoting?",
      ms: "Adakah pihak anda melawat tapak sebelum memberi sebut harga?",
    },
    a: {
      en: "Our initial consultation and site assessment are done online using your wall photos and measurements. We will advise you on wall preparation and the space needed for our equipment.",
      ms: "Konsultasi awal dan penilaian tapak kami dijalankan secara dalam talian berdasarkan gambar dan ukuran dinding anda. Kami akan menasihati anda tentang persediaan dinding dan ruang yang diperlukan untuk peralatan kami.",
    },
  },
  {
    q: {
      en: "Is the 3D effect physically raised?",
      ms: "Adakah kesan 3D itu benar-benar timbul?",
    },
    a: {
      en: "The depth is a visual effect in the printed artwork. Designs can look sculpted, embossed or dimensional while remaining a direct print on the surface.",
      ms: "Kedalaman tersebut ialah kesan visual dalam karya yang dicetak. Rekaan boleh kelihatan seperti diukir, timbul atau berdimensi, namun tetap merupakan cetakan terus pada permukaan.",
    },
  },
  {
    q: {
      en: "What should I prepare before printing?",
      ms: "Apakah yang perlu saya sediakan sebelum cetakan?",
    },
    a: {
      en: "Share clear photos of the wall, the surrounding area and any obstacles. Tell us the wall size and ceiling height. We'll advise on surface preparation and equipment clearance before your booking.",
      ms: "Kongsikan gambar yang jelas bagi dinding, kawasan sekelilingnya dan sebarang halangan. Maklumkan juga saiz dinding dan ketinggian siling. Kami akan menasihati anda tentang penyediaan permukaan dan ruang untuk peralatan sebelum tempahan dibuat.",
    },
  },
  {
    q: {
      en: "Can you use my own image or logo?",
      ms: "Bolehkah anda menggunakan gambar atau logo saya sendiri?",
    },
    a: {
      en: "Yes. Send the highest-quality original file you have. We'll review its detail and proportions against your preferred print size, then advise on any design adjustments.",
      ms: "Boleh. Hantarkan fail asal dengan kualiti tertinggi yang anda miliki. Kami akan menyemak perincian dan perkadarannya berbanding saiz cetakan pilihan anda, kemudian menasihati sebarang pelarasan rekaan yang diperlukan.",
    },
  },
  {
    q: {
      en: "Where do you provide services?",
      ms: "Di manakah kawasan perkhidmatan anda?",
    },
    a: {
      en: "We are based in Penang and provide services across Malaysia and Singapore. Share your location so we can advise on availability and arrangements.",
      ms: "Kami berpangkalan di Pulau Pinang dan menyediakan perkhidmatan di seluruh Malaysia dan Singapura. Maklumkan lokasi anda supaya kami dapat menasihati anda tentang ketersediaan dan pengaturan.",
    },
  },
];
