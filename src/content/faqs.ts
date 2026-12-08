import type { Localized } from "@/i18n/locales";

/** Section 9: FAQs. Questions and answers from the draft site. */
export const faqSection = {
  eyebrow: {
    en: "A few things to know",
    ms: "Beberapa perkara untuk diketahui",
  },
  title: [
    { en: "Good questions.", ms: "Soalan yang baik." },
    { en: "Clear answers.", ms: "Jawapan yang jelas." },
  ],
  intro: {
    en: "Tap a question and we’ll answer it here. Anything else, ask us directly on WhatsApp.",
    ms: "Ketik satu soalan dan kami akan menjawabnya di sini. Ada soalan lain? Tanya kami terus di WhatsApp.",
  },
  ask: { en: "Ask on WhatsApp", ms: "Tanya di WhatsApp" },
  askMessage: {
    en: "Hi Print Era! I have a question about wall printing.",
    ms: "Hai Print Era! Saya ada soalan tentang cetakan dinding.",
  },
  chatSubtitle: {
    en: "Answers to the questions we hear most",
    ms: "Jawapan kepada soalan yang paling kerap ditanya",
  },
  notFound: {
    en: "Didn’t find your question?",
    ms: "Tidak menemui soalan anda?",
  },
  message: { en: "Message us on WhatsApp", ms: "Hantar mesej di WhatsApp" },
} as const;

export const faqs: readonly { q: Localized; a: Localized }[] = [
  {
    q: {
      en: "Is this wallpaper or a sticker?",
      ms: "Adakah ini kertas dinding atau pelekat?",
    },
    a: {
      en: "No. The artwork is printed directly onto the wall using a UV wall printer. There is no wallpaper sheet or sticker layer.",
      ms: "Tidak. Karya seni dicetak terus pada dinding menggunakan pencetak dinding UV. Tiada helaian kertas dinding atau lapisan pelekat.",
    },
  },
  {
    q: {
      en: "Can I customise my own design?",
      ms: "Bolehkah saya menyesuaikan reka bentuk sendiri?",
    },
    a: {
      en: "Yes. Share your idea, reference image or artwork with us. We customise the design for your wall and review a mockup with you before printing.",
      ms: "Boleh. Kongsikan idea, imej rujukan atau karya seni anda dengan kami. Kami menyesuaikan reka bentuk untuk dinding anda dan menyemak mockup bersama anda sebelum mencetak.",
    },
  },
  {
    q: {
      en: "How do I get a price?",
      ms: "Bagaimana untuk mendapatkan harga?",
    },
    a: {
      en: "Send your wall width and height, a photo of the wall, your location and your preferred design. We'll assess your requirements and provide a personalised quotation.",
      ms: "Hantar lebar dan tinggi dinding anda, foto dinding, lokasi dan reka bentuk pilihan anda. Kami akan menilai keperluan anda dan memberikan sebut harga yang diperibadikan.",
    },
  },
  {
    q: {
      en: "Do you visit the site before quoting?",
      ms: "Adakah anda melawat tapak sebelum memberi sebut harga?",
    },
    a: {
      en: "Our initial consultation and site assessment are done online using your wall photos and measurements. We will advise you on wall preparation and the space needed for our equipment.",
      ms: "Konsultasi awal dan penilaian tapak kami dijalankan dalam talian menggunakan foto dan ukuran dinding anda. Kami akan menasihati anda tentang penyediaan dinding dan ruang yang diperlukan untuk peralatan kami.",
    },
  },
  {
    q: {
      en: "Is the 3D effect physically raised?",
      ms: "Adakah kesan 3D itu timbul secara fizikal?",
    },
    a: {
      en: "The depth is a visual effect in the printed artwork. Designs can look sculpted, embossed or dimensional while remaining a direct print on the surface.",
      ms: "Kedalaman itu ialah kesan visual dalam karya seni yang dicetak. Reka bentuk boleh kelihatan berukir, timbul atau berdimensi sambil kekal sebagai cetakan terus pada permukaan.",
    },
  },
  {
    q: {
      en: "What should I prepare before printing?",
      ms: "Apakah yang perlu saya sediakan sebelum pencetakan?",
    },
    a: {
      en: "Share clear photos of the wall, the surrounding area and any obstacles. Tell us the wall size and ceiling height. We'll advise on surface preparation and equipment clearance before your booking.",
      ms: "Kongsikan foto yang jelas bagi dinding, kawasan sekitar dan sebarang halangan. Beritahu kami saiz dinding dan ketinggian siling. Kami akan menasihati tentang penyediaan permukaan dan ruang peralatan sebelum tempahan anda.",
    },
  },
  {
    q: {
      en: "Can you use my own image or logo?",
      ms: "Bolehkah anda menggunakan imej atau logo saya sendiri?",
    },
    a: {
      en: "Yes. Send the highest-quality original file you have. We'll review its detail and proportions against your preferred print size, then advise on any design adjustments.",
      ms: "Boleh. Hantar fail asal yang berkualiti paling tinggi yang anda ada. Kami akan menyemak perincian dan perkadarannya berbanding saiz cetakan pilihan anda, kemudian menasihati tentang sebarang pelarasan reka bentuk.",
    },
  },
  {
    q: {
      en: "Where do you provide services?",
      ms: "Di manakah anda menyediakan perkhidmatan?",
    },
    a: {
      en: "We are based in Penang and provide services across Malaysia and Singapore. Share your location so we can advise on availability and arrangements.",
      ms: "Kami berpangkalan di Pulau Pinang dan menyediakan perkhidmatan di seluruh Malaysia dan Singapura. Kongsikan lokasi anda supaya kami boleh menasihati tentang ketersediaan dan pengaturan.",
    },
  },
];
