import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatDate, getCategory, pickFeatured, type ArticleSummary } from "@/lib/journal-shared";
import { SHOW_PLACEHOLDERS, SOCIAL, SUBSTACK_NAME } from "@/lib/site";
import type { Crumb } from "@/components/journal/breadcrumbs";

const PLACEHOLDER: ArticleSummary = {
  slug: "",
  title: "Placeholder essay title",
  excerpt: "Development placeholder. This row never renders in production; publish an essay from the admin to replace it.",
  category: "essays",
  featuredImageUrl: null,
  featuredImageAlt: null,
  featured: false,
  publishedAt: new Date("2026-01-01").toISOString(),
  updatedAt: new Date("2026-01-01").toISOString(),
};

function Row({ article }: { article: ArticleSummary }) {
  const category = getCategory(article.category);
  const inner = (
    <>
      <time dateTime={article.publishedAt} className="annotation col-span-12 md:col-span-2">
        {formatDate(article.publishedAt)}
      </time>
      <div className="col-span-12 md:col-span-6">
        <h3 className="font-grotesk text-[clamp(1.5rem,2.6vw,2.125rem)] font-medium leading-[1.12] tracking-[-0.02em] transition-colors duration-300 group-hover:text-pink-muted">
          {article.title}
        </h3>
        {category ? <p className="annotation mt-3">{category.name}</p> : null}
      </div>
      <p className="col-span-12 text-pretty font-grotesk text-[17px] leading-relaxed text-charcoal md:col-span-4">
        {article.excerpt}
      </p>
    </>
  );

  return (
    <li className="border-b border-ink/15">
      {article.slug ? (
        <Link href={`/writing/${article.slug}`} className="group grid grid-cols-12 gap-x-6 gap-y-3 py-8 md:py-10">
          {inner}
        </Link>
      ) : (
        <div className="grid grid-cols-12 gap-x-6 gap-y-3 py-8 opacity-70 md:py-10" aria-label="Development placeholder">
          {inner}
        </div>
      )}
    </li>
  );
}

export function JournalListing({
  title,
  intro,
  articles,
  emptyMessage,
}: {
  eyebrow?: string;
  title: string;
  intro: string;
  articles: ArticleSummary[];
  activeCategory?: string;
  crumbs?: Crumb[];
  emptyMessage: string;
}) {
  const featured = pickFeatured(articles);
  const rest = articles.filter((a) => a.slug !== featured?.slug);
  const archive = rest.length === 0 && articles.length === 0 && SHOW_PLACEHOLDERS ? [PLACEHOLDER] : rest;

  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="mx-auto max-w-page px-6 pb-14 pt-10 md:px-12 md:pb-20 md:pt-20">
          <p className="annotation mb-10 md:mb-16">Writing / Index</p>
          <h1 className="font-grotesk text-[clamp(3rem,9vw,8rem)] font-medium leading-[0.95] tracking-[-0.04em]">{title}</h1>
          <p className="mt-8 max-w-measure text-pretty font-grotesk text-[19px] leading-[1.65]">{intro}</p>
        </section>

        {featured ? (
          <section aria-labelledby="featured" className="bg-pink">
            <div className="mx-auto grid max-w-page grid-cols-12 gap-x-6 gap-y-6 px-6 py-14 md:px-12 md:py-20">
              <h2 id="featured" className="annotation col-span-12 !text-ink md:col-span-3">
                Featured
              </h2>
              <Link href={`/writing/${featured.slug}`} className="group col-span-12 md:col-span-9">
                <p className="text-balance font-grotesk text-[clamp(2rem,5vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.03em] decoration-ink decoration-1 underline-offset-8 group-hover:underline">
                  {featured.title}
                </p>
                <p className="mt-6 max-w-measure text-pretty font-grotesk text-lg leading-relaxed">{featured.excerpt}</p>
                <p className="annotation mt-6 !text-ink">{formatDate(featured.publishedAt)}</p>
              </Link>
            </div>
          </section>
        ) : null}

        <section aria-labelledby="archive" className="mx-auto max-w-page px-6 py-14 md:px-12 md:py-20">
          <h2 id="archive" className="annotation mb-6">
            {featured ? "Archive" : "Essays"}
          </h2>
          {archive.length > 0 ? (
            <ul className="border-t border-ink/15">
              {archive.map((a) => (
                <Row key={a.slug || "placeholder"} article={a} />
              ))}
            </ul>
          ) : (
            <p className="max-w-measure border-t border-ink/15 pt-8 font-grotesk text-xl leading-snug tracking-[-0.01em]">
              {articles.length === 0 ? emptyMessage : "More to come."}
            </p>
          )}
        </section>

        <section aria-labelledby="substack" className="reg-field border-t border-ink/15">
          <div className="mx-auto grid max-w-page grid-cols-12 gap-x-6 gap-y-6 px-6 py-16 md:px-12 md:py-24">
            <h2 id="substack" className="annotation col-span-12 md:col-span-3">
              Also published
            </h2>
            <div className="col-span-12 md:col-span-9">
              <p className="font-grotesk text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.02em]">
                {SUBSTACK_NAME}
              </p>
              <p className="mt-4 max-w-measure font-grotesk text-lg leading-relaxed text-charcoal">
                Essays, letters, and poetry, delivered by email.
              </p>
              <a
                href={SOCIAL.substack.href}
                target="_blank"
                rel="noreferrer"
                className="text-link mt-6 inline-block font-grotesk text-lg decoration-pink-muted"
              >
                Read on Substack
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter folio="p. 03" />
    </>
  );
}
