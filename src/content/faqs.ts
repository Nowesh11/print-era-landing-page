import type { Localized } from "@/i18n/locales";

/** Section 9: FAQs. Questions and answers from the draft site. */
export const faqSection = {
  eyebrow: {
    en: "A few things to know",
    ms: "Perkara yang perlu anda tahu",
  },
  title: [
    { en: "Good questions.", ms: "Soalan anda." },
    { en: "Clear answers.", ms: "Jawapan kami." },
  ],
  intro: {
    en: "Tap a question and we’ll answer it here. Anything else, ask us directly on WhatsApp.",
    ms: "Pilih satu soalan dan jawapannya akan dipaparkan di sini. Ada soalan lain? Hubungi kami terus melalui WhatsApp.",
  },
  ask: { en: "Ask on WhatsApp", ms: "Tanya melalui WhatsApp" },
  askMessage: {
    en: "Hi Print Era! I have a question about wall printing.",
    ms: "Hai Print Era! Saya ingin bertanya sedikit tentang cetakan dinding.",
  },
  chatSubtitle: {
    en: "Answers to the questions we hear most",
    ms: "Jawapan kepada soalan lazim",
  },
  notFound: {
    en: "Didn’t find your question?",
    ms: "Tidak jumpa soalan anda?",
  },
  message: {
    en: "Message us on WhatsApp",
    ms: "Hubungi kami melalui WhatsApp",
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
      ms: "Bukan. Karya seni dicetak terus pada dinding menggunakan mesin cetak dinding UV, tanpa sebarang kertas dinding atau pelekat.",
    },
  },
  {
    q: {
      en: "Can I customise my own design?",
      ms: "Bolehkah saya menggunakan rekaan sendiri?",
    },
    a: {
      en: "Yes. Share your idea, reference image or artwork with us. We customise the design for your wall and review a mockup with you before printing.",
      ms: "Sudah tentu. Kongsikan idea, gambar rujukan atau karya seni anda kepada kami. Kami akan menyesuaikan rekaan mengikut dinding anda dan menyemak mockup bersama anda sebelum proses cetakan bermula.",
    },
  },
  {
    q: {
      en: "How do I get a price?",
      ms: "Bagaimanakah cara untuk mendapatkan sebut harga?",
    },
    a: {
      en: "Send your wall width and height, a photo of the wall, your location and your preferred design. We'll assess your requirements and provide a personalised quotation.",
      ms: "Kongsikan ukuran lebar dan tinggi dinding, foto dinding, lokasi serta rekaan pilihan anda. Kami akan meneliti keperluan anda dan menyediakan sebut harga khusus untuk anda.",
    },
  },
  {
    q: {
      en: "Do you visit the site before quoting?",
      ms: "Adakah pihak anda membuat lawatan tapak sebelum memberikan sebut harga?",
    },
    a: {
      en: "Our initial consultation and site assessment are done online using your wall photos and measurements. We will advise you on wall preparation and the space needed for our equipment.",
      ms: "Rundingan awal dan tinjauan tapak dibuat secara dalam talian berdasarkan foto dan ukuran dinding anda. Kami juga akan memberikan panduan tentang penyediaan dinding dan ruang yang diperlukan untuk peralatan kami.",
    },
  },
  {
    q: {
      en: "Is the 3D effect physically raised?",
      ms: "Adakah kesan 3D itu benar-benar timbul?",
    },
    a: {
      en: "The depth is a visual effect in the printed artwork. Designs can look sculpted, embossed or dimensional while remaining a direct print on the surface.",
      ms: "Tidak. Kesan dimensi itu ialah ilusi visual dalam karya seni yang dicetak. Rekaan boleh kelihatan seperti diukir, timbul atau berdimensi, namun sebenarnya dicetak terus dan rata pada permukaan.",
    },
  },
  {
    q: {
      en: "What should I prepare before printing?",
      ms: "Apakah persediaan yang perlu dibuat sebelum cetakan?",
    },
    a: {
      en: "Share clear photos of the wall, the surrounding area and any obstacles. Tell us the wall size and ceiling height. We'll advise on surface preparation and equipment clearance before your booking.",
      ms: "Kongsikan foto yang jelas bagi dinding, kawasan sekitarnya dan sebarang halangan, serta maklumkan ukuran dinding dan ketinggian siling. Kami akan memberikan panduan tentang penyediaan permukaan dan ruang untuk peralatan sebelum tempahan disahkan.",
    },
  },
  {
    q: {
      en: "Can you use my own image or logo?",
      ms: "Bolehkah saya menggunakan gambar atau logo sendiri?",
    },
    a: {
      en: "Yes. Send the highest-quality original file you have. We'll review its detail and proportions against your preferred print size, then advise on any design adjustments.",
      ms: "Boleh. Hantarkan fail asal dengan kualiti tertinggi yang ada. Kami akan menyemak resolusi dan nisbahnya berdasarkan saiz cetakan yang dikehendaki, kemudian mencadangkan sebarang pelarasan rekaan jika perlu.",
    },
  },
  {
    q: {
      en: "Where do you provide services?",
      ms: "Di manakah kawasan perkhidmatan anda?",
    },
    a: {
      en: "We are based in Penang and provide services across Malaysia and Singapore. Share your location so we can advise on availability and arrangements.",
      ms: "Kami berpangkalan di Pulau Pinang dan menawarkan perkhidmatan ke seluruh Malaysia dan Singapura. Maklumkan lokasi anda supaya kami dapat menyemak tarikh yang sesuai dan mengatur perjalanan.",
    },
  },
];
