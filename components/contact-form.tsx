"use client";

import { useFormState, useFormStatus } from "react-dom";
import { submitInquiry, type InquiryState } from "@/app/contact/actions";
import { INQUIRY_TOPICS } from "@/lib/content";

const initial: InquiryState = { status: "idle" };

const field =
  "w-full border-0 border-b border-ink bg-transparent px-0 py-3 font-grotesk text-lg text-ink placeholder:text-charcoal/60 focus:border-pink-muted focus:outline-none focus:ring-0 focus-visible:shadow-[0_1px_0_0_#C07F84]";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="text-link w-fit font-grotesk text-lg decoration-pink-muted disabled:opacity-50"
    >
      {pending ? "Sending" : "Send message"}
    </button>
  );
}

export function ContactForm({ defaultTopic = "general" }: { defaultTopic?: string }) {
  const [state, action] = useFormState(submitInquiry, initial);

  if (state.status === "sent") {
    return (
      <div role="status" className="border-t border-ink pt-8">
        <p className="font-grotesk text-3xl font-medium tracking-[-0.02em]">Thank you.</p>
        <p className="mt-4 max-w-measure font-grotesk text-lg leading-relaxed text-charcoal">
          Your note has arrived. I read everything and will reply as soon as I can.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-8" noValidate={false}>
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="annotation">
          Name
        </label>
        <input id="name" name="name" type="text" autoComplete="name" required maxLength={120} className={field} />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="annotation">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className={field} />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="topic" className="annotation">
          Regarding
        </label>
        <select id="topic" name="topic" defaultValue={defaultTopic} className={`${field} rounded-none`}>
          {INQUIRY_TOPICS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="message" className="annotation">
          Message
        </label>
        <textarea id="message" name="message" rows={6} required minLength={5} maxLength={5000} className={`${field} resize-y`} />
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {state.status === "error" ? (
        <p role="alert" className="font-grotesk text-base text-destructive">
          {state.message}
        </p>
      ) : null}
      <Submit />
    </form>
  );
}
