import Link from "next/link";
import { CvSection, PlainList } from "@/components/cv-list";
import { Photo } from "@/components/photo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BIO, EDUCATION, EXPERIENCE, INTERESTS, PROJECTS } from "@/lib/content";
import { PHOTOS } from "@/lib/photos";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About | Caitlyne Corry",
  description:
    "Caitlyne Corry is a writer, public speaker, interdisciplinary professional, and undergraduate student at the University of Washington.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="mx-auto grid max-w-page grid-cols-12 gap-x-6 gap-y-12 px-6 pb-20 pt-10 md:px-12 md:pb-28 md:pt-20">
          <div className="col-span-12 md:col-span-7">
            <p className="annotation mb-10 md:mb-16">About</p>
            <h1 className="sr-only">About Caitlyne Corry</h1>
            <div className="flex flex-col gap-6 font-grotesk">
              <p className="text-balance text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.02em]">
                {BIO[0]}
              </p>
              <div className="mt-6 flex max-w-measure flex-col gap-5 text-[19px] leading-[1.65]">
                {BIO.slice(1).map((p) => (
                  <p key={p} className="text-pretty">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <aside className="col-span-10 col-start-3 md:col-span-4 md:col-start-9">
            <div className="md:sticky md:top-10">
              <Photo asset={PHOTOS.bench} className="aspect-[3/4] w-full" sizes="(min-width: 768px) 30vw, 80vw" priority />
              <p className="annotation mt-4 flex justify-between">
                <span>Fig. 2</span>
                <span>Seattle</span>
              </p>
            </div>
          </aside>
        </section>

        <div className="mx-auto max-w-page px-6 pb-8 md:px-12">
          <CvSection label="Education" entries={EDUCATION} />
          <CvSection label="Professional experience" entries={EXPERIENCE} />
          <PlainList label="Current intellectual interests" items={INTERESTS} />
          <CvSection label="Selected projects & collaborations" entries={PROJECTS} />
        </div>

        <section className="reg-field border-t border-ink/15">
          <div className="mx-auto flex max-w-page flex-col gap-4 px-6 py-20 md:flex-row md:items-baseline md:justify-between md:px-12 md:py-28">
            <p className="font-grotesk text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-tight tracking-[-0.025em]">
              Above all, asking better questions.
            </p>
            <Link href="/contact" className="text-link font-grotesk text-lg decoration-pink-muted">
              Begin a conversation
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter folio="p. 02" />
    </>
  );
}
