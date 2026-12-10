"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/i18n/LanguageSwitcher";
import { trackEvent } from "@/lib/analytics";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  keywordPagePath,
  landingPath,
} from "@/lib/site";
import type { LanguageCode } from "@/i18n/languages";

function useLang(): LanguageCode {
  const { i18n } = useTranslation();
  return (i18n.resolvedLanguage ?? i18n.language) === "bg" ? "bg" : "en";
}

/**
 * Sticky top bar. On the homepage the section links are in-page anchors so
 * the site keeps its one-page scroll; on every other page they point back to
 * the homepage sections.
 */
export function SiteHeader({ onHome = false }: { onHome?: boolean }) {
  const { t } = useTranslation();
  const lang = useLang();
  const anchor = (id: string) => (onHome ? `#${id}` : `/${lang}#${id}`);

  const navLinks = [
    { key: "features", href: anchor("features") },
    { key: "howItWorks", href: anchor("how-it-works") },
    { key: "pricing", href: anchor("pricing") },
    { key: "faq", href: anchor("faq") },
    { key: "blog", href: `/${lang}/blog` },
    { key: "demo", href: anchor("demo") },
    { key: "booking", href: anchor("booking") },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0c0c0d]/95 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link
          href={`/${lang}`}
          className="flex items-center gap-2"
          aria-label="ChargeM3"
        >
          <Image
            src="/chargeme-logo.png"
            alt="ChargeM3"
            width={209}
            height={52}
            className="h-6 w-auto"
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-6 lg:gap-9">
          {navLinks.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="text-[11px] tracking-widest text-gray-300 hover:text-yellow-400 transition"
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}

// Evergreen guides linked from every page's footer. Slugs exist in both
// languages; labels live in the locale files under footer.guides.
const FOOTER_GUIDES = [
  "what-is-a-qr-digital-menu",
  "how-to-create-a-digital-menu",
  "best-digital-menu-systems-buyers-guide",
  "digital-menu-hidden-costs",
  "digital-menus-vs-printed-menus",
] as const;

export function SiteFooter() {
  const { t } = useTranslation();
  const lang = useLang();
  const home = `/${lang}`;

  const linkClass = "hover:text-yellow-400 transition";

  return (
    <footer className="bg-[#0d0d0d] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-8">
          {/* Brand, price, contact */}
          <div>
            <div className="flex items-center mb-3">
              <Image
                src="/chargeme-logo.png"
                alt="ChargeM3"
                width={209}
                height={52}
                className="h-7 w-auto"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-3">
              {t("footer.blurb")}
            </p>
            <p className="text-sm mb-4">
              <Link
                href={`/${lang}/pricing`}
                className="text-yellow-400 font-semibold hover:underline"
              >
                {t("footer.priceLine")}
              </Link>
            </p>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-yellow-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M4 8l8 5 8-5" />
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                </svg>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className={linkClass}
                  onClick={() =>
                    trackEvent("contact_click", { method: "email" })
                  }
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-yellow-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M22 16.92V19a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3 5.18 2 2 0 0 1 5 3h2.09a2 2 0 0 1 2 1.72c.12.81.32 1.6.59 2.36a2 2 0 0 1-.45 2.11L8.09 10.91a16 16 0 0 0 5 5l1.72-1.14a2 2 0 0 1 2.11-.45c.76.27 1.55.47 2.36.59A2 2 0 0 1 22 16.92z" />
                </svg>
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className={linkClass}
                  onClick={() =>
                    trackEvent("contact_click", { method: "phone" })
                  }
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-yellow-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 21s-6-4.35-6-10a6 6 0 1 1 12 0c0 5.65-6 10-6 10z" />
                  <circle cx="12" cy="11" r="2" />
                </svg>
                {t("footer.location")}
              </li>
            </ul>
          </div>

          {/* Product pages (crawlable, real URLs) */}
          <div>
            <div className="text-white font-semibold mb-3">
              {t("footer.product.title")}
            </div>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href={keywordPagePath(lang)} className={linkClass}>
                  {t("footer.product.digitalMenu")}
                </Link>
              </li>
              <li>
                <Link href={landingPath("catalog", lang)} className={linkClass}>
                  {t("footer.product.catalog")}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/pricing`} className={linkClass}>
                  {t("footer.product.pricing")}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/faq`} className={linkClass}>
                  {t("footer.product.faq")}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/blog`} className={linkClass}>
                  {t("footer.product.blog")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Guides */}
          <div>
            <div className="text-white font-semibold mb-3">
              {t("footer.guides.title")}
            </div>
            <ul className="space-y-2 text-sm text-gray-300">
              {FOOTER_GUIDES.map((slug) => (
                <li key={slug}>
                  <Link href={`/${lang}/blog/${slug}`} className={linkClass}>
                    {t(`footer.guides.items.${slug}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Homepage sections */}
          <div>
            <div className="text-white font-semibold mb-3">
              {t("footer.quickLinks.title")}
            </div>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href={`${home}#features`} className={linkClass}>
                  {t("footer.quickLinks.features")}
                </a>
              </li>
              <li>
                <a href={`${home}#how-it-works`} className={linkClass}>
                  {t("footer.quickLinks.howItWorks")}
                </a>
              </li>
              <li>
                <a href={`${home}#demo`} className={linkClass}>
                  {t("footer.quickLinks.demo")}
                </a>
              </li>
              <li>
                <a href={`${home}#booking`} className={linkClass}>
                  {t("footer.quickLinks.booking")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="border-t border-white/10 pt-6 text-center text-sm text-gray-500"
          suppressHydrationWarning
        >
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </div>
      </div>
    </footer>
  );
}
