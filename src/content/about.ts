import type { ContentStatus } from "./types";

/** Section 3: About. Copy from PDF page 3. */
export const about = {
  status: "confirmed" satisfies ContentStatus,
  title: "Innovative Prints That Bring Walls to Life",
  paragraphs: [
    "At Print Era, we're bringing a new way to experience art to Malaysia. Through direct-to-wall UV printing, the wall itself becomes the canvas. A detail drawn from local heritage can stretch across an entire room, giving people a fresh way to see a place they've known for years.",
    "We design each piece around the space and the people who share it, so the finished wall tells a story that belongs there.",
  ],
  /** Service cards from the draft site ("What we do"). */
  services: [
    {
      tag: "01 — Personal",
      title: "Home & feature walls",
      body: "Nature, statement art and meaningful family portraits, tailored to the heart of your home.",
      image: {
        src: "/images/about/home-walls.webp",
        alt: "Seven galloping horses printed across a living room wall",
      },
    },
    {
      tag: "02 — Meaningful",
      title: "Devotional artwork",
      body: "Detailed, personalised designs that bring warmth and character to your prayer space.",
      image: {
        src: "/images/about/devotional.webp",
        alt: "A visitor looking up at three devotional prints on a white wall",
      },
    },
    {
      tag: "03 — Distinctive",
      title: "Business & branding",
      body: "Logos, restaurant murals and feature walls that express your brand and welcome your customers.",
      image: {
        src: "/images/about/business.webp",
        alt: "A restaurant wall printed with a chef, spices and the Shivaani Evergreen name",
      },
    },
    {
      tag: "04 — Expressive",
      title: "3D-effect & acrylic",
      body: "Artwork with the illusion of depth, plus custom printing on acrylic for a different finish.",
      image: {
        src: "/images/about/3d-effect.webp",
        alt: "Horses bursting out of a printed gold frame with water splashing onto the wall",
      },
    },
  ],
  /** Cut out of the client's "Print Era Wall Printing Machine.svg" (Nov 2026). */
  machineImage: {
    status: "confirmed" satisfies ContentStatus,
    src: "/images/brand/printer-machine.webp",
    alt: "The Print Era vertical UV wall printer on its rail system, with the Print Era logo on its screen",
    width: 1281,
    height: 1400,
  },
  /** Facts shown as tags beside the printer (both confirmed in content/highlights.ts). */
  machineTags: ["UV direct-to-wall", "Up to 2,400 DPI"],
} as const;
