import { getRelativeLocaleUrl } from "astro:i18n";
import { getTranslations, type Locale } from "./translations";

export function getLocaleFromUrl(url: URL): Locale {
  const [, firstSegment] = url.pathname.split("/");

  if (firstSegment === "ar") {
    return "ar";
  }

  return "en";
}

export function useTranslations(locale: Locale) {
  return getTranslations(locale);
}

export function getDirection(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

/**
 * Generate a localized URL using Astro's i18n routing.
 */
export function getLocalizedPath(locale: Locale, path: string) {
  const cleanPath = path.replace(/^\/+|\/+$/g, "");

  return cleanPath
    ? getRelativeLocaleUrl(locale, cleanPath)
    : getRelativeLocaleUrl(locale);
}
