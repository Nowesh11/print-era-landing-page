import { ArrowUpRight } from "lucide-react";

import { ProcessFolders } from "@/components/process-folders";
import { Button } from "@/components/ui/button";
import { howItWorks } from "@/content/steps";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-surface py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-1/4 -right-1/4 size-[50vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-glow-lavender),transparent)] opacity-45 blur-3xl" />
        <div className="absolute -bottom-1/3 -left-1/5 size-[45vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-glow-cyan),transparent)] opacity-15 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(var(--color-slate-400) 1px, transparent 1.4px)",
            backgroundSize: "22px 22px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-brand-indigo uppercase">
              {howItWorks.eyebrow}
            </p>
            <h2 id="how-it-works-title" className="text-title font-semibold">
              {howItWorks.title[0]}
              <br />
              <span className="text-gradient-brand">{howItWorks.title[1]}</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg">{howItWorks.intro}</p>
          </div>
          <Button asChild size="lg" className="self-start lg:self-auto">
            <a href={howItWorks.cta.href}>
              {howItWorks.cta.label} <ArrowUpRight data-icon="inline-end" />
            </a>
          </Button>
        </div>

        <ProcessFolders steps={howItWorks.steps} />
      </div>
    </section>
  );
}
