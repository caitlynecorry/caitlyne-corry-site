import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

/** Wordmark left, the single-line face mark right. The site has one page, so there is no navigation. */
export function SiteHeader(_props: { active?: string } = {}) {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-page items-center justify-between gap-6 px-6 pb-4 pt-7 md:px-12 md:pt-9">
      <Link
        href="/"
        className="font-grotesk text-[17px] font-medium tracking-[-0.01em] text-ink"
        aria-label="Caitlyne Corry, home"
      >
        <span className="whitespace-nowrap">
          caitlyne corry<span className="text-pink-muted">.</span>
        </span>
      </Link>
      <BrandMark className="h-10 w-10 text-ink" title="Caitlyne Corry, profile mark" />
    </header>
  );
}
