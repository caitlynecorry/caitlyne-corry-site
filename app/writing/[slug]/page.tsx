import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/journal/json-ld";
import {
  getPublishedArticle,
  getPublishedArticles,
  relatedArticles,
  safeRead,
} from "@/lib/journal";
import { JOURNAL_AUTHOR, formatDate, getCategory, readingMinutes } from "@/lib/journal-shared";
import { sanitizeArticleHtml } from "@/lib/sanitize";
import { SITE_NAME, SITE_URL, SOCIAL, SUBSTACK_NAME } from "@/lib/site";

export const revalidate = 60;

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  const articles = await safeRead(getPublishedArticles, []);
  return articles.map((a) => ({ slug: a.slug }));
}

function isMeaningfullyUpdated(publishedAt: string, updatedAt: string) {
  return new Date(updatedAt).getTime() - new Date(publishedAt).getTime() > 86_400_000;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await safeRead(() => getPublishedArticle(params.slug), null);
  if (!article) return { title: "Not found", robots: { index: false } };

  const title = article.seoTitle || `${article.title} | ${SITE_NAME}`;
  const description = article.metaDescription || article.excerpt;
  const path = `/writing/${article.slug}`;
  const images = article.featuredImageUrl
    ? [{ url: article.featuredImageUrl, alt: article.featuredImageAlt ?? "" }]
    : [{ url: "/og.png", width: 1200, height: 630, alt: SITE_NAME }];

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    authors: [{ name: JOURNAL_AUTHOR, url: `${SITE_URL}/about` }],
    openGraph: {
      type: "article",
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [JOURNAL_AUTHOR],
      section: getCategory(article.category)?.name,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await safeRead(() => getPublishedArticle(params.slug), null);
  if (!article) notFound();

  const all = await safeRead(getPublishedArticles, []);
  const related = relatedArticles(article, all);
  const category = getCategory(article.category);
  const html = sanitizeArticleHtml(article.content);
  const url = `${SITE_URL}/writing/${article.slug}`;
  const updated = isMeaningfullyUpdated(article.publishedAt, article.updatedAt);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.metaDescription || article.excerpt,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { "@type": "Person", name: JOURNAL_AUTHOR, url: `${SITE_URL}/about` },
    publisher: { "@type": "Person", name: JOURNAL_AUTHOR, url: SITE_URL },
    articleSection: category?.name,
    ...(article.featuredImageUrl ? { image: [article.featuredImageUrl] } : {}),
  };

  return (
    <>
      <SiteHeader />
      <JsonLd data={articleJsonLd} />
      <main id="main">
        <article>
          <header className="mx-auto grid max-w-page grid-cols-12 gap-x-6 gap-y-8 px-6 pb-14 pt-10 md:px-12 md:pb-20 md:pt-20">
            <nav aria-label="Breadcrumb" className="annotation col-span-12 md:col-span-3">
              <Link href="/writing" className="text-link">
                Writing
              </Link>
              {category ? (
                <>
                  <span aria-hidden="true"> &nbsp;/&nbsp; </span>
                  <Link href={`/writing/category/${category.slug}`} className="text-link">
                    {category.name}
                  </Link>
                </>
              ) : null}
            </nav>
            <div className="col-span-12 flex flex-col gap-8 md:col-span-8">
              <h1 className="text-balance font-grotesk text-[clamp(2.25rem,5.4vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em]">
                {article.title}
              </h1>
              {article.excerpt ? (
                <p className="max-w-measure text-pretty font-grotesk text-[20px] leading-[1.55] text-charcoal">
                  {article.excerpt}
                </p>
              ) : null}
              <p className="annotation flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/15 pt-5">
                <span>
                  By{" "}
                  <Link href="/about" rel="author" className="text-link text-ink">
                    {JOURNAL_AUTHOR}
                  </Link>
                </span>
                <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                {updated ? (
                  <span>
                    Revised <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
                  </span>
                ) : null}
                <span>{readingMinutes(html)} min</span>
              </p>
            </div>
          </header>

          {article.featuredImageUrl ? (
            <div className="mx-auto max-w-page px-6 md:px-12">
              <figure className="photo aspect-[3/2] max-h-[70vh] w-full">
                <Image
                  src={article.featuredImageUrl}
                  alt={article.featuredImageAlt ?? ""}
                  fill
                  priority
                  sizes="(min-width: 1280px) 1200px, 100vw"
                  className="object-cover"
                />
              </figure>
            </div>
          ) : null}

          <div className="mx-auto max-w-page px-6 py-16 md:px-12 md:py-24">
            <div className="journal-prose max-w-[38rem] md:ml-[25%]" dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        </article>

        {related.length > 0 ? (
          <section aria-labelledby="related" className="border-t border-ink/15">
            <div className="mx-auto grid max-w-page grid-cols-12 gap-x-6 gap-y-6 px-6 py-14 md:px-12 md:py-20">
              <h2 id="related" className="annotation col-span-12 md:col-span-3">
                Related essays
              </h2>
              <ul className="col-span-12 md:col-span-9">
                {related.map((a) => (
                  <li key={a.slug} className="border-b border-ink/15 first:border-t">
                    <Link href={`/writing/${a.slug}`} className="group flex items-baseline justify-between gap-6 py-5">
                      <span className="font-grotesk text-[clamp(1.25rem,2vw,1.625rem)] font-medium tracking-[-0.015em] transition-colors group-hover:text-pink-muted">
                        {a.title}
                      </span>
                      <time dateTime={a.publishedAt} className="annotation hidden shrink-0 sm:inline">
                        {formatDate(a.publishedAt)}
                      </time>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="border-t border-ink/15 bg-pink">
          <div className="mx-auto flex max-w-page flex-col gap-4 px-6 py-14 md:flex-row md:items-baseline md:justify-between md:px-12">
            <p className="font-grotesk text-xl tracking-[-0.01em]">More writing, letters, and poetry at {SUBSTACK_NAME}.</p>
            <a href={SOCIAL.substack.href} target="_blank" rel="noreferrer" className="text-link font-grotesk text-lg decoration-ink">
              Read on Substack<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
