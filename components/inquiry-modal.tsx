"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { submitInquiry, type InquiryState } from "@/app/actions/inquiry";
import { INQUIRY_TOPICS } from "@/lib/content";

const InquiryContext = createContext<{ open: (topic?: string) => void } | null>(null);

const labelClass = "annotation";
const fieldClass =
  "w-full rounded-none border border-ink/30 bg-transparent px-3 py-3 font-grotesk text-[17px] leading-snug text-ink transition-colors placeholder:text-charcoal/60 hover:border-ink/60 focus:border-ink focus:outline-none focus-visible:ring-1 focus-visible:ring-pink-muted";

/** One dialog for the whole page; every "Work With Me" trigger opens this same form. */
export function InquiryProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const sentRef = useRef(false);
  const [formKey, setFormKey] = useState(0);

  const open = useCallback((topic?: string) => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.showModal();
    if (topic) {
      const select = dialog.querySelector<HTMLSelectElement>("select[name=topic]");
      if (select) select.value = topic;
    }
    document.documentElement.style.overflow = "hidden";
    dialog.querySelector<HTMLElement>("input[name=name]")?.focus();
  }, []);

  const handleClose = () => {
    document.documentElement.style.overflow = "";
    triggerRef.current?.focus();
    if (sentRef.current) {
      sentRef.current = false;
      setFormKey((key) => key + 1);
    }
  };

  return (
    <InquiryContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="inquiry-title"
        onClose={handleClose}
        onClick={(event) => {
          // Keyboard-triggered clicks on inner buttons report 0,0 coordinates; only the backdrop itself should dismiss.
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;
          if (outside) event.currentTarget.close();
        }}
        className="fixed inset-0 m-auto h-fit max-h-[92dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-none border border-ink/30 bg-paper p-6 text-ink backdrop:bg-ink/40 md:p-10"
      >
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-pink-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-pink-muted"
        >
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
            <path d="M4 4l12 12M16 4L4 16" />
          </svg>
        </button>

        <h2 id="inquiry-title" className="pr-10 font-grotesk text-[clamp(2rem,5vw,2.75rem)] font-medium leading-none tracking-[-0.03em]">
          Work with <span className="text-pink-muted">me.</span>
        </h2>

        <InquiryForm
          key={formKey}
          onSent={() => {
            sentRef.current = true;
          }}
          onDismiss={() => dialogRef.current?.close()}
        />
      </dialog>
    </InquiryContext.Provider>
  );
}

function InquiryForm({ onSent, onDismiss }: { onSent: () => void; onDismiss: () => void }) {
  const [state, formAction] = useFormState<InquiryState, FormData>(submitInquiry, { status: "idle" });

  if (state.status === "sent") {
    onSent();
    return (
      <div role="status" className="mt-8 flex flex-col items-start gap-8">
        <p className="font-grotesk text-[19px] leading-relaxed text-ink">
          Thank you for reaching out. I look forward to connecting.
        </p>
        <button type="button" onClick={onDismiss} className="text-link font-grotesk text-[16px] decoration-ink">
          Close
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="mt-6 flex max-w-prose flex-col gap-3 font-grotesk text-[17px] leading-relaxed text-charcoal">
        <p>
          I&apos;m available for select professional collaborations, writing commissions, speaking engagements,
          educational programming, and private client work.
        </p>
        <p>Tell me what you have in mind.</p>
      </div>

      <form action={formAction} className="mt-8 flex flex-col gap-5">
        <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-name" className={labelClass}>
            Name
          </label>
          <input id="inquiry-name" name="name" type="text" required maxLength={120} autoComplete="name" className={fieldClass} />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-email" className={labelClass}>
            Email address
          </label>
          <input id="inquiry-email" name="email" type="email" required maxLength={200} autoComplete="email" className={fieldClass} />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-organization" className={labelClass}>
            Organization (optional)
          </label>
          <input
            id="inquiry-organization"
            name="organization"
            type="text"
            maxLength={200}
            autoComplete="organization"
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-topic" className={labelClass}>
            Nature of inquiry
          </label>
          <div className="relative">
            <select
              id="inquiry-topic"
              name="topic"
              required
              defaultValue=""
              className={`${fieldClass} appearance-none pr-10 invalid:text-charcoal/60`}
            >
              <option value="" disabled>
                Select one
              </option>
              {INQUIRY_TOPICS.map((topic) => (
                <option key={topic} value={topic} className="text-ink">
                  {topic}
                </option>
              ))}
            </select>
            <svg
              viewBox="0 0 20 20"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink"
            >
              <path d="M4 7.5l6 6 6-6" />
            </svg>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-message" className={labelClass}>
            Tell me what you have in mind.
          </label>
          <textarea
            id="inquiry-message"
            name="message"
            required
            minLength={5}
            maxLength={5000}
            rows={5}
            className={`${fieldClass} resize-y`}
          />
        </div>

        {state.status === "error" && state.message ? (
          <p role="alert" className="border border-pink-muted px-3 py-3 font-grotesk text-[16px] leading-snug text-ink">
            {state.message}
          </p>
        ) : null}

        <SubmitButton />
      </form>
    </>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="mt-2 w-full rounded-none border border-pink-muted bg-pink-muted px-8 py-3.5 font-grotesk text-[17px] font-medium text-ink transition-colors hover:border-pink hover:bg-pink focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-wait disabled:opacity-70 md:w-auto md:self-start"
    >
      {pending ? "Sending…" : "Submit Inquiry"}
    </button>
  );
}

export function WorkWithMeButton({
  className = "group/arrow inline-flex h-9 w-9 items-center justify-start text-ink transition-colors hover:text-pink-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-pink-muted",
  topic,
}: {
  className?: string;
  topic?: string;
}) {
  const context = useContext(InquiryContext);
  return (
    <button type="button" onClick={() => context?.open(topic)} aria-haspopup="dialog" className={className}>
      <span className="sr-only">Work With Me</span>
      <svg
        viewBox="0 0 24 12"
        width="24"
        height="12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover/arrow:translate-x-1"
      >
        <path d="M0 6h22M17 1l5 5-5 5" />
      </svg>
    </button>
  );
}
