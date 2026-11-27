import { HoverSlider } from "@/components/hover-slider";
import { highlights } from "@/content/highlights";

const eyebrows: Record<string, string> = {
  quality: "print resolution",
  options: "high, any width",
};
const stats: Record<string, string | undefined> = {
  quality: "2,400 DPI",
  options: "23 ft",
};

const slides = highlights.cards.map((c) => ({
  id: c.id,
  title: c.title,
  stat: stats[c.id],
  eyebrow: eyebrows[c.id],
  body: c.body,
  image: c.image,
}));

export function Highlights() {
  return (
    <section
      aria-labelledby="highlights-title"
      className="relative isolate overflow-hidden bg-surface py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-1/3 right-0 size-[50vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-glow-lavender),transparent)] opacity-45 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-brand-indigo uppercase">
            Why Print Era
          </p>
          <h2 id="highlights-title" className="text-title font-semibold">
            Designed for your space,{" "}
            <span className="text-gradient-brand">printed onto it</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg">{highlights.intro}</p>
        </div>
        <HoverSlider slides={slides} />
      </div>
    </section>
  );
}
