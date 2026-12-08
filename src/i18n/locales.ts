/**
 * Site languages. English lives at `/`, Bahasa Melayu at `/ms`.
 * Every piece of copy is stored as a `Localized` pair so the two
 * versions sit side by side in `src/content/`.
 */
export const locales = ["en", "ms"] as const;
export type Locale = (typeof locales)[number];

export type Localized = Readonly<Record<Locale, string>>;

export const localeMeta: Record<
  Locale,
  {
    /** Short label on the switcher. */
    label: string;
    /** Full name, for the switcher's accessible name. */
    name: string;
    /** `<html lang>` */
    htmlLang: string;
    ogLocale: string;
    /** Home page path for this language. */
    path: string;
  }
> = {
  en: {
    label: "EN",
    name: "English",
    htmlLang: "en",
    ogLocale: "en_MY",
    path: "/",
  },
  ms: {
    label: "BM",
    name: "Bahasa Melayu",
    htmlLang: "ms",
    ogLocale: "ms_MY",
    path: "/ms",
  },
};

/** Pick the string for a language. */
export function t(value: Localized, locale: Locale): string {
  return value[locale];
}

/** Pick every string in a list. */
export function tList(values: readonly Localized[], locale: Locale): string[] {
  return values.map((v) => v[locale]);
}
