import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";

import { EnquiryForm } from "@/components/enquiry-form";
import { contactImages, contactSection } from "@/content/contact";
import { site, whatsappLink } from "@/lib/site";

export function Contact() {
  const [tall, a, b] = contactImages;
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-media relative isolate scroll-mt-24 overflow-hidden bg-gradient-hero py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-1/4 -right-1/5 size-[50vmax] animate-ambient-drift rounded-full bg-[radial-gradient(closest-side,var(--color-brand-purple),transparent)] opacity-40 blur-3xl" />
        <div className="absolute inset-0 bg-slate-950/20" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] items-start gap-14 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:px-12">
        <div>
          <p className="glass-pill mb-5 inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-wide">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-brand-green"
            />
            {contactSection.eyebrow}
          </p>
          <h2 id="contact-title" className="text-title font-semibold">
            {contactSection.title[0]}
            <br />
            <span className="text-gradient-on-dark">
              {contactSection.title[1]}
            </span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
            {contactSection.intro}
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={whatsappLink(
                "Hi Print Era! I would like to enquire about printing.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 self-start font-heading text-2xl font-semibold text-white sm:text-3xl"
            >
              <span className="grid size-11 place-items-center rounded-full bg-white/15 ring-1 ring-white/30">
                <MessageCircle className="size-5" aria-hidden="true" />
              </span>
              <span className="stat underline-offset-8 group-hover:underline">
                {site.whatsapp.display}
              </span>
              <ArrowUpRight
                className="size-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span className="sr-only">(opens WhatsApp)</span>
            </a>
            <p className="inline-flex items-center gap-2 text-sm text-white/80">
              <MapPin className="size-4" aria-hidden="true" />
              {contactSection.locationLine}
            </p>
          </div>

          {/* Finished jobs collage */}
          <div className="mt-12 grid max-w-xl grid-cols-[1.15fr_1fr] gap-4">
            {tall && (
              <figure className="relative row-span-2 overflow-hidden rounded-card-lg shadow-lifted ring-1 ring-white/25">
                <Image
                  src={tall.src}
                  alt={tall.alt}
                  width={tall.width}
                  height={tall.height}
                  sizes="(min-width: 1024px) 300px, 50vw"
                  className="h-full w-full object-cover"
                />
              </figure>
            )}
            {[a, b].map((img) =>
              img ? (
                <figure
                  key={img.src}
                  className="relative overflow-hidden rounded-card-lg shadow-lifted ring-1 ring-white/25"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 1024px) 260px, 45vw"
                    className="aspect-square h-full w-full object-cover"
                  />
                </figure>
              ) : null,
            )}
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-white/10 blur-2xl"
          />
          <div className="rounded-card-lg bg-white p-6 text-ink shadow-lifted ring-1 ring-white/60 sm:p-8">
            <h3 className="text-xl font-semibold">Book a consultation</h3>
            <p className="mt-1 mb-6 text-sm text-ink-muted">
              A few details now save a lot of back-and-forth later.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
