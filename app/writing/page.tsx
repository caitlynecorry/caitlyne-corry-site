import type { Metadata } from "next";
import { JournalListing } from "@/components/journal/journal-listing";
import { JsonLd } from "@/components/journal/json-ld";
import { getPublishedArticles, safeRead } from "@/lib/journal";
import { JOURNAL_AUTHOR } from "@/lib/journal-shared";
import { SITE_NAME, SITE_URL, pageMetadata } from "@/lib/site";

export const revalidate = 60;

const TITLE = "Writing | Caitlyne Corry";
const DESCRIPTION =
  "Essays, long-form articles, and observations by Caitlyne Corry on psychology, literature, philosophy, language, and human behavior.";

export const metadata: Metadata = {
  ...pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/writing" }),
  alternates: {
    canonical: "/writing",
    types: { "application/rss+xml": `${SITE_URL}/writing/rss.xml` },
  },
};

export default async function WritingPage() {
  const articles = await safeRead(getPublishedArticles, []);

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE_NAME} Writing`,
    description: DESCRIPTION,
    url: `${SITE_URL}/writing`,
    author: { "@type": "Person", name: JOURNAL_AUTHOR, url: `${SITE_URL}/about` },
    blogPost: articles.slice(0, 20).map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      url: `${SITE_URL}/writing/${a.slug}`,
      datePublished: a.publishedAt,
      dateModified: a.updatedAt,
    })),
  };

  return (
    <>
      <JsonLd data={blogJsonLd} />
      <JournalListing
        title="Writing"
        intro="Essays, long-form pieces, and observations on how people think, speak, and change their minds. An archive that grows as the work does."
        articles={articles}
        emptyMessage="The first essays are being written. In the meantime, the Substack, Undeniably Mine, has more."
      />
    </>
  );
}
