import { Photo } from "@/components/photo";
import { SiteHeader } from "@/components/site-header";
import { WorkIndex } from "@/components/work-index";
import { INTRO } from "@/lib/content";
import { PHOTOS } from "@/lib/photos";
import { EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_STATEMENT, SOCIAL, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: `${SITE_NAME} | ${SITE_STATEMENT}`,
  description: SITE_DESCRIPTION,
  path: "/",
});

const GREETING_SPLIT = INTRO.greeting.indexOf("I'm");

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
      <main id="main" className="relative overflow-x-clip">
        {/* Geometric detail: one hairline circle that passes behind the headline and the photograph */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="pointer-events-none absolute left-[46%] top-24 hidden h-[46rem] w-[46rem] md:block"
        >
          <circle cx="50" cy="50" r="49.6" fill="none" stroke="#C07F84" strokeOpacity="0.55" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="relative mx-auto grid max-w-page grid-cols-12 gap-x-6 gap-y-14 px-6 pb-20 pt-8 md:grid-rows-[auto_auto_1fr] md:gap-y-12 md:px-12 md:pb-24 md:pt-12">
          <div className="col-span-12 md:col-span-8 md:row-start-1">
            <h1 className="animate-rise text-balance font-grotesk text-[clamp(2.6rem,6.2vw,5.75rem)] font-medium leading-[0.98] tracking-[-0.035em] [animation-delay:120ms]">
              <span className="sr-only">Caitlyne Corry. </span>
              An ongoing examination of the human condition.
            </h1>
          </div>

          <div className="animate-rise col-span-10 col-start-3 md:col-span-4 md:col-start-9 md:row-span-2 md:row-start-1 md:-mr-12 md:self-start [animation-delay:240ms]">
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute inset-0 -left-5 top-5 hidden border border-pink-muted/70 md:block"
              />
              <Photo
                asset={PHOTOS.home}
                className="aspect-[3/4] w-full"
                sizes="(min-width: 768px) 32vw, 80vw"
                priority
              />
              <Cross className="-right-2.5 -top-2.5 hidden md:block" />
            </div>
            <p className="annotation mt-4">Seattle, Washington</p>
          </div>

          <section
            aria-labelledby="intro"
            className="animate-rise col-span-12 md:col-span-7 md:col-start-2 md:row-start-2 [animation-delay:180ms]"
          >
            <h2 id="intro" className="mb-6 font-grotesk text-[26px] font-medium tracking-[-0.02em]">
              {INTRO.greeting.slice(0, GREETING_SPLIT)}
              <span className="text-pink-muted">{INTRO.greeting.slice(GREETING_SPLIT)}</span>
            </h2>
            <div className="flex flex-col gap-4 font-grotesk text-[17px] leading-[1.65] md:block md:columns-2 md:gap-10 md:[&>p]:mb-4 md:[&>p]:break-inside-avoid">
              {INTRO.paragraphs.map((p) => (
                <p key={p} className="text-pretty">
                  {p}
                </p>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="work"
            className="col-span-12 flex flex-col gap-8 md:col-span-4 md:col-start-9 md:row-start-3"
          >
            <div className="flex flex-col gap-4">
              <h2 id="work" className="annotation">
                Explore my work
              </h2>
              <WorkIndex />
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="annotation">Elsewhere</h2>
              <ul className="flex flex-wrap items-baseline gap-x-3 font-grotesk text-[17px]">
                <li>
                  <a href={SOCIAL.linkedin.href} target="_blank" rel="noreferrer" className="text-link decoration-pink-muted">
                    LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
                <li aria-hidden="true" className="text-pink-muted">&middot;</li>
                <li>
                  <a href={SOCIAL.substack.href} target="_blank" rel="noreferrer" className="text-link decoration-pink-muted">
                    Substack<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
                <li aria-hidden="true" className="text-pink-muted">&middot;</li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="text-link decoration-pink-muted">
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </section>

          <p className="col-span-12 self-end font-grotesk text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium italic leading-none tracking-[-0.03em] md:col-span-7 md:col-start-2 md:row-start-3">
            {INTRO.closing}
          </p>
        </div>
      </main>
    </>
  );
}
