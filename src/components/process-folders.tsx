"use client";

import Image from "next/image";
import * as React from "react";

import { type ArtPreset, GlassFolder } from "@/components/glass-folder";
import { XIcon } from "lucide-react";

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
          meta={`Step ${step.n} · ${step.folder.files.length} items`}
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

export function ProcessFolders({ steps }: { steps: readonly ProcessStep[] }) {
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
              <p className="mt-2 text-xs font-medium text-ink-muted">
                Tap or click the folder to open it.
              </p>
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
            Close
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
              Step {viewing?.step.n} · {viewing?.step.folder.label}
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
