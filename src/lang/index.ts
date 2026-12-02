import { es } from "./es";
import { en } from "./en";

export type Locale = "es" | "en";

const translations = { es, en };

export function getTranslations(locale: Locale) {
  return translations[locale];
}
