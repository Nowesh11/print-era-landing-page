"use client";

import Image from "next/image";
import * as React from "react";

import { type ArtPreset, GlassFolder } from "@/components/glass-folder";
import { useUi } from "@/components/locale-provider";
import { ChevronRight, NotebookText, XIcon } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ProcessFile } from "@/content/steps";

export type ProcessStep = {
  n: string;
  title: string;
  body: string;
  folder: {
    label: string;
    art: ArtPreset;
    seed: number;
    files: readonly ProcessFile[];
  };
};

/** A folder sized to its column (max 340 px), measured on the client. */
function FittedFolder({
  step,
  index,
  onFile,
}: {
  step: ProcessStep;
  index: number;
  onFile: (file: ProcessFile) => void;
}) {
  const ui = useUi();
  const ref = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(0);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.min(340, Math.floor(entry.contentRect.width)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex w-full justify-center">
      {width > 0 ? (
        <GlassFolder
          label={step.folder.label}
          meta={ui.process.stepItems(step.n, step.folder.files.length)}
          art={step.folder.art}
          seed={step.folder.seed}
          files={step.folder.files}
          badge={step.n}
          width={width}
          appearDelay={index * 140}
          onFileSelect={(file) => onFile(file as ProcessFile)}
        />
      ) : (
        <div
          aria-hidden="true"
          className="aspect-[340/326] w-full max-w-[340px]"
        />
      )}
    </div>
  );
}

/**
 * The three steps as glass folders. Under each folder its contents are also
 * listed as plain buttons, so every photo and note is one tap away without
 * opening the folder first (the client found the folders hard to get into).
 */
export function ProcessFolders({ steps }: { steps: readonly ProcessStep[] }) {
  const ui = useUi();
  const [viewing, setViewing] = React.useState<{
    file: ProcessFile;
    step: ProcessStep;
  } | null>(null);

  return (
    <>
      <ol className="grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
        {steps.map((step, i) => (
          <li
            key={step.n}
            className="flex flex-col items-center md:last:col-span-2 xl:last:col-span-1"
          >
            <FittedFolder
              step={step}
              index={i}
              onFile={(file) => setViewing({ file, step })}
            />
            <div className="mt-6 w-full max-w-[340px]">
              <div className="flex items-center gap-3">
                <span className="glass-pill px-3 py-1 stat text-xs font-semibold text-brand-indigo">
                  {step.n}
                </span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed">{step.body}</p>
              <p className="mt-4 mb-2 text-xs font-semibold tracking-[0.14em] text-brand-indigo uppercase">
                {ui.process.insideFolder}
              </p>
              <ul className="grid gap-2">
                {step.folder.files.map((file) => (
                  <li key={file.name}>
                    <button
                      type="button"
                      onClick={() => setViewing({ file, step })}
                      className="group flex w-full items-center gap-3 rounded-card-sm border border-line bg-white/70 p-2 pr-3 text-left shadow-soft transition-colors hover:border-brand-indigo/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-indigo"
                    >
                      <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-surface-muted text-brand-indigo">
                        {file.image ? (
                          <Image
                            src={file.image}
                            alt=""
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        ) : (
                          <NotebookText className="size-5" aria-hidden="true" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-ink">
                          {file.name}
                        </span>
                        {file.meta ? (
                          <span className="block text-xs text-ink-muted">
                            {file.meta}
                          </span>
                        ) : null}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-brand-indigo">
                        {ui.process.open}
                        <ChevronRight
                          className="size-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <Dialog
        open={viewing !== null}
        onOpenChange={(open) => !open && setViewing(null)}
      >
        <DialogContent
          showCloseButton={false}
          className="glass-strong gap-0 overflow-hidden rounded-card-lg p-0 sm:max-w-3xl"
        >
          <DialogClose className="glass-pill absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-ink">
            {ui.process.close}
            <XIcon className="size-4" aria-hidden="true" />
          </DialogClose>
          {viewing?.file.full ? (
            <div className="relative h-[min(68vh,640px)] w-full bg-slate-950">
              <Image
                src={viewing.file.full}
                alt={viewing.file.alt ?? ""}
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-contain"
              />
            </div>
          ) : null}
          <div className="space-y-2 p-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-indigo uppercase">
              {ui.process.step} {viewing?.step.n} · {viewing?.step.folder.label}
            </p>
            <DialogTitle className="font-heading text-xl font-semibold text-ink">
              {viewing?.file.name}
            </DialogTitle>
            <DialogDescription className="text-sm text-ink-body">
              {viewing?.step.title}
            </DialogDescription>
            {viewing?.file.lines ? (
              <ul className="mt-3 space-y-2">
                {viewing.file.lines.map((line) => (
                  <li
                    key={line}
                    className="flex items-center gap-2 text-sm text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full bg-gradient-cta"
                    />
                    {line}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
