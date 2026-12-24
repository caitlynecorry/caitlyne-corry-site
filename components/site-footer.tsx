import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { EMAIL, SOCIAL } from "@/lib/site";

export function SiteFooter({ folio }: { folio?: string }) {
  return (
    <footer className="mx-auto w-full max-w-page px-6 pb-10 md:px-12">
      <div className="flex flex-col gap-8 border-t border-ink/15 pt-8 md:flex-row md:items-end md:justify-between">
        <div className="flex items-end gap-4">
          <BrandMark className="h-9 w-9 text-ink" />
          <p className="font-grotesk text-[15px] leading-snug text-charcoal">
            Caitlyne Corry
            <br />
            Seattle, Washington
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-grotesk text-[15px]">
          <li>
            <a href={`mailto:${EMAIL}`} className="text-link">
              Email
            </a>
          </li>
          {Object.values(SOCIAL).map((s) => (
            <li key={s.href}>
              <a href={s.href} className="text-link" target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-6">
          {folio ? <span className="annotation">{folio}</span> : null}
          <span className="annotation">&copy; {new Date().getFullYear()}</span>
          <Link href="/admin" className="sr-only focus:not-sr-only focus:annotation">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

/** Older routes still import these names. */
export const SiteFooterFull = SiteFooter;
export const SiteFooterCompact = SiteFooter;
