import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLanguageCode } from "@/i18n/languages";
import { PRICING_PAGE } from "@/content/seo/pages";
import {
  PRICE_EUR,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import { SiteFooter, SiteHeader } from "@/components/landing/SiteChrome";
import { FaqSection, PricingSection } from "@/components/landing/LandingPage";
import {
  Breadcrumbs,
  ContentSections,
  JsonLd,
  RelatedPosts,
  breadcrumbJsonLd,
} from "@/components/seo/SeoBlocks";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguageCode(lang)) return {};
  const c = PRICING_PAGE[lang];
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: {
      canonical: `/${lang}/pricing`,
      languages: { en: "/en/pricing", bg: "/bg/pricing", "x-default": "/en/pricing" },
    },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/${lang}/pricing`,
      siteName: SITE_NAME,
      title: c.metaTitle,
      description: c.metaDescription,
      images: [{ url: "/chargeme-logo.png" }],
    },
  };
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLanguageCode(lang)) notFound();
  const c = PRICING_PAGE[lang];
  const url = `${SITE_URL}/${lang}/pricing`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: lang === "bg" ? "ChargeM3 дигитално QR меню" : "ChargeM3 QR digital menu",
        description: c.metaDescription,
        brand: { "@type": "Brand", name: SITE_NAME },
        image: `${SITE_URL}/chargeme-logo.png`,
        url,
        offers: {
          "@type": "Offer",
          url,
          price: PRICE_EUR,
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          seller: { "@id": `${SITE_URL}/#organization` },
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: PRICE_EUR,
            priceCurrency: "EUR",
            valueAddedTaxIncluded: false,
            unitText: "MONTH",
            referenceQuantity: {
              "@type": "QuantitativeValue",
              value: 1,
              unitCode: "MON",
            },
          },
        },
      },
      breadcrumbJsonLd(lang, [{ name: c.breadcrumb, path: `/${lang}/pricing` }]),
    ],
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <JsonLd data={jsonLd} />
      <SiteHeader />

      <section className="bg-gradient-to-b from-[#0d0d0d] to-[#0e0e0e] px-6 pt-16 pb-4">
        <div className="mx-auto max-w-4xl">
          <Breadcrumbs lang={lang} current={c.breadcrumb} />
          <h1 className="mb-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {c.h1}
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-gray-300">
            {c.lead}
          </p>
        </div>
      </section>

      <PricingSection demoHref={`/${lang}#demo`} />

      <div className="mx-auto max-w-4xl px-6 pb-4">
        <ContentSections sections={c.sections} />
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

      <FaqSection />
      <SiteFooter />
    </main>
  );
}
