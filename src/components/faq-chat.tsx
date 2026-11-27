"use client";

/*
 * FAQ Chat: adapted from the "FAQ Chat Accordion" pattern. Each question is
 * a chat bubble; opening it shows Print Era "typing" and then the answer
 * slides in as a reply bubble.
 *
 * Print Era changes: Radix Accordion from `radix-ui` and `motion/react`
 * (already in the project) instead of new packages; closed answers are
 * unmounted (the original force-mounted them, so screen readers read every
 * closed answer); no invented timestamp; brand avatar, glass and gradient
 * bubbles; first question open; typing dots skipped under reduced motion.
 */

import { Minus, Plus } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import Image from "next/image";
import { Accordion } from "radix-ui";
import * as React from "react";

import { cn } from "@/lib/utils";

export type FaqChatItem = {
  id: string;
  question: string;
  answer: string;
  /** Small decorative sticker on the question bubble. */
  sticker?: { icon: React.ReactNode; side: "left" | "right" };
};

function Avatar({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full bg-white shadow-soft ring-1 ring-line",
        className,
      )}
    >
      <Image
        src="/images/brand/print-era-mark.png"
        alt=""
        width={309}
        height={512}
        className="h-5 w-auto"
      />
    </span>
  );
}

function Answer({ text }: { text: string }) {
  return (
    <div className="flex items-end gap-2.5 pt-3 pb-1 pl-2 sm:pl-10">
      <Avatar />
      <div className="relative">
        {/* "typing…" while the reply arrives */}
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 0.45, duration: 0.15 }}
          className="absolute bottom-0 left-0 flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3.5 shadow-soft ring-1 ring-line motion-reduce:hidden"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="size-1.5 animate-bounce rounded-full bg-brand-indigo/70"
              style={{ animationDelay: `${i * 120}ms` }}
            />
          ))}
        </motion.span>
        <motion.p
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          className="max-w-md origin-bottom-left rounded-2xl rounded-bl-md bg-gradient-cta px-4 py-3 text-[0.9375rem] leading-relaxed text-white shadow-soft"
        >
          {text}
        </motion.p>
      </div>
    </div>
  );
}

export function FaqChat({
  items,
  defaultOpen,
  className,
}: {
  items: readonly FaqChatItem[];
  /** Id of the question open on load. */
  defaultOpen?: string;
  className?: string;
}) {
  const [open, setOpen] = React.useState(defaultOpen ?? "");

  return (
    <MotionConfig reducedMotion="user">
      <Accordion.Root
        type="single"
        collapsible
        value={open}
        onValueChange={setOpen}
        className={cn("flex flex-col gap-3", className)}
      >
        {items.map((item) => {
          const isOpen = open === item.id;
          return (
            <Accordion.Item key={item.id} value={item.id}>
              <Accordion.Header asChild>
                <h3 className="text-base">
                  <Accordion.Trigger className="group flex w-full items-center gap-3 rounded-2xl text-left outline-none focus-visible:ring-3 focus-visible:ring-brand-indigo/40">
                    <span
                      className={cn(
                        "relative rounded-2xl rounded-tl-md px-4 py-3 font-sans text-[0.9375rem] font-semibold transition-colors duration-(--duration-base)",
                        isOpen
                          ? "bg-brand-indigo/10 text-brand-indigo ring-1 ring-brand-indigo/25"
                          : "bg-white text-ink shadow-soft ring-1 ring-line group-hover:bg-brand-indigo/5",
                      )}
                    >
                      {item.sticker && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute -top-3 grid size-7 place-items-center rounded-full bg-gradient-brand text-white shadow-soft [&_svg]:size-3.5",
                            item.sticker.side === "right"
                              ? "-right-2 rotate-[8deg]"
                              : "-left-2 -rotate-[6deg]",
                          )}
                        >
                          {item.sticker.icon}
                        </span>
                      )}
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full transition-colors",
                        isOpen
                          ? "bg-brand-indigo text-white"
                          : "text-ink-muted group-hover:text-ink",
                      )}
                    >
                      {isOpen ? (
                        <Minus className="size-4" />
                      ) : (
                        <Plus className="size-4" />
                      )}
                    </span>
                  </Accordion.Trigger>
                </h3>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-open:animate-accordion-down data-closed:animate-accordion-up">
                <Answer text={item.answer} />
              </Accordion.Content>
            </Accordion.Item>
          );
        })}
      </Accordion.Root>
    </MotionConfig>
  );
}
