"use client";

import * as React from "react";

import type { Locale } from "@/i18n/locales";
import { ui, type UiStrings } from "@/i18n/ui";

const LocaleContext = React.createContext<Locale>("en");

/** Gives client components the page language. */
export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}

export function useLocale(): Locale {
  return React.use(LocaleContext);
}

/** Interface text in the page language. */
export function useUi(): UiStrings {
  return ui[React.use(LocaleContext)];
}
