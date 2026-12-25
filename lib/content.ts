/**
 * Editable homepage content. The page reads everything from this file.
 */

export const INTRO = {
  greeting: "Hi, I'm Caitlyne.",
  paragraphs: [
    "I'm a writer, speaker, and undergraduate student at the University of Washington with an insatiable curiosity about human nature.",
    "My interests lie at the intersection of psychology, literature, philosophy, and human behavior, particularly the ways in which language, experience, and perception shape who we become.",
    "My professional background spans education, program development, strategic communication, and experiential practice.",
    "I'm interested in the power of writing and language to challenge assumptions, influence perspectives, and provoke meaningful thought.",
    "Above all, I'm interested in asking better questions.",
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
