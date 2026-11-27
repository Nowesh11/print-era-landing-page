import { ArrowUpRight, MessageCircle } from "lucide-react";

import { PictureRailGallery } from "@/components/picture-rail-gallery";
import { Button } from "@/components/ui/button";
import {
  galleryProjects,
  projectCategories,
  projectsSection,
} from "@/content/projects";
import { whatsappLink } from "@/lib/site";

const labelFor = (id: string) =>
  projectCategories.find((c) => c.id === id)?.label ?? "";

const items = galleryProjects.map((p) => ({
  id: p.id,
  title: p.title,
  subtitle: `${labelFor(p.category)} · ${p.space}`,
  description: p.description,
  image: p.image.src,
  alt: p.image.alt,
  aspect: p.aspect,
  drop: p.drop,
  tag: p.tag,
  details: p.details,
  wallImage: p.wallImage.src,
  wallAlt: p.wallImage.alt,
  link: {
    href: whatsappLink(
      `Hi Print Era! I saw the "${p.title}" wall on your website and would like something similar.`,
    ),
    label: "Ask about this design",
    external: true,
  },
}));

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-surface-muted py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-1/3 left-1/2 size-[60vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--color-glow-lavender),transparent)] opacity-40 blur-3xl" />
        <div className="absolute -bottom-1/3 -left-1/4 size-[45vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-brand-sky),transparent)] opacity-25 blur-3xl" />
      </div>

      <div className="mx-auto max-w-3xl px-4 text-center sm:px-8">
        <p className="glass-pill mx-auto mb-5 inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-wide text-ink">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-brand-green"
          />
          Our work
        </p>
        <h2 id="projects-title" className="text-title font-semibold">
          {projectsSection.title}
        </h2>
        <p className="mx-auto mt-4 max-w-[60ch] text-base leading-relaxed sm:text-lg">
          {projectsSection.intro}
        </p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {projectCategories.map((c) => (
            <li
              key={c.id}
              className="glass-pill px-3.5 py-1.5 text-xs font-semibold text-ink"
            >
              {c.label}
              {c.badge && (
                <span className="ml-1.5 rounded-full bg-brand-green/25 px-1.5 py-0.5 text-[10px] text-slate-900">
                  {c.badge}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <PictureRailGallery
        items={items}
        railLabel="Finished Print Era walls"
        caption="Hover or swipe along the rail to light a print, then tap it to open."
        autoplay
        className="mx-auto mt-12 max-w-[96rem] px-2 sm:px-6"
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <a href="#contact">
                Start my wall <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href={whatsappLink(
                  "Hi Print Era! I would like to see more of your past projects.",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle data-icon="inline-start" />
                See more on WhatsApp
                <span className="sr-only">(opens WhatsApp)</span>
              </a>
            </Button>
          </div>
        }
      />

      <p className="mx-auto mt-8 max-w-2xl px-4 text-center text-xs text-ink-muted">
        {projectsSection.disclaimer}
      </p>
    </section>
  );
}
