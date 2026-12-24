import { WORK_ENTRIES } from "@/lib/content";
import { BOOKING_URL, EMAIL } from "@/lib/site";

const rowLabel =
  "font-grotesk text-[clamp(1.35rem,1.9vw,1.75rem)] font-medium leading-tight tracking-[-0.02em] transition-colors duration-300";

/**
 * Four plain rows. One leaves for Substack; the others open in place with a
 * native <details>, so the page never grows unless the reader asks.
 */
export function WorkIndex() {
  return (
    <ul className="border-t border-ink/20">
      {WORK_ENTRIES.map((entry) => (
        <li key={entry.id} className="border-b border-ink/20">
          {entry.kind === "link" ? (
            <a
              href={entry.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-baseline justify-between gap-4 py-4"
            >
              <span className={`${rowLabel} group-hover:text-pink-muted`}>
                {entry.label}
                <span className="sr-only">. {entry.note} (opens in a new tab)</span>
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                &#8599;
              </span>
            </a>
          ) : (
            <details className="group">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 py-4 marker:hidden [&::-webkit-details-marker]:hidden">
                <span className={`${rowLabel} group-hover:text-pink-muted`}>{entry.label}</span>
                <span
                  aria-hidden="true"
                  className="font-mono text-base transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="animate-rise flex max-w-measure flex-col gap-4 pb-6 pr-8">
                <p className="text-pretty font-grotesk text-[16px] leading-relaxed text-charcoal">{entry.detail}</p>
                <p className="flex flex-wrap gap-x-6 gap-y-2 font-grotesk text-[15px]">
                  <a
                    href={`mailto:${EMAIL}?subject=${encodeURIComponent(entry.subject)}`}
                    className="text-link decoration-pink-muted"
                  >
                    Inquire
                  </a>
                  {entry.booking ? (
                    <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="text-link decoration-pink-muted">
                      Book a session<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                </p>
              </div>
            </details>
          )}
        </li>
      ))}
    </ul>
  );
}
