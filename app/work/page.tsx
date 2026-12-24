import Link from "next/link";
import { Photo } from "@/components/photo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WORK_AREAS } from "@/lib/content";
import { PHOTOS } from "@/lib/photos";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Work | Caitlyne Corry",
  description:
    "Writing and strategic communication, speaking and education, program development and consulting, and select private engagements with Caitlyne Corry.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="mx-auto grid max-w-page grid-cols-12 gap-x-6 gap-y-12 px-6 pb-16 pt-10 md:px-12 md:pb-24 md:pt-20">
          <div className="col-span-12 flex flex-col gap-10 md:col-span-7">
            <p className="annotation">Work</p>
            <h1 className="text-balance font-grotesk text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.18] tracking-[-0.02em]">
              Most of my work comes down to the same question asked in different rooms: how do people come to think,
              feel, and act the way they do, and what helps them see it differently?
            </h1>
            <p className="max-w-measure font-grotesk text-[19px] leading-[1.65] text-charcoal">
              I work with individuals and organizations in four ways. If what you have in mind doesn&apos;t fit neatly
              into any of them, write anyway.
            </p>
          </div>
          <div className="col-span-8 col-start-5 md:col-span-3 md:col-start-10">
            <Photo asset={PHOTOS.work} surface="paper" className="aspect-[3/4] w-full" sizes="(min-width: 768px) 22vw, 60vw" />
          </div>
        </section>

        <ol className="mx-auto max-w-page px-6 md:px-12">
          {WORK_AREAS.map((area, i) => (
            <li
              key={area.id}
              id={area.id}
              className="grid scroll-mt-10 grid-cols-12 gap-x-6 gap-y-4 border-t border-ink/15 py-10 md:py-14"
            >
              <span className="annotation col-span-12 md:col-span-1 md:pt-3">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="col-span-12 font-grotesk text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-tight tracking-[-0.02em] md:col-span-5">
                {area.title}
              </h2>
              <div className="col-span-12 flex flex-col gap-5 md:col-span-5 md:col-start-8 md:pt-2">
                <p className="font-grotesk text-[18px] leading-relaxed text-ink">{area.body}</p>
                <div className="flex flex-wrap gap-x-8 gap-y-2 font-grotesk text-[15px]">
                  {area.href ? (
                    <Link href={area.href} className="text-link decoration-pink-muted">
                      Details and booking
                    </Link>
                  ) : null}
                  <Link href={`/contact?topic=${area.topic}`} className="text-link decoration-pink-muted">
                    Inquire
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <section className="reg-field mt-8 border-t border-ink/15">
          <div className="mx-auto max-w-page px-6 py-20 md:px-12 md:py-28">
            <p className="max-w-[28ch] font-grotesk text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.02em]">
              New work tends to start as a conversation.{" "}
              <Link href="/contact" className="text-link text-pink-muted decoration-pink-muted">
                Begin one.
              </Link>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter folio="p. 04" />
    </>
  );
}
