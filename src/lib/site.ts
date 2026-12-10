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
export const LANDING_SLUGS = {
  menu: { en: "digital-menu", bg: "digitalno-menu" },
  catalog: { en: "business-catalog", bg: "biznes-katalog" },
} as const satisfies Record<string, Record<LanguageCode, string>>;

export type LandingKey = keyof typeof LANDING_SLUGS;
export const LANDING_KEYS = Object.keys(LANDING_SLUGS) as LandingKey[];

export const landingPath = (key: LandingKey, lang: LanguageCode) =>
  `/${lang}/${LANDING_SLUGS[key][lang]}`;

/** The landing page a slug belongs to in a given language, if any. */
export const landingKeyForSlug = (
  lang: LanguageCode,
  slug: string,
): LandingKey | undefined =>
  LANDING_KEYS.find((key) => LANDING_SLUGS[key][lang] === slug);

// The digital-menu page is the main keyword page; these keep its callers short.
export const KEYWORD_PAGE_SLUG: Record<LanguageCode, string> = LANDING_SLUGS.menu;
export const keywordPagePath = (lang: LanguageCode) => landingPath("menu", lang);
