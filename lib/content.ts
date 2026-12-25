/**
 * Editable homepage content. The page reads everything from this file.
 */

export const INTRO = {
  greeting: "Hi, I'm Caitlyne.",
  paragraphs: [
    "I'm a writer, speaker, and student at the University of Washington.",
    "My work draws from psychology, literature, and philosophy, with an emphasis on the power of language to shape how we think and communicate.",
    "I work with individuals, brands, and organizations to articulate ideas, communicate with clarity, and connect with their audiences through SEO and content writing, executive communication, and educational program development.",
  ],
  closing: "Perpetually a student.",
};

export type WorkEntry =
  | { id: string; label: string; kind: "link"; href: string; note: string }
  | {
      id: string;
      label: string;
      kind: "expand";
      detail: string;
      subject: string;
      booking?: boolean;
      /** Longer description shown after `detail`. */
      body?: string;
      /** A short list introduced by a line of text. */
      focus?: { intro: string; items: string[] };
      /** Final line shown above the call to action. */
      closing?: string;
      /** Inquiry topic the form should preselect when opened from this entry. */
      topic?: string;
    };

export const WORK_ENTRIES: WorkEntry[] = [
  {
    id: "writing",
    label: "Writing & Editorial",
    kind: "link",
    href: "https://caitlynecorry.substack.com/",
    note: "Undeniably Mine, on Substack",
  },
  {
    id: "executive",
    label: "Executive Communication",
    kind: "expand",
    detail: "Helping leaders think clearly, speak deliberately, and communicate with conviction.",
    body: "An individualized approach to public speaking, executive presence, and high-stakes communication that integrates language, psychology, and somatic awareness.",
    focus: {
      intro: "Areas of focus include:",
      items: [
        "Public speaking and presentation coaching",
        "Executive presence and leadership communication",
        "Speechwriting and keynote development",
        "Storytelling and persuasive communication",
        "Managing performance anxiety",
        "Vocal delivery, pacing, and nonverbal communication",
      ],
    },
    closing: "Available for individual coaching and organizational engagements.",
    subject: "Executive communication inquiry",
    topic: "Executive Communication",
  },
  {
    id: "speaking",
    label: "Speaking & Education",
    kind: "expand",
    detail: "Public speaking, guest lectures, workshops, educational programming, and facilitated conversations.",
    subject: "Speaking and education inquiry",
  },
  {
    id: "collaborations",
    label: "Consulting & Program Development",
    kind: "expand",
    detail:
      "Editorial and strategic writing, curriculum development, organizational strategy, and human-centered program design.",
    subject: "Professional collaboration inquiry",
  },
  {
    id: "private",
    label: "Private Client Work",
    kind: "expand",
    detail:
      "Select individual and small-group sessions in nervous system education, experiential practice, and breathwork, in Seattle and online. Screening is required. This work complements therapy and does not replace it.",
    subject: "Private engagement inquiry",
    booking: true,
  },
];

export const INQUIRY_TOPICS = [
  "Writing & Editorial",
  "Executive Communication",
  "Speaking & Education",
  "Consulting & Program Development",
  "Private Client Work",
  "Other",
] as const;
