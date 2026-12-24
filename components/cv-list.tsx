import Link from "next/link";
import type { CvEntry } from "@/lib/content";

type Entry = CvEntry & { href?: string; external?: boolean };

/** A résumé-style ruled list: label on the left, detail on the right. */
export function CvSection({ label, entries }: { label: string; entries: Entry[] }) {
  return (
    <section aria-label={label} className="grid grid-cols-12 gap-x-6 gap-y-4 border-t border-ink/15 py-8 md:py-10">
      <h2 className="annotation col-span-12 md:col-span-3">{label}</h2>
      <ul className="col-span-12 flex flex-col gap-7 md:col-span-9">
        {entries.map((e) => (
          <li key={e.title} className="grid gap-1 md:grid-cols-[1fr_1.2fr] md:gap-8">
            <p className="font-grotesk text-xl font-medium tracking-[-0.01em]">
              {e.href ? (
                e.external ? (
                  <a href={e.href} target="_blank" rel="noreferrer" className="text-link decoration-pink-muted">
                    {e.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link href={e.href} className="text-link decoration-pink-muted">
                    {e.title}
                  </Link>
                )
              ) : (
                e.title
              )}
            </p>
            <p className="font-grotesk text-[17px] leading-relaxed text-charcoal">{e.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PlainList({ label, items }: { label: string; items: string[] }) {
  return (
    <section aria-label={label} className="grid grid-cols-12 gap-x-6 gap-y-4 border-t border-ink/15 py-8 md:py-10">
      <h2 className="annotation col-span-12 md:col-span-3">{label}</h2>
      <ul className="col-span-12 md:col-span-9">
        {items.map((item) => (
          <li key={item} className="py-1 font-grotesk text-xl leading-snug tracking-[-0.01em] md:text-2xl">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
