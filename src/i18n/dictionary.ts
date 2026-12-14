import { translations, type Dictionary } from "@/locales/translations";
import type { Locale } from "@/i18n/config";

// Compile-time check that every locale has the same shape as `en`.
const dictionaries: Record<Locale, Dictionary> = translations;

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];
