# Sections

One entry per section, in page order. Build one section per file in `src/components/sections/`, with its content in `src/content/`. Anchor ids match `navLinks` in `src/lib/site.ts`.

Status markers in content files: `confirmed`, `needs-confirmation` (check `docs/OPEN-ITEMS.md`), `placeholder` (never ship as real).

---

## 1. Home / hero: `#home`

- **File:** `sections/hero.tsx` · **Content:** `content/hero.ts` + `showcaseProjects` in `content/projects.ts` · **Reference:** `docs/reference/page-01.png`
- **Purpose:** First impression. Show finished walls and push to the consultation.
- **Copy (PDF p.1):** headline "A New Way to Experience Your Walls", the paragraph, CTAs "Create my wall" (→ `#contact`) and "Explore designs" (→ `#projects`), side line "Goodbye Boring Walls, / Hello Bold / Designs".
- **Layout (built, Nov 2026):** full-height `.on-media` section on `bg-gradient-hero` (the logo's background swatch: deep blue → indigo → violet with cyan/lavender glows). Copy on the left; on the right the `ProjectOrbitCarousel` (`src/components/project-orbit-carousel.tsx`, GSAP): real project photos orbit in a gradient ring, two-weight title wipe, glass detail card with a WhatsApp enquiry link, thumbnail strip. Autoplays every 6 s with a pause button; pauses on hover, keyboard focus, off screen and in a hidden tab; starts paused under reduced motion. Stacks below the copy under 1280 px.
- **Replaces** the earlier full-screen video plan at the client's request. `hero.video` stays in content (placeholder) in case footage arrives later.
- **Nav:** `layout/site-header.tsx`, fixed dark glass pill with the white-wordmark logo, section links (lg+), WhatsApp + "Get a quote", Sheet menu below lg.

## 2. Highlights (no nav anchor)

- **File:** `sections/highlights.tsx` · **Content:** `content/highlights.ts` · **Reference:** `page-02.png`
- **Purpose:** Three quick reasons to trust Print Era.
- **Copy (PDF p.2):**
  - Title: "Malaysia's 1st large-scale wall printing provider"
  - Intro: "From a family portrait in your living room to a mural across your restaurant wall, Print Era designs artwork to fit your space and prints it directly onto the surface."
  - **Quality Assured**: "Print resolution. Up to 2,400 DPI captures vibrant colour, facial details, fine lettering and intricate patterns."
  - **Fast and Simple**: "Durable prints with direct wall application: no waiting for the finished mural to air dry. No drilling and no dust."
  - **Endless Options**: "Prints up to 23 ft high and any width, compatible with nearly all surfaces and techniques." ⚠️ height needs confirmation.
- **Layout:** Centred title + intro, then 3 `.glass` cards (1 col mobile, 3 col ≥ md), each with a lucide icon in a small gradient-tinted circle and the stat in `.stat`.
- **Built (Nov 2026):** "Why Print Era" + intro, then `HoverSlider` (`src/components/hover-slider.tsx`, adapted from Animated Slideshow): the three titles roll their letters into the brand gradient when chosen (hover, focus or tap) and a real photo wipes in (detail close-up, printer mid-print, full-width restaurant mural). The PDF title "Malaysia's 1st large-scale wall printing provider" is NOT shown until OPEN-ITEMS #11 is confirmed.
- **Data:** `highlights`.

## 3. About: `#about`

- **File:** `sections/about.tsx` · **Content:** `content/about.ts` · **Reference:** `page-03.png`, printer image `page-09.png`
- **Purpose:** Who Print Era is and what they print. PDF note: "this page should be ABOUT US PAGE". Built as a section here; whether a separate `/about` page is also wanted is an open item.
- **Copy (PDF p.3):**
  - Title: "Innovative Prints That Bring Walls to Life"
  - "At Print Era, we're bringing a new way to experience art to Malaysia. Through direct-to-wall UV printing, the wall itself becomes the canvas. A detail drawn from local heritage can stretch across an entire room, giving people a fresh way to see a place they've known for years."
  - "We design each piece around the space and the people who share it, so the finished wall tells a story that belongs there."
  - Service cards (from the draft site, shown in the PDF): Home & feature walls · Devotional artwork · Business & branding · 3D-effect & acrylic.
- **Layout:** Two columns ≥ lg: text left, printer machine image right (cut-out on a soft ambient glow, not a box). Below: 2×2 grid of small `.glass` service cards. Stacked on mobile.
- **Built (Nov 2026):** text left, the printer cut-out (from the client's "Print Era Wall Printing Machine.svg") on a glow with two floating glass tags ("UV direct-to-wall", "Up to 2,400 DPI"). Below, "What we print": the four service cards as an `AnimatedShowcase` (`src/components/animated-showcase.tsx`, adapted from Animated Testimonials): a stack of real job photos that hops the active one forward, words blur in, progress segments, arrows, autoplay with pause. Used for real service copy, not invented testimonials.
- **Data:** `about` (services now carry `image`; photos in `public/images/about`).

## 4. Testimonials and stats: `#reviews`

- **File:** `sections/reviews.tsx` · **Content:** `content/testimonials.ts`, `content/stats.ts` · **Reference:** `page-04.png`
- **Purpose:** Social proof.
- **Copy (PDF p.4):**
  - "What our clients say" (carousel)
  - Strip title: "Malaysia's trusted direct-to-wall UV printing specialists"
  - Stats: "Printing across Malaysia and Singapore" · "5.0 ★ Average client rating" · "7 meter Max print height, any width"
- **Layout:** Heading left / carousel right ≥ lg (stacked on mobile). Embla carousel of `.glass` cards (stars, quote, name/role pill), autoplay that stops on hover/focus and is off under reduced motion; prev/next buttons and dots with labels. Stats strip under it: 3 columns, numbers in `.stat`.
- **Built (Nov 2026):** heading + rating summary + Instagram link left, `ReviewsWall` right (adapted from Testimonials 6: columns of glass review cards scrolling upward at different speeds via `InfiniteSlider`, slower on hover, pause button, static under reduced motion; the wall is aria-hidden and the same reviews render as a plain list for screen readers). Stats strip below: coverage, average of the published reviews, 2,400 DPI (the conflicting 7 m / 23 ft height is left out until OPEN-ITEMS #1 is settled).
- **Data:** `publishableTestimonials`: 5 real reviews, verbatim, from the client's "CLIENT REVIEW" posts; avatars in `public/images/reviews` (photo ones only).

## 5. Projects: `#projects` (alias `#services`)

- **File:** `sections/projects.tsx` · **Content:** `galleryProjects` in `content/projects.ts` · **Reference:** `page-05.png`
- **Purpose:** Show finished work by category.
- **Built (Nov 2026):** `PictureRailGallery` (`src/components/picture-rail-gallery.tsx`): eight real jobs hang on a gallery rail. Hover/swipe lights a print, prints slide and swing, opening one lifts it into a dialog that flips between the artwork and a Print Era job card, with the "on the client's wall" photo and a WhatsApp enquiry link. Premium Wall Panel Series pieces carry a "Hot selling" tag (client request). Autoplay with pause button; off under reduced motion; carousel with dots below ~700 px.
- Photos are `needs-confirmation` until the client confirms permission (OPEN-ITEMS #4).

## 6. Materials: `#materials`

- **File:** `sections/materials.tsx` · **Content:** `content/materials.ts` · **Reference:** `page-06.png`
- **Purpose:** Show the range of printable surfaces.
- **Copy (PDF p.6):** "Printable surfaces" · "Experience our vast range of printing capabilities across numerous surfaces." · Wood, Brick, Tile, Fabric, Plaster, Metal, Canvas, Uneven surfaces, Glass, Leather, Concrete, Wallpaper.
- **Layout:** Grid of 12 square tiles (3 cols mobile, 4 md, 6 lg), each a texture image with the label on a `glass-pill`. Needs licensed/own texture photos; until then use token-based gradient tiles + lucide icons (no stock photos without a licence).
- **Built (Nov 2026):** `CircularGallery` (`src/components/circular-gallery.tsx`, adapted from Carousel Circular Image Gallery, GSAP MotionPath): the 12 surfaces as swatches that circle in from their dots, with a surface-button list, arrows and autoplay with pause. Swatches (Dec 2026) are stock surface photos with stock artwork blended across part of each (`public/images/surfaces`, credits in `CREDITS.md`), labelled "Illustration". The client asked for stock images here, not their project photos.
- **Data:** `materials`, `materialsSection`.

## 7. How it works: `#how-it-works`

- **File:** `sections/how-it-works.tsx` · **Content:** `content/steps.ts` · **Reference:** `page-07.png` (top)
- **Purpose:** Remove friction: 3 simple steps.
- **Copy:** Eyebrow "Simple from start to finish" · "Your idea to your wall. In 3 easy steps." · "We guide you from your first idea through to the final print." · CTA "Let's start with your wall".
  1. **Consultation & online site assessment**: "Send your wall size (width × height), a wall photo, your location and your design idea. We assess your space online and advise you."
  2. **Mockup approval & booking**: "Review the design for your space. Once the mockup and quotation are approved, confirm your booking with a deposit."
  3. **Setup & printing**: "Our team arrives, sets up the equipment and prints the approved artwork directly onto your prepared surface."
- **Built (Nov 2026):** heading + CTA on top, then one `GlassFolder` per step (`src/components/glass-folder.tsx`, client wrapper `process-folders.tsx`). Each folder holds real "how we work" photos and paper notes with the step's checklist; hover leans the glass, click opens and fans the files, a photo opens full size in a Dialog. Back-panel art is generated from the brand colour tokens. The step number, title and text sit under each folder as a plain ordered list, so nothing lives only inside the folder.
- **Data:** `howItWorks` (with `folder` per step) in `content/steps.ts`; photos in `public/images/process`.

## 8. Book a consultation: `#contact`

- **File:** `sections/contact.tsx` (+ client form component) · **Content:** `content/contact.ts` · **Reference:** `page-07.png` (bottom)
- **Purpose:** Main conversion: the WhatsApp enquiry.
- **Copy:** Eyebrow "Let's make it yours" · "Big idea? Start with your wall." · "Tell us a little about your space. We'll help you explore the possibilities and prepare a personalised quotation." · "+60 17-306 6563 ↗" · "Penang, Malaysia · Service across Malaysia" · button "Continue on WhatsApp" · helper text.
- **Layout:** Left: copy + phone link. Right: form in `.glass-strong`, 2-column fields ≥ sm (name/location, width/height, unit/space), full-width idea textarea and submit. shadcn `input`, `select`, `textarea`, `label`. Errors announced with `aria-describedby` / `aria-invalid`.
- **Built (Nov 2026):** brand-gradient section; left: copy, WhatsApp number, location line and a collage of three finished jobs not used elsewhere; right: white form card (`src/components/enquiry-form.tsx`, react-hook-form + zod, shadcn fields). Submit opens WhatsApp with `buildEnquiryMessage()` and shows a "ready" state with a fallback link. Floating WhatsApp button (`layout/whatsapp-fab.tsx`) shows after the hero and hides over Contact and the footer.
- **Data:** `contactSection`, `enquiryFields`, `measurementUnits`, `spaceTypes`; `buildEnquiryMessage()` + `whatsappLink()` from `site.ts`. Validate with zod + react-hook-form. See the flow in `DESIGN_REFERENCES.md` §4.

## 9. FAQs: `#faq`

- **File:** `sections/faq.tsx` · **Content:** `content/faqs.ts` · **Reference:** `page-08.png`
- **Purpose:** Answer objections before contact.
- **Copy:** Eyebrow "A few things to know" · "Good questions. Clear answers." · 8 Q&As verbatim from the draft site (wallpaper or sticker, customise, price, site visit, 3D effect, preparation, own image/logo, service area).
- **Layout:** Title left (sticky ≥ lg), shadcn `accordion` right, inside a `.glass` panel. First item open. Add FAQPage JSON-LD.
- **Built (Nov 2026):** `FaqChat` (`src/components/faq-chat.tsx`, adapted from FAQ Chat Accordion) inside a glass chat window: questions are chat bubbles, opening one shows Print Era typing and the answer arrives as a brand-gradient reply. Radix Accordion (single, collapsible, first open; closed answers unmounted). WhatsApp prompts in the left column and the chat footer. FAQPage JSON-LD from the same content. Last answer still says "across Malaysia" until OPEN-ITEMS #10 is settled.
- **Data:** `faqs`, `faqSection`.

## 10. Footer

- **File:** `layout/footer.tsx` · **Reference:** `page-10.png`
- **Copy:** Logo, "A New Age of Printing", Instagram and TikTok **@print.era.my**, WhatsApp **+60 17-306 6563**, "© {year} Print Era. All rights reserved."
- **Layout:** `.glass-strong` panel, logo + tagline left, nav anchors centre, social + WhatsApp right; stacked on mobile.
- **Data:** `site`, `navLinks`. Logo files are pending (`public/images/brand/`).

Also from the draft site: a floating "Chat on WhatsApp" pill (`glass-tint-brand`, bottom-right, dismissible) built in `layout/`.

- **Built (Nov 2026):** `TornPosterFooter` (`src/components/torn-poster-footer.tsx`, adapted from Pushpin Tear Footer; wrapper `layout/footer.tsx`, copy in `content/footer.ts`). Brand-gradient sheet torn away from a brand-green pushpin, with "print era." printed in gradient on the pearl paper. Top row: back to top, Instagram/TikTok/WhatsApp, the logo, copy-WhatsApp-number. A quick-message box opens WhatsApp with the visitor's text (no newsletter: there is no mailing list). Status line, MYT clock, two link columns ("our work." / "talk."), side links FAQs and Penang. Click the pin to re-rip. Colours are tokens only.
