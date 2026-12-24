import Link from "next/link";
import { Photo } from "@/components/photo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PHOTOS } from "@/lib/photos";
import { BOOKING_URL, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Private Engagements | Caitlyne Corry",
  description:
    "Select private and small-group sessions in nervous system education, experiential practice, and conscious connected breathwork, in Seattle and online.",
  path: "/work/private",
});

const FORMATS = [
  { title: "Private sessions", detail: "One-to-one, online now. In person in Seattle by request." },
  { title: "Couples", detail: "Two people, one session, held in person by request." },
  { title: "Small groups", detail: "Gatherings and workshops for teams, communities, and hosts." },
];

const SEQUENCE = [
  { title: "Awareness", detail: "We slow down and notice: breath, posture, pace, what is loud in your system today." },
  { title: "Breath", detail: "Conscious connected breathing, guided throughout and paced to you." },
  { title: "Release", detail: "Whatever has been held is allowed to move. Nothing has to be forced or explained." },
  { title: "Integration", detail: "We land slowly and name what is worth carrying forward." },
];

export default function PrivatePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="mx-auto grid max-w-page grid-cols-12 gap-x-6 gap-y-12 px-6 pb-16 pt-10 md:px-12 md:pb-24 md:pt-20">
          <div className="col-span-12 flex flex-col gap-10 md:col-span-7">
            <nav aria-label="Breadcrumb" className="annotation">
              <Link href="/work" className="text-link">
                Work
              </Link>
              <span aria-hidden="true"> &nbsp;/&nbsp; </span>
              <span>Private engagements</span>
            </nav>
            <h1 className="font-grotesk text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.03em]">
              Private engagements
            </h1>
            <div className="flex max-w-measure flex-col gap-5 font-grotesk text-[19px] leading-[1.65]">
              <p>
                A small part of my work happens one person at a time: nervous system education, experiential practice,
                and conscious connected breathwork.
              </p>
              <p>
                The premise is simple. We can understand something perfectly well and still find ourselves reacting in
                ways we don&apos;t understand. These sessions approach that gap through the body, with curiosity rather
                than a required outcome.
              </p>
              <p className="text-charcoal">
                This work complements therapy and is not a replacement for it. If you are in active treatment, I am glad
                to work alongside your provider.
              </p>
            </div>
          </div>
          <div className="col-span-8 col-start-5 md:col-span-4 md:col-start-9">
            <Photo asset={PHOTOS.about} className="aspect-[3/4] w-full" sizes="(min-width: 768px) 30vw, 60vw" />
          </div>
        </section>

        <div className="mx-auto max-w-page px-6 md:px-12">
          <DefinitionRows label="Formats" rows={FORMATS} />
          <DefinitionRows label="A session" rows={SEQUENCE} />

          <section aria-labelledby="screening" className="grid grid-cols-12 gap-x-6 gap-y-4 border-t border-ink/15 py-10">
            <h2 id="screening" className="annotation col-span-12 md:col-span-3">
              Before booking
            </h2>
            <p className="col-span-12 max-w-measure font-grotesk text-[17px] leading-relaxed text-charcoal md:col-span-7">
              Screening is required, particularly if you are pregnant or have a history of cardiovascular conditions,
              epilepsy, severe asthma, bipolar disorder, psychosis, recent surgery, or fainting. The precautions mainly
              concern activating techniques like conscious connected breathing; screening helps decide whether a
              modification, medical clearance, or a different practice makes more sense.
            </p>
          </section>
        </div>

        <section className="border-t border-ink/15 bg-pink">
          <div className="mx-auto flex max-w-page flex-col gap-6 px-6 py-16 md:flex-row md:items-baseline md:justify-between md:px-12 md:py-20">
            <p className="font-grotesk text-[clamp(1.5rem,3vw,2.25rem)] font-medium tracking-[-0.02em]">
              Sessions are booked directly.
            </p>
            <div className="flex flex-wrap gap-x-10 gap-y-3 font-grotesk text-lg">
              <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="text-link decoration-ink">
                Book a session<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <Link href="/contact?topic=private" className="text-link decoration-ink">
                Ask a question first
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter folio="p. 04a" />
    </>
  );
}

function DefinitionRows({ label, rows }: { label: string; rows: { title: string; detail: string }[] }) {
  return (
    <section aria-label={label} className="grid grid-cols-12 gap-x-6 gap-y-4 border-t border-ink/15 py-10">
      <h2 className="annotation col-span-12 md:col-span-3">{label}</h2>
      <dl className="col-span-12 flex flex-col gap-6 md:col-span-9">
        {rows.map((row) => (
          <div key={row.title} className="grid gap-1 md:grid-cols-[1fr_1.6fr] md:gap-8">
            <dt className="font-grotesk text-xl font-medium tracking-[-0.01em]">{row.title}</dt>
            <dd className="font-grotesk text-[17px] leading-relaxed text-charcoal">{row.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
