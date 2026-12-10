import type { LanguageCode } from "@/i18n/languages";

// Single source of truth for facts that appear in metadata, structured data
// and copy. Change the price here and in the locale files together.
export const SITE_URL = "https://chargem3.com";
export const SITE_NAME = "ChargeM3";
export const CONTACT_EMAIL = "chargem3info@gmail.com";
export const CONTACT_PHONE = "+359884011730";
export const CONTACT_PHONE_DISPLAY = "+359 88 401 1730";

export const PRICE_EUR = 49;
export const TRIAL_DAYS = 30;
export const LONG_CONTRACT_DISCOUNT_PCT = 15;

/**
 * Keyword landing pages. Each language has its own slug so the URL itself
 * carries the search term ("digitalno-menu" for Bulgarian searches).
 */
export const KEYWORD_PAGE_SLUG: Record<LanguageCode, string> = {
  en: "digital-menu",
  bg: "digitalno-menu",
};

export const keywordPagePath = (lang: LanguageCode) =>
  `/${lang}/${KEYWORD_PAGE_SLUG[lang]}`;
