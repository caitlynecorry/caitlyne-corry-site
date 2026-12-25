/**
 * Editable homepage content. The page reads everything from this file.
 */

export const INTRO = {
  greeting: "Hi, I'm Caitlyne.",
  paragraphs: [
    "I'm a writer, speaker, and student at the University of Washington.",
    "My work explores human behavior, the complexities of lived experience, and the power of language to influence how we think.",
    "My professional experience spans SEO and content writing, strategic communication, education, and program development. I work with individuals, brands, and organizations to translate ideas into compelling content and meaningful experiences.",
  ],
  closing: "Perpetually a student.",
};

export type WorkEntry =
  | { id: string; label: string; kind: "link"; href: string; note: string }
  | { id: string; label: string; kind: "expand"; detail: string; subject: string; booking?: boolean };

export const WORK_ENTRIES: WorkEntry[] = [
  {
    id: "writing",
    label: "Writing & Editorial",
    kind: "link",
    href: "https://caitlynecorry.substack.com/",
    note: "Undeniably Mine, on Substack",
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
  "Speaking & Education",
  "Consulting & Program Development",
  "Private Client Work",
  "Other",
] as const;
