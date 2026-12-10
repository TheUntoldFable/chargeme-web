import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLanguageCode } from "@/i18n/languages";
import { KEYWORD_PAGES } from "@/content/seo/pages";
import {
  LANDING_KEYS,
  LANDING_SLUGS,
  PRICE_EUR,
  SITE_NAME,
  SITE_URL,
  landingKeyForSlug,
  landingPath,
  type LandingKey,
} from "@/lib/site";
import { SiteFooter, SiteHeader } from "@/components/landing/SiteChrome";
import { PricingSection } from "@/components/landing/LandingPage";
import {
  Breadcrumbs,
  ContentSections,
  JsonLd,
  RelatedPosts,
  StaticFaq,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/components/seo/SeoBlocks";

// Keyword landing pages, each on a localized slug per language:
// /bg/digitalno-menu, /en/digital-menu, /bg/biznes-katalog,
// /en/business-catalog. Any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams({
  params,
}: {
  params: { lang: string };
}) {
  const lang = isLanguageCode(params.lang) ? params.lang : "en";
  return LANDING_KEYS.map((key) => ({ landing: LANDING_SLUGS[key][lang] }));
}

async function resolve(params: Promise<{ lang: string; landing: string }>) {
  const { lang, landing } = await params;
  if (!isLanguageCode(lang)) return null;
  const key = landingKeyForSlug(lang, landing);
  return key ? { lang, key } : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; landing: string }>;
}): Promise<Metadata> {
  const page = await resolve(params);
  if (!page) return {};
  const { lang, key } = page;
  const c = KEYWORD_PAGES[key][lang];
  const path = landingPath(key, lang);

  return {
    title: c.metaTitle,
    description: c.metaDescription,
    keywords: c.keywords,
    alternates: {
      canonical: path,
      languages: {
        en: landingPath(key, "en"),
        bg: landingPath(key, "bg"),
        "x-default": landingPath(key, "en"),
      },
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      locale: lang === "bg" ? "bg_BG" : "en_US",
      title: c.metaTitle,
      description: c.metaDescription,
      images: [{ url: "/chargeme-logo.png" }],
    },
  };
}

export default async function KeywordLandingPage({
  params,
}: {
  params: Promise<{ lang: string; landing: string }>;
}) {
  const page = await resolve(params);
  if (!page) notFound();
  const { lang, key } = page;
  const c = KEYWORD_PAGES[key][lang];
  const path = landingPath(key, lang);
  const otherKey: LandingKey = key === "menu" ? "catalog" : "menu";
  const other = KEYWORD_PAGES[otherKey][lang];
  const url = `${SITE_URL}${path}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: c.metaTitle,
        description: c.metaDescription,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#software` },
      },
      {
        "@type": "Service",
        name: c.h1,
        serviceType: c.breadcrumb,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Bulgaria" },
        description: c.metaDescription,
        offers: {
          "@type": "Offer",
          price: PRICE_EUR,
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/${lang}/pricing`,
        },
      },
      faqJsonLd(c.faq),
      breadcrumbJsonLd(lang, [{ name: c.breadcrumb, path }]),
    ],
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <JsonLd data={jsonLd} />
      <SiteHeader />

      <section className="relative overflow-hidden border-b border-white/5 bg-gradient-to-b from-[#0d0d0d] via-[#0b0b0b] to-[#111111] px-6 py-20">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-[700px] w-[700px] -translate-x-1/2 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.08),transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl">
          <Breadcrumbs lang={lang} current={c.breadcrumb} />
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1 text-xs font-semibold text-yellow-400/90">
            {c.eyebrow}
          </div>
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {c.h1}
          </h1>
          <p className="mb-8 max-w-3xl text-lg leading-relaxed text-gray-300">
            {c.lead}
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href={`/${lang}#demo`}
              className="inline-flex items-center justify-center rounded-md bg-yellow-400 px-6 py-3 font-semibold text-black transition hover:brightness-95"
            >
              {c.primaryCta}
            </Link>
            <Link
              href={`/${lang}/pricing`}
              className="inline-flex items-center justify-center rounded-md border border-yellow-400/40 px-6 py-3 font-semibold text-yellow-400 transition hover:bg-yellow-400/10"
            >
              {c.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-6 pb-8">
        <ContentSections sections={c.sections} />
        <p className="mt-10 rounded-xl border border-white/10 bg-white/5 p-5 text-gray-300">
          {c.crossLinkLead}{" "}
          <Link
            href={landingPath(otherKey, lang)}
            className="font-semibold text-yellow-400 hover:underline"
          >
            {other.breadcrumb.toLowerCase()}
          </Link>
          .
        </p>
      </article>

      <PricingSection demoHref={`/${lang}#demo`} />

      <div className="mx-auto max-w-4xl px-6 pb-20">
        <StaticFaq heading={c.faqHeading} faq={c.faq} />
        <RelatedPosts
          lang={lang}
          heading={c.relatedHeading}
          slugs={c.relatedSlugs}
        />
      </div>

      <SiteFooter />
    </main>
  );
}
