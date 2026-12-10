import type { MetadataRoute } from "next";
import { LANGUAGES } from "@/i18n/languages";
import { getAllPosts } from "@/content/blog";
import { SITE_URL, KEYWORD_PAGE_SLUG } from "@/lib/site";

const siteUrl = SITE_URL;
const BUILD_DATE = new Date().toISOString().slice(0, 10);

const alternatesFor = (path: (lang: string) => string) => ({
  languages: Object.fromEntries(
    LANGUAGES.map((l) => [l.code, `${siteUrl}${path(l.code)}`]),
  ),
});

export default function sitemap(): MetadataRoute.Sitemap {
  const home = LANGUAGES.map((l) => ({
    url: `${siteUrl}/${l.code}`,
    lastModified: BUILD_DATE,
    changeFrequency: "weekly" as const,
    priority: 1,
    alternates: alternatesFor((lang) => `/${lang}`),
  }));

  const keywordPages = LANGUAGES.map((l) => ({
    url: `${siteUrl}/${l.code}/${KEYWORD_PAGE_SLUG[l.code]}`,
    lastModified: BUILD_DATE,
    changeFrequency: "weekly" as const,
    priority: 0.95,
    alternates: alternatesFor((lang) => `/${lang}/${KEYWORD_PAGE_SLUG[lang as keyof typeof KEYWORD_PAGE_SLUG]}`),
  }));

  const productPages = ["pricing", "faq"].flatMap((page) =>
    LANGUAGES.map((l) => ({
      url: `${siteUrl}/${l.code}/${page}`,
      lastModified: BUILD_DATE,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      alternates: alternatesFor((lang) => `/${lang}/${page}`),
    })),
  );

  const blogIndex = LANGUAGES.map((l) => ({
    url: `${siteUrl}/${l.code}/blog`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
    alternates: alternatesFor((lang) => `/${lang}/blog`),
  }));

  const posts = LANGUAGES.flatMap((l) =>
    getAllPosts(l.code).map((post) => ({
      url: `${siteUrl}/${l.code}/blog/${post.slug}`,
      lastModified: post.dateModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: alternatesFor((lang) => `/${lang}/blog/${post.slug}`),
    })),
  );

  return [...home, ...keywordPages, ...productPages, ...blogIndex, ...posts];
}
