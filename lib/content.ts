/**
 * Editable site content. Update the biography, interests, work areas, and
 * inquiry topics here; the pages read from this file.
 */

export const INTRO = {
  greeting: "Hi, I'm Caitlyne.",
  paragraphs: [
    "I'm a writer, speaker, and undergraduate student at the University of Washington with an insatiable curiosity about human nature.",
    "My interests lie at the intersection of psychology, literature, philosophy, and human behavior, particularly the ways in which language, experience, and perception shape who we become.",
    "My professional background spans education, program development, strategic communication, and experiential practice.",
    "I am particularly interested in the power of writing and language to challenge assumptions, influence perspectives, and provoke meaningful thought.",
    "Above all, I'm interested in asking better questions.",
  ],
  closing: "Perpetually a student.",
};

export const HOME_INDEX = [
  { label: "Writing & Essays", href: "/writing", note: "Essays and long-form reading" },
  { label: "Speaking & Education", href: "/work#speaking", note: "Talks, lectures, and workshops" },
  { label: "Professional Collaborations", href: "/work", note: "Consulting and program design" },
] as const;

export const BIO = [
  "Caitlyne Corry is a writer, public speaker, interdisciplinary professional, and undergraduate student at the University of Washington. Her work explores the complexities of human behavior, the influence of language, and the relationship between lived experience and intellectual inquiry.",
  "Her professional background encompasses program development, organizational operations, education, nervous system education, and trauma-informed practice.",
  "As a writer and speaker, she is particularly interested in the power of storytelling and communication to challenge assumptions, influence perspectives, and deepen our understanding of ourselves and others.",
  "Her approach combines analytical thinking, creative expression, intellectual curiosity, and relational intelligence.",
];

export type CvEntry = { title: string; detail: string; note?: string };

export const EDUCATION: CvEntry[] = [
  {
    title: "University of Washington",
    detail: "Undergraduate student, Seattle, Washington",
  },
];

/**
 * Areas of professional experience, drawn from the previous version of this
 * site. Add roles, organizations, and dates here as they are confirmed.
 */
export const EXPERIENCE: CvEntry[] = [
  {
    title: "Program development and organizational operations",
    detail: "Designing and running programs, and the operations that keep them going.",
  },
  {
    title: "Education and nervous system education",
    detail: "Workshops and educational programming on stress, regulation, and the body.",
  },
  {
    title: "Experiential practice and breathwork facilitation",
    detail: "Private and group sessions, offered under Form Follows Silence.",
    note: "See Private Engagements",
  },
];

export const INTERESTS = [
  "Psychology and human behavior",
  "Literature and philosophy",
  "Language, persuasion, and influential communication",
  "Writing and storytelling",
  "Education and intellectual inquiry",
  "Nervous system education and experiential practice",
];

export const PROJECTS: (CvEntry & { href?: string; external?: boolean })[] = [
  {
    title: "Undeniably Mine",
    detail: "A Substack publication of essays, letters, and poetry.",
    href: "https://caitlynecorry.substack.com/",
    external: true,
  },
  {
    title: "Form Follows Silence",
    detail: "Guided somatic meditation and breathwork, offered privately and in groups.",
    href: "/work/private",
  },
];

export const INQUIRY_TOPICS = [
  { value: "writing", label: "Writing and editorial collaborations" },
  { value: "speaking", label: "Speaking engagements" },
  { value: "consulting", label: "Professional consulting" },
  { value: "education", label: "Educational opportunities" },
  { value: "private", label: "Private engagements" },
  { value: "general", label: "General correspondence" },
] as const;

export type InquiryTopic = (typeof INQUIRY_TOPICS)[number]["value"];

export const WORK_AREAS: {
  id: string;
  title: string;
  body: string;
  topic: InquiryTopic;
  href?: string;
}[] = [
  {
    id: "writing",
    title: "Writing & Strategic Communication",
    body: "Editorial writing, storytelling, content development, persuasive communication, and professional writing collaborations.",
    topic: "writing",
  },
  {
    id: "speaking",
    title: "Speaking & Education",
    body: "Public speaking, guest lectures, workshops, educational programming, and facilitated conversations.",
    topic: "speaking",
  },
  {
    id: "programs",
    title: "Program Development & Consulting",
    body: "Curriculum development, organizational strategy, community engagement, and human-centered program design.",
    topic: "consulting",
  },
  {
    id: "private",
    title: "Private Engagements",
    body: "Select individual engagements involving nervous system education, experiential practice, breathwork, and personal development.",
    topic: "private",
    href: "/work/private",
  },
];
