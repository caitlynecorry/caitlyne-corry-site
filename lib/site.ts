import type { Metadata } from "next";

export const SITE_URL = "https://www.caitlynecorry.com";
export const SITE_NAME = "Caitlyne Corry";
export const SITE_STATEMENT = "An ongoing examination of the human condition.";
export const SITE_DESCRIPTION =
  "Caitlyne Corry is a writer, speaker, and undergraduate student at the University of Washington, writing about psychology, literature, philosophy, and human behavior.";

export const BOOKING_URL = "https://app.acuityscheduling.com/schedule/bc35c44e";

export const EMAIL = "caitlynecorry@gmail.com";

export const SOCIAL = {
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/caitlynecorry/" },
  substack: { label: "Substack", href: "https://caitlynecorry.substack.com/" },
  instagram: { label: "Instagram", href: "https://www.instagram.com/caitlynecorry/" },
} as const;

export const SUBSTACK_NAME = "Undeniably Mine";

export const NAV = [
  { href: "/about", label: "About" },
  { href: "/writing", label: "Writing" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
] as const;

export type NavHref = (typeof NAV)[number]["href"];

// Vercel sets VERCEL_ENV to "preview" or "development" outside production;
// those deployments must stay out of search indexes.
export const IS_INDEXABLE =
  !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

/** Development placeholders (e.g. sample essay rows) render only outside production. */
export const SHOW_PLACEHOLDERS = process.env.VERCEL_ENV !== "production" && process.env.NODE_ENV !== "production";

export const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/writing",
  "/work",
  "/work/private",
  "/contact",
] as const;

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${SITE_NAME}. ${SITE_STATEMENT}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}
