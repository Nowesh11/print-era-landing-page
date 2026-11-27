/** A file inside a step's glass folder: a photo, or a paper note. */
export type ProcessFile = {
  name: string;
  meta?: string;
  /** Landscape crop shown on the sheet (public/images/process). */
  image?: string;
  /** Uncropped photo for the viewer. */
  full?: string;
  alt?: string;
  /** Text on a paper note. */
  lines?: readonly string[];
  href?: string;
};

/** Section 7: How it works. Copy from PDF page 7 / draft site. */
export const howItWorks = {
  eyebrow: "Simple from start to finish",
  title: ["Your idea to your wall.", "In 3 easy steps."],
  intro: "We guide you from your first idea through to the final print.",
  cta: { label: "Let's start with your wall", href: "#contact" },
  steps: [
    {
      n: "01",
      title: "Consultation & online site assessment",
      body: "Send your wall size (width × height), a wall photo, your location and your design idea. We assess your space online and advise you.",
      folder: {
        label: "Consultation",
        art: "sky",
        seed: 4,
        files: [
          {
            name: "What to send us",
            meta: "Checklist",
            lines: [
              "Wall size (width × height)",
              "A photo of the wall",
              "Your location",
              "Your design idea",
            ],
            href: "#contact",
          },
          {
            name: "Measuring the height",
            meta: "Photo",
            image: "/images/process/measure-height.webp",
            full: "/images/process/measure-height-full.webp",
            alt: "A Print Era team member measuring the height of a white wall with a tape measure",
          },
          {
            name: "Measuring the width",
            meta: "Photo",
            image: "/images/process/measure-width.webp",
            full: "/images/process/measure-width-full.webp",
            alt: "A Print Era team member measuring the width of a wall with a tape measure",
          },
        ],
      },
    },
    {
      n: "02",
      title: "Mockup approval & booking",
      body: "Review the design for your space. Once the mockup and quotation are approved, confirm your booking with a deposit.",
      folder: {
        label: "Mockup & booking",
        art: "violet",
        seed: 9,
        files: [
          {
            name: "Quotation",
            meta: "Note",
            lines: [
              "Design for your space",
              "Size and finish",
              "Clear quotation to approve",
            ],
          },
          {
            name: "Booking",
            meta: "Note",
            lines: [
              "Mockup approved",
              "Quotation approved",
              "Deposit confirms your date",
            ],
          },
          {
            name: "Designing your mockup",
            meta: "Photo",
            image: "/images/process/design-mockup.webp",
            full: "/images/process/design-mockup-full.webp",
            alt: "A Print Era designer preparing an artwork on a laptop",
          },
        ],
      },
    },
    {
      n: "03",
      title: "Setup & printing",
      body: "Our team arrives, sets up the equipment and prints the approved artwork directly onto your prepared surface.",
      folder: {
        label: "Setup & printing",
        art: "glow",
        seed: 15,
        files: [
          {
            name: "Setting up",
            meta: "Photo",
            image: "/images/process/setup-printer.webp",
            full: "/images/process/setup-printer-full.webp",
            alt: "Two Print Era team members setting up the wall printer on site",
          },
          {
            name: "Assembling the printer",
            meta: "Photo",
            image: "/images/process/assemble.webp",
            full: "/images/process/assemble-full.webp",
            alt: "Print Era team members assembling the wall printer's print head",
          },
          {
            name: "Calibrating",
            meta: "Photo",
            image: "/images/process/calibrate.webp",
            full: "/images/process/calibrate-full.webp",
            alt: "A Print Era team member calibrating the wall printer beside its ink bottles",
          },
          {
            name: "Printing on the wall",
            meta: "Photo",
            image: "/images/process/printing.webp",
            full: "/images/process/printing-full.webp",
            alt: "The wall printer printing a flute and peacock feather design onto a white balcony wall",
          },
        ],
      },
    },
  ],
} as const;
