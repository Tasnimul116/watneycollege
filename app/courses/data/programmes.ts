/**
 * Programmes shown on /courses and /courses/[slug].
 *
 * Static for now. Every field is plain JSON, so when courses come from the
 * API only the `get...` functions at the bottom need to change - the pages read
 * nothing else from this file.
 */

/** Keys of the icon map in `[slug]/components/programme-icon.tsx`. */
export type ProgrammeIconName =
  | "analyse"
  | "communicate"
  | "lead"
  | "research"
  | "finance"
  | "people"
  | "exam"
  | "viva"
  | "practical";

export interface ProgrammeItem {
  title: string;
  icon: ProgrammeIconName;
}

export interface Programme {
  slug: string;
  title: string;
  category: string;
  level: string;
  /** Total credits, e.g. 120. */
  credits: number;
  duration: string;
  image: string;
  imageAlt: string;
  awardingBody: { name: string; logo?: string };
  overview: string[];
  modules: { title: string; description: string }[];
  learningOutcomes: ProgrammeItem[];
  eligibility: string[];
  admission: { intro: string; steps: string[] };
  assessment: {
    intro: string;
    pattern: ProgrammeItem[];
    /** Lowest grade first. */
    grading: string[];
  };
}

const programmes: Programme[] = [
  {
    slug: "diploma-in-business-management",
    title: "Level 3 - Diploma in Business and Management",
    category: "Business",
    level: "Level 3",
    credits: 120,
    duration: "8 Months (1200hrs.)",
    image: "/business-students-lecture.jpg",
    imageAlt: "Students working together around a laptop in a lecture hall",
    awardingBody: { name: "ATHE", logo: "/athe-white.png" },
    overview: [
      "The ATHE Level 3 Diploma in Business Management is designed to provide students with a strong introduction to the world of business and management. The course develops essential knowledge in students through a combination of practical and theoretical learning, giving them the skills and confidence required for further study or entry-level roles across a wide range of business sectors.",
    ],
    modules: [
      {
        title: "Business Environment",
        description:
          "Look at the outside forces that affect a business, including the economy, its industry and the market it competes in.",
      },
      {
        title: "How Business and Organizations Work",
        description:
          "See how organisations are set up and how departments such as operations, finance and management fit together.",
      },
      {
        title: "Business Communication",
        description:
          "Practise the writing, presenting and conversation skills used every day with colleagues and clients.",
      },
      {
        title: "Working in Teams",
        description:
          "Study team roles and group behaviour, and learn how to play a useful part in reaching a shared goal.",
      },
      {
        title: "Market Research",
        description:
          "Find out how to collect information on customers and competitors, and how it supports business decisions.",
      },
      {
        title: "Introduction to Financial Controls in Business",
        description:
          "Cover the basics of budgets, financial records and the routine checks that keep business finances in order.",
      },
      {
        title: "Leading and Managing People",
        description:
          "Get to know the main ideas behind leadership and management, and ways to motivate and support a team.",
      },
      {
        title: "Human Resources",
        description:
          "Follow how organisations recruit, look after and support their staff, and the workplace policies involved.",
      },
      {
        title: "Online Marketing",
        description:
          "Explore how websites, social media and other digital channels are used to reach customers and promote products.",
      },
    ],
    learningOutcomes: [
      { title: "Analyse Business Operations", icon: "analyse" },
      { title: "Communicate Across Business Contexts", icon: "communicate" },
      { title: "Lead Within Teams", icon: "lead" },
      { title: "Apply Market Research", icon: "research" },
      { title: "Interpret Financial Controls", icon: "finance" },
      { title: "Manage People in the Workplace", icon: "people" },
    ],
    eligibility: [
      "Learners who have recently been in education or training are likely to be eligible if they have completed Grade 10 and an AS (Advanced Subsidiary) level of study, or hold an equivalent qualification.",
    ],
    admission: {
      intro:
        "Joining Watney College is straightforward. Our admissions team will support you at each stage, from your application through to enrolment. These are the steps to follow for this programme.",
      steps: [
        "Submit online application",
        "Academic review by admissions team",
        "Interview",
        "Offer letter issued",
        "Enrolment and orientation",
      ],
    },
    assessment: {
      intro:
        "Assessment covers both theory and practice. Students show what they know about business concepts, communication, teamwork, leadership, marketing and finance by applying it to realistic business situations.",
      pattern: [
        { title: "Exams & Assignments", icon: "exam" },
        { title: "Viva Voce & Presentations", icon: "viva" },
        { title: "Practical Demonstrations", icon: "practical" },
      ],
      grading: ["Pass", "Merit", "Distinction"],
    },
  },
];

export const PROGRAMMES_PER_PAGE = 9;

/** What a card on /courses needs - not the full programme. */
export type ProgrammeSummary = Pick<
  Programme,
  "slug" | "title" | "category" | "credits" | "image" | "imageAlt"
> & { summary: string };

export interface ProgrammeQuery {
  search?: string;
  category?: string;
  page?: number;
}

export interface ProgrammePage {
  items: ProgrammeSummary[];
  total: number;
  page: number;
  totalPages: number;
}

/** One page of programmes, filtered the way an API query would be. */
export async function getProgrammes({
  search = "",
  category = "",
  page = 1,
}: ProgrammeQuery = {}): Promise<ProgrammePage> {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = programmes.filter((programme) => {
    if (category && programme.category !== category) return false;
    const text =
      `${programme.title} ${programme.awardingBody.name} ${programme.overview.join(" ")}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  const totalPages = Math.max(1, Math.ceil(matches.length / PROGRAMMES_PER_PAGE));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * PROGRAMMES_PER_PAGE;

  return {
    items: matches
      .slice(start, start + PROGRAMMES_PER_PAGE)
      .map(({ slug, title, category, credits, image, imageAlt, overview }) => ({
        slug,
        title,
        category,
        credits,
        image,
        imageAlt,
        summary: overview[0] ?? "",
      })),
    total: matches.length,
    page: current,
    totalPages,
  };
}

export async function getProgrammeCategories(): Promise<string[]> {
  return Array.from(new Set(programmes.map((programme) => programme.category))).sort();
}

export async function getProgrammeBySlug(
  slug: string
): Promise<Programme | undefined> {
  return programmes.find((programme) => programme.slug === slug);
}
