import Image from "next/image";

import { AnimatedShowcase } from "@/components/animated-showcase";
import { about } from "@/content/about";

const services = about.services.map((s, i) => ({
  id: `service-${i + 1}`,
  eyebrow: s.tag,
  title: s.title,
  body: s.body,
  image: s.image,
}));

export function About() {
  const machine = about.machineImage;
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-surface py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-1/4 -left-1/4 size-[50vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-brand-sky),transparent)] opacity-25 blur-3xl" />
        <div className="absolute top-1/3 -right-1/4 size-[46vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-glow-lavender),transparent)] opacity-50 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Who we are + the printer */}
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="order-2 lg:order-1">
            <p className="glass-pill mb-5 inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-wide text-ink">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-brand-green"
              />
              About Print Era
            </p>
            <h2 id="about-title" className="text-title font-semibold">
              Innovative prints that{" "}
              <span className="text-gradient-brand">bring walls to life</span>
            </h2>
            {about.paragraphs.map((p) => (
              <p
                key={p}
                className="mt-5 max-w-[62ch] text-base leading-relaxed sm:text-lg"
              >
                {p}
              </p>
            ))}
          </div>

          <div className="relative order-1 mx-auto w-full max-w-md lg:order-2">
            <div
              aria-hidden="true"
              className="absolute inset-x-[8%] top-[10%] bottom-[12%] -z-10 rounded-full bg-gradient-hero opacity-25 blur-3xl"
            />
            <Image
              src={machine.src}
              alt={machine.alt}
              width={machine.width}
              height={machine.height}
              sizes="(min-width: 1024px) 448px, 90vw"
              className="relative h-auto w-full drop-shadow-[0_30px_40px_color-mix(in_srgb,var(--color-glow-deep)_22%,transparent)]"
            />
            <div
              aria-hidden="true"
              className="mx-auto -mt-6 h-6 w-3/4 rounded-[50%] bg-slate-900/20 blur-xl"
            />
            <ul>
              {about.machineTags.map((tag, i) => (
                <li
                  key={tag}
                  className={
                    i === 0
                      ? "glass-pill absolute top-[18%] -left-2 animate-[float_6s_ease-in-out_infinite] px-4 py-2 text-sm font-semibold text-ink sm:left-0"
                      : "glass-pill absolute top-[46%] -right-2 animate-[float_6s_ease-in-out_-3s_infinite] px-4 py-2 text-sm font-semibold text-ink sm:right-0"
                  }
                >
                  <span
                    aria-hidden="true"
                    className="mr-2 inline-block size-2 rounded-full bg-gradient-cta align-middle"
                  />
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* What we print */}
        <div className="mt-24 sm:mt-32">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-indigo uppercase">
              What we print
            </p>
            <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">
              Four kinds of wall we print
            </h3>
          </div>
          <AnimatedShowcase items={services} label="What we print" />
        </div>
      </div>
    </section>
  );
}
