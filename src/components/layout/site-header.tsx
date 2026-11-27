"use client";

import { ArrowUpRight, Menu, MessageCircle } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks, site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const whatsappHref = whatsappLink(
  "Hi Print Era! I would like to ask about printing on my wall.",
);

function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#home"
      className={cn("flex shrink-0 items-center rounded-full", className)}
    >
      <Image
        src="/images/brand/print-era-logo.png"
        alt={`${site.name}, ${site.tagline}`}
        width={1200}
        height={514}
        sizes="120px"
        preload
        className="h-9 w-auto sm:h-10"
      />
    </a>
  );
}

/** Floating glass nav pill. White wordmark, so it stays on the dark glass. */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Main"
        data-scrolled={scrolled}
        className={cn(
          "on-media glass-pill mx-auto flex max-w-7xl items-center justify-between gap-3 py-2 pr-2 pl-4 transition-[padding,background-color] duration-(--duration-base) ease-glass sm:pl-5",
          "data-[scrolled=true]:bg-(--glass-fill-strong) data-[scrolled=true]:py-1.5",
        )}
      >
        <Logo />

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="rounded-full px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white xl:px-3.5"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="glass"
            size="icon"
            className="hidden sm:inline-flex"
          >
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="nav-whatsapp"
              aria-label="Chat with us on WhatsApp (opens WhatsApp)"
            >
              <MessageCircle />
            </a>
          </Button>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#contact">
              Get a quote <ArrowUpRight data-icon="inline-end" />
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="glass"
                size="icon"
                className="lg:hidden"
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              aria-describedby={undefined}
              className="on-media border-white/10 bg-slate-950/95 p-6 text-white [&_[data-slot=sheet-close]]:text-white"
            >
              <SheetTitle className="text-white">Menu</SheetTitle>
              <ul className="mt-2 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <SheetClose asChild>
                      <a
                        href={`#${link.id}`}
                        className="block rounded-card-sm px-4 py-3 text-base font-medium text-white/90 hover:bg-white/10"
                      >
                        {link.label}
                      </a>
                    </SheetClose>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3">
                <Button asChild size="lg">
                  <a href="#contact">
                    Get a quote <ArrowUpRight data-icon="inline-end" />
                  </a>
                </Button>
                <Button asChild variant="glass" size="lg">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle data-icon="inline-start" />
                    WhatsApp {site.whatsapp.display}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
