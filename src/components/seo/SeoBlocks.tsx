import Link from "next/link";
import type { LanguageCode } from "@/i18n/languages";
import { getPostBySlug } from "@/content/blog";
import type { ContentSection } from "@/content/seo/pages";
import type { FaqEntry } from "@/content/blog/types";
import { SITE_URL } from "@/lib/site";

// Server-rendered building blocks for the standalone SEO pages. Everything
// here is plain HTML in the initial response, so crawlers see all of it.

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function breadcrumbJsonLd(
  lang: LanguageCode,
  items: { name: string; path: string }[],
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "ChargeM3", path: `/${lang}` },
      ...items,
    ].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqJsonLd(faq: FaqEntry[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };
}

export function Breadcrumbs({
  lang,
  current,
}: {
  lang: LanguageCode;
  current: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-500">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href={`/${lang}`} className="hover:text-yellow-400">
            ChargeM3
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-gray-300">
          {current}
        </li>
      </ol>
    </nav>
  );
}

export function ContentSections({ sections }: { sections: ContentSection[] }) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.heading} className="mt-12">
          <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
            {section.heading}
          </h2>
          {section.paragraphs.map((p, i) => (
            <p key={i} className="mb-4 leading-relaxed text-gray-300">
              {p}
            </p>
          ))}
          {section.bullets && (
            <ul className="mt-2 space-y-3">
              {section.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-gray-300">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400"
                  />
                  <span className="leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  );
}

export function StaticFaq({
  heading,
  faq,
}: {
  heading: string;
  faq: FaqEntry[];
}) {
  return (
    <section className="mt-14">
      <h2 className="mb-6 text-2xl font-bold text-white sm:text-3xl">
        {heading}
      </h2>
      <div className="space-y-3">
        {faq.map((entry) => (
          <details
            key={entry.question}
            className="group rounded-xl border border-white/10 bg-[#111214] px-5 py-4 open:border-yellow-400/30"
          >
            <summary className="cursor-pointer list-none font-semibold text-white marker:hidden">
              <span className="flex items-center justify-between gap-4">
                {entry.question}
                <span
                  aria-hidden="true"
                  className="text-yellow-400 transition group-open:rotate-45"
                >
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              {entry.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function RelatedPosts({
  lang,
  heading,
  slugs,
}: {
  lang: LanguageCode;
  heading: string;
  slugs: string[];
}) {
  const posts = slugs
    .map((slug) => getPostBySlug(slug, lang))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  if (posts.length === 0) return null;

  return (
    <section className="mt-14">
      <h2 className="mb-6 text-2xl font-bold text-white sm:text-3xl">
        {heading}
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/${lang}/blog/${post.slug}`}
              className="group block h-full rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-yellow-400/40"
            >
              <span className="block font-semibold text-white group-hover:text-yellow-400">
                {post.title}
              </span>
              <span className="mt-2 block text-sm text-gray-400">
                {post.excerpt}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
