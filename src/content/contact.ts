import type { Localized } from "@/i18n/locales";
import type { MeasurementUnit } from "@/lib/site";

/** Section 8: Book a consultation. Copy + fields from the draft site. */
export const contactSection = {
  eyebrow: { en: "Let's make it yours", ms: "Wujudkan dinding impian anda" },
  title: [
    { en: "Big idea?", ms: "Ada idea besar?" },
    { en: "Start with your wall.", ms: "Mulakan dengan dinding anda." },
  ],
  intro: {
    en: "Tell us a little about your space. We'll help you explore the possibilities and prepare a personalised quotation.",
    ms: "Kongsikan sedikit tentang ruang anda. Kami akan membantu anda meneroka pelbagai kemungkinan dan menyediakan sebut harga yang khusus untuk anda.",
  },
  locationLine: {
    en: "Penang, Malaysia · Service across Malaysia & Singapore",
    ms: "Pulau Pinang, Malaysia · Perkhidmatan di seluruh Malaysia & Singapura",
  },
  whatsappGreeting: {
    en: "Hi Print Era! I would like to enquire about printing.",
    ms: "Hai Print Era! Saya ingin bertanya tentang perkhidmatan cetakan.",
  },
  slideshowLabel: {
    en: "Finished Print Era walls",
    ms: "Dinding siap hasil kerja Print Era",
  },
  formTitle: { en: "Book a consultation", ms: "Tempah konsultasi" },
  formIntro: {
    en: "A few details now save a lot of back-and-forth later.",
    ms: "Sedikit maklumat sekarang menjimatkan banyak masa kemudian.",
  },
  submitLabel: { en: "Continue on WhatsApp", ms: "Teruskan ke WhatsApp" },
  helper: {
    en: "Opens WhatsApp with your enquiry ready to review and send. Please attach a photo of your wall in the chat.",
    ms: "WhatsApp akan dibuka dengan pertanyaan anda yang sedia untuk disemak dan dihantar. Sila lampirkan gambar dinding anda dalam perbualan tersebut.",
  },
  sent: {
    title: {
      en: "Your enquiry is ready",
      ms: "Pertanyaan anda sudah sedia",
    },
    body: {
      en: "WhatsApp has opened with your details. Press send, then attach a photo of your wall in the chat.",
      ms: "WhatsApp telah dibuka dengan butiran anda. Tekan hantar, kemudian lampirkan gambar dinding anda dalam perbualan.",
    },
    retry: {
      en: "Didn’t open? Open WhatsApp",
      ms: "Tidak terbuka? Buka WhatsApp",
    },
    edit: { en: "Edit my details", ms: "Kemas kini butiran saya" },
  },
} as const;

/** Auto-sliding photos beside the form (finished jobs, not used elsewhere). All 4:5, 1120 × 1400. */
export const contactImages = [
  {
    src: "/images/contact/peacock-wall.webp",
    alt: {
      en: "Wall print of a smiling child beside a peacock",
      ms: "Cetakan dinding seorang kanak-kanak tersenyum di sebelah burung merak",
    },
    caption: {
      en: "Devotional wall · Home",
      ms: "Dinding keagamaan · Rumah",
    },
  },
  {
    src: "/images/contact/pets-mural.webp",
    alt: {
      en: "Mural of a family's dogs and other pets, each with their name",
      ms: "Mural anjing dan haiwan peliharaan lain milik sebuah keluarga, masing-masing dengan namanya",
    },
    caption: {
      en: "Family pets mural · Home",
      ms: "Mural haiwan peliharaan keluarga · Rumah",
    },
  },
  {
    src: "/images/contact/detail.webp",
    alt: {
      en: "Close-up of printed detail: golden feet on a pedestal surrounded by flowers",
      ms: "Gambar dekat perincian cetakan: kaki keemasan di atas alas, dikelilingi bunga",
    },
    caption: {
      en: "Printed up close · Fine detail",
      ms: "Dari dekat · Perincian halus",
    },
  },
] as const;

export const enquiryFields = {
  name: {
    label: { en: "Your name", ms: "Nama anda" },
    placeholder: {
      en: "What should we call you?",
      ms: "Bagaimana kami patut memanggil anda?",
    },
    maxLength: 100,
  },
  location: {
    label: { en: "Project location", ms: "Lokasi projek" },
    placeholder: { en: "City / state", ms: "Bandar / negeri" },
    maxLength: 120,
  },
  width: {
    label: { en: "Wall width", ms: "Lebar dinding" },
    placeholder: { en: "e.g. 7", ms: "cth. 7" },
  },
  height: {
    label: { en: "Wall height", ms: "Tinggi dinding" },
    placeholder: { en: "e.g. 5", ms: "cth. 5" },
  },
  unit: { label: { en: "Measurement unit", ms: "Unit ukuran" } },
  space: { label: { en: "What's your space?", ms: "Jenis ruang anda" } },
  idea: {
    label: { en: "Your design idea", ms: "Idea rekaan anda" },
    placeholder: {
      en: "Tell us what you would love on your wall…",
      ms: "Kongsikan apa yang ingin anda lihat di dinding…",
    },
    maxLength: 1500,
  },
} as const;

export const measurementUnits: readonly {
  value: MeasurementUnit;
  label: Localized;
}[] = [
  { value: "Feet", label: { en: "Feet", ms: "Kaki" } },
  { value: "Inches", label: { en: "Inches", ms: "Inci" } },
  { value: "Centimetres", label: { en: "Centimetres", ms: "Sentimeter" } },
  { value: "Metres", label: { en: "Metres", ms: "Meter" } },
];

export const spaceTypes: readonly { value: string; label: Localized }[] = [
  {
    value: "Home / feature wall",
    label: { en: "Home / feature wall", ms: "Rumah / feature wall" },
  },
  {
    value: "Prayer space",
    label: { en: "Prayer space", ms: "Ruang sembahyang" },
  },
  {
    value: "Business / commercial",
    label: { en: "Business / commercial", ms: "Perniagaan / komersial" },
  },
  {
    value: "UV wall panel series",
    label: { en: "UV wall panel series", ms: "Siri panel dinding UV" },
  },
  {
    value: "Acrylic printing",
    label: { en: "Acrylic printing", ms: "Cetakan akrilik" },
  },
  { value: "Other", label: { en: "Other", ms: "Lain-lain" } },
];
