"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/site";

/**
 * Wordmark left, four text links right. `active` is accepted for older
 * callers but the current route is read from the pathname.
 */
export function SiteHeader(_props: { active?: string } = {}) {
  const pathname = usePathname() ?? "/";

  return (
    <header className="relative z-20 mx-auto flex w-full max-w-page items-baseline justify-between gap-6 px-6 pb-6 pt-7 md:px-12 md:pt-9">
      <Link
        href="/"
        className="font-grotesk text-[17px] font-medium tracking-[-0.01em] text-ink"
        aria-label="Caitlyne Corry, home"
      >
        <span className="whitespace-nowrap">
          caitlyne corry<span className="text-pink-muted">.</span>
        </span>
      </Link>

      <nav aria-label="Primary">
        <ul className="flex items-baseline gap-5 font-grotesk text-[15px] md:gap-9">
          {NAV.map((item) => {
            const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`text-link ${current ? "decoration-ink" : "text-ink"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
