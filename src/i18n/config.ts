export const locales = ["en", "ja"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Open Graph locale codes */
export const ogLocale: Record<Locale, string> = { en: "en_US", ja: "ja_JP" };
