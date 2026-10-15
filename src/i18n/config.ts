export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
// Arabic-first: the GCC is our primary market
export const defaultLocale: Locale = "ar";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const localeDir = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

export const localeNames: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
};
