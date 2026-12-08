export const locales = ["fr", "en"];
export const defaultLocale = "en";

export function hasLocale(lang) {
  return locales.includes(lang);
}
