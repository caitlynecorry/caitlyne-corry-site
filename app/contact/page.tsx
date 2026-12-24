import { ContactForm } from "@/components/contact-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { INQUIRY_TOPICS } from "@/lib/content";
import { EMAIL, SOCIAL, SUBSTACK_NAME } from "@/lib/site";

type Props = { searchParams?: { topic?: string } };

export default function ContactPage({ searchParams }: Props) {
  const requested = searchParams?.topic;
  const defaultTopic = INQUIRY_TOPICS.find((t) => t.value === requested)?.value ?? "general";

  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="mx-auto grid max-w-page grid-cols-12 gap-x-6 gap-y-14 px-6 pb-24 pt-10 md:px-12 md:pb-32 md:pt-20">
          <div className="col-span-12 flex flex-col gap-12 md:col-span-5">
            <p className="annotation">Contact</p>
            <h1 className="text-balance font-grotesk text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.18] tracking-[-0.02em]">
              I&apos;m interested in thoughtful conversations, meaningful collaborations, and work that invites us to
              think differently.
            </h1>

            <dl className="flex flex-col gap-6 border-t border-ink/15 pt-8 font-grotesk text-[17px]">
              <div className="flex flex-col gap-2">
                <dt className="annotation">Email</dt>
                <dd>
                  <a href={`mailto:${EMAIL}`} className="text-link decoration-pink-muted">
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-2">
                <dt className="annotation">Elsewhere</dt>
                <dd className="flex flex-wrap gap-x-8 gap-y-2">
                  <a href={SOCIAL.linkedin.href} target="_blank" rel="noreferrer" className="text-link">
                    LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a href={SOCIAL.substack.href} target="_blank" rel="noreferrer" className="text-link">
                    Substack, {SUBSTACK_NAME}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a href={SOCIAL.instagram.href} target="_blank" rel="noreferrer" className="text-link">
                    Instagram<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <ContactForm defaultTopic={defaultTopic} />
          </div>
        </section>
      </main>
      <SiteFooter folio="p. 05" />
    </>
  );
}
