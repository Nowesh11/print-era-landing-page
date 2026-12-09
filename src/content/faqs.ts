import type { Localized } from "@/i18n/locales";

/** Section 9: FAQs. Questions and answers from the draft site. */
export const faqSection = {
  eyebrow: {
    en: "A few things to know",
    ms: "Soalan yang selalu ditanya",
  },
  title: [
    { en: "Good questions.", ms: "Ada soalan?" },
    { en: "Clear answers.", ms: "Ini jawapannya." },
  ],
  intro: {
    en: "Tap a question and we’ll answer it here. Anything else, ask us directly on WhatsApp.",
    ms: "Tekan pada soalan dan jawapannya keluar di sini. Ada soalan lain? Terus tanya kami di WhatsApp.",
  },
  ask: { en: "Ask on WhatsApp", ms: "Tanya di WhatsApp" },
  askMessage: {
    en: "Hi Print Era! I have a question about wall printing.",
    ms: "Hai Print Era! Saya ada soalan tentang cetakan dinding.",
  },
  chatSubtitle: {
    en: "Answers to the questions we hear most",
    ms: "Jawapan untuk soalan yang paling kerap kami terima",
  },
  notFound: {
    en: "Didn’t find your question?",
    ms: "Tak jumpa soalan anda?",
  },
  message: {
    en: "Message us on WhatsApp",
    ms: "WhatsApp kami",
  },
} as const;

export const faqs: readonly { q: Localized; a: Localized }[] = [
  {
    q: {
      en: "Is this wallpaper or a sticker?",
      ms: "Ini wallpaper atau sticker ke?",
    },
    a: {
      en: "No. The artwork is printed directly onto the wall using a UV wall printer. There is no wallpaper sheet or sticker layer.",
      ms: "Bukan. Gambar dicetak terus pada dinding guna mesin cetak dinding UV. Tak ada wallpaper atau sticker langsung.",
    },
  },
  {
    q: {
      en: "Can I customise my own design?",
      ms: "Boleh guna design sendiri?",
    },
    a: {
      en: "Yes. Share your idea, reference image or artwork with us. We customise the design for your wall and review a mockup with you before printing.",
      ms: "Boleh. Kongsikan idea, gambar rujukan atau artwork anda. Kami akan sesuaikan design dengan dinding anda dan tunjuk mockup dulu sebelum cetak.",
    },
  },
  {
    q: {
      en: "How do I get a price?",
      ms: "Macam mana nak dapatkan harga?",
    },
    a: {
      en: "Send your wall width and height, a photo of the wall, your location and your preferred design. We'll assess your requirements and provide a personalised quotation.",
      ms: "Hantar ukuran lebar dan tinggi dinding, gambar dinding, lokasi dan design yang anda suka. Kami akan semak dan beri sebut harga untuk anda.",
    },
  },
  {
    q: {
      en: "Do you visit the site before quoting?",
      ms: "Perlu datang tengok tapak dulu ke sebelum beri harga?",
    },
    a: {
      en: "Our initial consultation and site assessment are done online using your wall photos and measurements. We will advise you on wall preparation and the space needed for our equipment.",
      ms: "Tak perlu. Konsultasi awal dan semakan tapak dibuat secara online, guna gambar dan ukuran dinding anda. Kami akan beritahu cara sediakan dinding dan ruang yang diperlukan untuk mesin kami.",
    },
  },
  {
    q: {
      en: "Is the 3D effect physically raised?",
      ms: "Kesan 3D tu betul-betul timbul ke?",
    },
    a: {
      en: "The depth is a visual effect in the printed artwork. Designs can look sculpted, embossed or dimensional while remaining a direct print on the surface.",
      ms: "Tak. Kesan 3D tu ilusi dalam gambar yang dicetak. Design boleh nampak macam diukir, timbul atau berdimensi, tapi sebenarnya dicetak rata terus pada dinding.",
    },
  },
  {
    q: {
      en: "What should I prepare before printing?",
      ms: "Apa yang perlu saya sediakan sebelum cetak?",
    },
    a: {
      en: "Share clear photos of the wall, the surrounding area and any obstacles. Tell us the wall size and ceiling height. We'll advise on surface preparation and equipment clearance before your booking.",
      ms: "Hantar gambar dinding yang jelas, kawasan sekeliling dan apa-apa halangan. Beritahu juga saiz dinding dan tinggi siling. Kami akan nasihatkan cara sediakan permukaan dan ruang untuk mesin sebelum tempahan.",
    },
  },
  {
    q: {
      en: "Can you use my own image or logo?",
      ms: "Boleh guna gambar atau logo saya sendiri?",
    },
    a: {
      en: "Yes. Send the highest-quality original file you have. We'll review its detail and proportions against your preferred print size, then advise on any design adjustments.",
      ms: "Boleh. Hantar fail asal yang paling berkualiti yang anda ada. Kami akan semak detail dan saiznya ikut ukuran cetakan yang anda nak, dan beritahu kalau ada apa-apa yang perlu diubah.",
    },
  },
  {
    q: {
      en: "Where do you provide services?",
      ms: "Kawasan mana yang anda cover?",
    },
    a: {
      en: "We are based in Penang and provide services across Malaysia and Singapore. Share your location so we can advise on availability and arrangements.",
      ms: "Kami di Pulau Pinang dan buat servis di seluruh Malaysia dan Singapura. Beritahu lokasi anda, nanti kami semak tarikh yang sesuai dan aturkan.",
    },
  },
];
