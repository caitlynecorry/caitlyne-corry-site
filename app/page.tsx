import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { Photo } from "@/components/photo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { HOME_INDEX, INTRO } from "@/lib/content";
import { PHOTOS } from "@/lib/photos";
import { EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_STATEMENT, SOCIAL, SUBSTACK_NAME, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: `${SITE_NAME} | ${SITE_STATEMENT}`,
  description: SITE_DESCRIPTION,
  path: "/",
});

function Cross({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`absolute font-mono text-[13px] leading-none text-pink-muted ${className}`}>
      +
    </span>
  );
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section aria-labelledby="statement" className="reg-field">
          <div className="mx-auto grid max-w-page grid-cols-12 gap-x-6 px-6 pb-16 pt-10 md:px-12 md:pb-28 md:pt-20">
            <div className="col-span-12 flex flex-col justify-between gap-16 md:col-span-7 md:pb-4">
              <p className="annotation animate-rise">Writer / Speaker / Student</p>
              <h1
                id="statement"
                className="animate-rise text-balance font-grotesk text-[clamp(2.75rem,7.2vw,6.75rem)] font-medium leading-[0.98] tracking-[-0.035em] [animation-delay:120ms]"
              >
                An ongoing examination of the human condition.
              </h1>
            </div>

            <div className="col-span-10 col-start-3 mt-14 md:col-span-5 md:col-start-8 md:mt-0">
              <div className="relative md:-mr-12">
                <Photo asset={PHOTOS.home} className="aspect-[4/5] w-full" sizes="(min-width: 768px) 40vw, 80vw" priority />
                <Cross className="-left-2.5 -top-2.5" />
                <Cross className="-right-2.5 -top-2.5 md:right-[calc(0.75rem*-1+3rem)]" />
                <Cross className="-bottom-2.5 -left-2.5" />
              </div>
              <p className="annotation mt-4 flex justify-between">
                <span>Fig. 1</span>
                <span>Seattle, Washington</span>
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="intro" className="border-t border-ink/15">
          <div className="mx-auto grid max-w-page grid-cols-12 gap-x-6 gap-y-8 px-6 py-16 md:px-12 md:py-28">
            <p className="annotation col-span-12 md:col-span-3">Introduction</p>
            <div className="col-span-12 md:col-span-6 lg:col-span-5">
              <h2 id="intro" className="mb-8 font-grotesk text-3xl font-medium tracking-[-0.02em] md:text-4xl">
                {INTRO.greeting}
              </h2>
              <div className="flex max-w-measure flex-col gap-5 font-grotesk text-[19px] leading-[1.65] text-ink">
                {INTRO.paragraphs.map((p) => (
                  <p key={p} className="text-pretty">
                    {p}
                  </p>
                ))}
              </div>
              <Link href="/about" className="text-link mt-10 inline-block font-grotesk text-[15px] decoration-pink-muted">
                More about Caitlyne
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="selected" className="border-t border-ink/15">
          <div className="mx-auto grid max-w-page grid-cols-12 gap-x-6 gap-y-8 px-6 py-16 md:px-12 md:py-24">
            <h2 id="selected" className="annotation col-span-12 md:col-span-3">
              Selected work &amp; interests
            </h2>
            <ul className="col-span-12 md:col-span-9 lg:col-span-8">
              {HOME_INDEX.map((item, i) => (
                <li key={item.label} className={`border-ink/15 ${i === 0 ? "border-t" : ""} border-b`}>
                  <Link href={item.href} className="group flex items-baseline justify-between gap-6 py-6 md:py-8">
                    <span className="font-grotesk text-[clamp(1.5rem,3.4vw,2.5rem)] font-medium tracking-[-0.02em] transition-colors duration-300 group-hover:text-pink-muted">
                      {item.label}
                    </span>
                    <span className="hidden font-grotesk text-[15px] text-charcoal md:inline">{item.note}</span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-base transition-transform duration-300 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="elsewhere" className="bg-pink">
          <div className="mx-auto grid max-w-page grid-cols-12 gap-x-6 gap-y-8 px-6 py-14 md:px-12 md:py-20">
            <h2 id="elsewhere" className="annotation col-span-12 !text-ink md:col-span-3">
              Elsewhere
            </h2>
            <ul className="col-span-12 flex flex-col gap-4 font-grotesk text-xl md:col-span-9 md:flex-row md:gap-14">
              <li>
                <a href={SOCIAL.linkedin.href} target="_blank" rel="noreferrer" className="text-link decoration-ink">
                  LinkedIn
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={SOCIAL.substack.href} target="_blank" rel="noreferrer" className="text-link decoration-ink">
                  Substack, {SUBSTACK_NAME}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="text-link decoration-ink">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section aria-label="Closing" className="reg-field">
          <div className="mx-auto flex max-w-page flex-col items-start gap-10 px-6 py-24 md:flex-row md:items-end md:justify-between md:px-12 md:py-40">
            <p className="font-grotesk text-[clamp(2rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.03em]">
              {INTRO.closing}
            </p>
            <BrandMark className="h-14 w-14 text-ink md:h-20 md:w-20" title="Caitlyne Corry, profile mark" />
          </div>
        </section>
      </main>
      <SiteFooter folio="p. 01" />
    </>
  );
}
