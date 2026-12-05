export type Feature = { t: string; desc: string };

export type Project = {
  n: string;
  /** Only projects with a slug have their own page. */
  slug?: string;
  title: string;
  year: string;
  role: string;
  discipline: string;
  client: string;
  text: string;
  features: Feature[];
  /** Detail-page fields. */
  live?: string;
  context?: string;
  stack?: string;
  outcome?: string;
  rest?: number;
};

const PLACEHOLDER: Omit<Project, "n"> = {
  title: "[ Project name ]",
  year: "[Year]",
  role: "[Role]",
  discipline: "[Discipline]",
  client: "[Client]",
  text: "[ Two or three sentences about the project. ]",
  features: [],
};

export const PROJECTS: Project[] = [
  {
    n: "01",
    slug: "furniture-banks",
    title: "Furniture Banks",
    year: "[Year]",
    role: "Full-stack",
    discipline: "Platform",
    client: "[Client]",
    text: "A full-stack platform for managing furniture donation banks — from incoming donations to what’s on the shelf.",
    features: [
      { t: "Authentication", desc: "[ One line on how sign-in and roles work. ]" },
      { t: "Inventory tracking", desc: "[ One line on how donations move from intake to shelf. ]" },
      { t: "Admin dashboard", desc: "[ One line on what admins can see and do. ]" },
    ],
    live: "#",
    context: "[ Who it was for, the problem they had before, and what you were brought in to do. ]",
    stack: "[ The stack you used on this project ]",
    outcome: "[ What changed for the client — numbers if you have them. ]",
    rest: 4,
  },
  { n: "02", ...PLACEHOLDER },
  { n: "03", ...PLACEHOLDER },
  { n: "04", ...PLACEHOLDER },
];

export const FREELANCE_TOOLKIT = [
  "React",
  "Next.js",
  "Remix",
  "TypeScript",
  "MongoDB",
  "JavaScript",
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
