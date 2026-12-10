import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLanguageCode, type LanguageCode } from "@/i18n/languages";
import { FAQ_PAGE, KEYWORD_PAGE } from "@/content/seo/pages";
import type { FaqEntry } from "@/content/blog/types";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import en from "@/i18n/locales/en.json";
import bg from "@/i18n/locales/bg.json";
import { SiteFooter, SiteHeader } from "@/components/landing/SiteChrome";
import {
  Breadcrumbs,
  JsonLd,
  RelatedPosts,
  StaticFaq,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/components/seo/SeoBlocks";

const HOME_FAQ: Record<LanguageCode, FaqEntry[]> = {
  en: en.faq.items,
  bg: bg.faq.items,
};

// Homepage FAQ first, then the digital-menu questions that are not already
// covered there.
function faqFor(lang: LanguageCode): FaqEntry[] {
  const seen = new Set(HOME_FAQ[lang].map((f) => f.question));
  return [
    ...HOME_FAQ[lang],
    ...KEYWORD_PAGE[lang].faq.slice(2).filter((f) => !seen.has(f.question)),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguageCode(lang)) return {};
  const c = FAQ_PAGE[lang];
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: {
      canonical: `/${lang}/faq`,
      languages: { en: "/en/faq", bg: "/bg/faq", "x-default": "/en/faq" },
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/${lang}/faq`,
      siteName: SITE_NAME,
      title: c.metaTitle,
      description: c.metaDescription,
      images: [{ url: "/chargeme-logo.png" }],
    },
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLanguageCode(lang)) notFound();
  const c = FAQ_PAGE[lang];
  const faq = faqFor(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { ...faqJsonLd(faq), "@id": `${SITE_URL}/${lang}/faq`, inLanguage: lang },
      breadcrumbJsonLd(lang, [{ name: c.breadcrumb, path: `/${lang}/faq` }]),
    ],
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <JsonLd data={jsonLd} />
      <SiteHeader />

      <div className="mx-auto max-w-3xl px-6 py-16">
        <Breadcrumbs lang={lang} current={c.breadcrumb} />
        <h1 className="mb-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
          {c.h1}
        </h1>
        <p className="text-lg leading-relaxed text-gray-300">{c.lead}</p>

        <StaticFaq heading={c.breadcrumb} faq={faq} />
        <RelatedPosts lang={lang} heading={c.relatedHeading} slugs={c.relatedSlugs} />

        <div className="mt-12 text-center">
          <Link
            href={`/${lang}#demo`}
            className="inline-flex items-center justify-center rounded-md bg-yellow-400 px-6 py-3 font-semibold text-black transition hover:brightness-95"
          >
            {c.cta}
          </Link>
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
