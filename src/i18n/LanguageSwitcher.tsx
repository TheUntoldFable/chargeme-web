"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

import { LANGUAGES, type LanguageCode } from "./config";
import { landingKeyForSlug, landingPath } from "@/lib/site";

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const current = i18n.resolvedLanguage ?? i18n.language;

  const switchTo = (code: LanguageCode) => {
    const rest = pathname.replace(/^\/(en|bg)(?=\/|$)/, "");
    // Keyword landing pages use a different slug per language.
    const from: LanguageCode = /^\/bg(\/|$)/.test(pathname) ? "bg" : "en";
    const landing = landingKeyForSlug(from, rest.slice(1));
    const target = landing ? landingPath(landing, code) : `/${code}${rest}`;
    router.push(target, { scroll: false });
  };

  return (
    <div
      role="group"
      aria-label={t("nav.languageAria")}
      className="flex items-center rounded-full border border-white/10 bg-white/5 p-0.5"
    >
      {LANGUAGES.map((lng) => {
        const active = current === lng.code;
        return (
          <button
            key={lng.code}
            type="button"
            onClick={() => switchTo(lng.code)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-widest transition ${
              active
                ? "bg-yellow-400 text-black"
                : "text-gray-300 hover:text-yellow-400"
            }`}
          >
            {lng.label}
          </button>
        );
      })}
    </div>
  );
}
