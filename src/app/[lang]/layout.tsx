import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import I18nProvider from "@/i18n/I18nProvider";
import CookieBanner from "@/components/CookieBanner";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  PRICE_EUR,
  SITE_URL,
} from "@/lib/site";
import {
  LANGUAGES,
  isLanguageCode,
  type LanguageCode,
} from "@/i18n/languages";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = SITE_URL;

const seo: Record<
  LanguageCode,
  { title: string; description: string; keywords: string[]; locale: string }
> = {
  en: {
    title: "QR Digital Menu & Ordering for Restaurants | ChargeM3",
    description:
      "QR code digital menu for restaurants, cafés and bars. Guests scan, order and pay from their phones — no app needed. €49/month, first 30 days free, no setup fee.",
    keywords: [
      "digital menu",
      "QR menu",
      "QR code menu",
      "digital menu for restaurants",
      "restaurant ordering system",
      "QR code ordering",
      "contactless ordering",
      "online menu",
    ],
    locale: "en_US",
  },
  bg: {
    title: "Дигитално меню и QR меню за ресторанти | ChargeM3",
    description:
      "Дигитално меню с QR код за ресторанти, кафенета и барове. Гостите сканират, поръчват и плащат от телефона — без приложение. 49 € на месец, 30 дни безплатно.",
    keywords: [
      "дигитално меню",
      "дигитално меню за ресторант",
      "QR меню",
      "меню с QR код",
      "електронно меню",
      "онлайн меню",
      "система за поръчки ресторант",
      "безконтактно поръчване",
    ],
    locale: "bg_BG",
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGUAGES.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const { title, description, keywords, locale } =
    seo[isLanguageCode(lang) ? lang : "en"];

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: "%s | ChargeM3",
    },
    description,
    keywords,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        en: "/en",
        bg: "/bg",
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
      url: `${siteUrl}/${lang}`,
      siteName: "ChargeM3",
      locale,
      title,
      description,
      images: [{ url: "/chargeme-logo.png" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/chargeme-logo.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "ChargeM3",
      url: siteUrl,
      logo: `${siteUrl}/chargeme-logo.png`,
      description: seo.en.description,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sofia",
        addressCountry: "BG",
      },
      areaServed: "BG",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        availableLanguage: ["Bulgarian", "English"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "ChargeM3",
      inLanguage: ["en", "bg"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "ChargeM3",
      alternateName: ["ChargeM3 QR menu", "ChargeM3 дигитално меню"],
      url: siteUrl,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Restaurant digital menu and QR ordering",
      operatingSystem: "Web, iOS, Android",
      description: seo.en.description,
      publisher: { "@id": `${siteUrl}/#organization` },
      offers: {
        "@type": "Offer",
        price: PRICE_EUR,
        priceCurrency: "EUR",
        category: "SaaS subscription",
        url: `${siteUrl}/en/pricing`,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: PRICE_EUR,
          priceCurrency: "EUR",
          valueAddedTaxIncluded: false,
          unitText: "MONTH",
        },
      },
    },
  ],
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isLanguageCode(lang)) {
    notFound();
  }

  return (
    <html lang={lang} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-5LLL28LJE9"
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;

            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied'
            });

            gtag('js', new Date());
            gtag('config', 'G-5LLL28LJE9');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <I18nProvider lang={lang}>
          {children}
          <CookieBanner />
        </I18nProvider>
      </body>
    </html>
  );
}
