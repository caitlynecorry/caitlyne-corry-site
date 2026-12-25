import Link from "next/link";

/** Masthead wordmark. The site has one page, so there is no navigation. */
export function SiteHeader(_props: { active?: string } = {}) {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-page items-center justify-between gap-6 px-6 pb-2 pt-5 md:px-12 md:pt-6">
      <Link
        href="/"
        className="block whitespace-nowrap font-[family-name:var(--font-garamond)] text-[28px] font-medium normal-case not-italic leading-[1.1] tracking-[-0.02em] text-ink md:text-[36px]"
        aria-label="Caitlyne Corry, home"
      >
        Caitlyne Corry<span className="text-pink-muted">.</span>
      </Link>
    </header>
  );
}
