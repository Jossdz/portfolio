export type Role = {
  title: string;
  years: string;
  time: string;
  /** Lead-in shown above the title, e.g. "Promoted"; " · Role i of n" is appended. */
  lead: string;
  summary: string;
  bullets: string[];
  tools?: string;
};

export type Highlight = { title: string; year: string; href?: string };

export type Job = {
  slug: string;
  n: string;
  co: string;
  /** One line about the company, shown in the orbit panel. */
  about: string;
  /** Short range for the orbit ("2021–2026") and long range for the job page ("2021 → 2026"). */
  yr: string;
  range: string;
  /** Orbit arc, in fractional years. */
  from: number;
  to: number;
  where: string;
  desc: string;
  roles: Role[];
  achievements: string[];
  highlights: Highlight[];
  stack: string[];
  /** Index of the letter the headline wave rests on. */
  rest: number;
};

const ROLE_PLACEHOLDER = "[ One or two sentences on what this role involved. ]";
const TOOLS_PLACEHOLDER = "[ Tools you used in this role ]";

/** In job-page order (01 → 05); the pager cycles through this list. */
export const JOBS: Job[] = [
  {
    slug: "team-liquid",
    n: "01",
    co: "Team Liquid",
    about:
      "A global esports organisation with teams across the biggest competitive titles and a fan base in the millions.",
    yr: "2021–2026",
    range: "2021 → 2026",
    from: 2021,
    to: 2026.6,
    where: "Remote · Full-time",
    desc: "Grew from Frontend Developer to Frontend Engineer, helping build and scale fan-facing digital experiences used by millions globally.",
    roles: [
      {
        title: "Frontend Engineer",
        years: "2023 – 2026",
        time: "3 yrs",
        lead: "Promoted",
        summary: ROLE_PLACEHOLDER,
        bullets: [
          "Managed stakeholders for Webflow projects and led business-critical pages from request to launch.",
        ],
        tools: TOOLS_PLACEHOLDER,
      },
      {
        title: "Frontend Developer",
        years: "2021 – 2023",
        time: "2 yrs",
        lead: "Joined Team Liquid",
        summary: ROLE_PLACEHOLDER,
        bullets: ["[ Key contribution ]"],
        tools: TOOLS_PLACEHOLDER,
      },
    ],
    achievements: [
      "Pixel-perfect implementation, React and TypeScript modernization, component standardization and developer-experience improvements.",
      "Shipped high-visibility projects including Liquid Vault and WoW Race to World First.",
      "Collaborated with Design, Fan Support, Translations, backend, mobile and frontend teams.",
      "Managed stakeholders for Webflow projects and led business-critical pages from request to launch.",
    ],
    highlights: [
      { title: "Liquid Vault", year: "[Year]" },
      { title: "WoW Race to World First", year: "[Year]" },
    ],
    stack: [
      "React",
      "React Native",
      "TypeScript",
      "React Router 7",
      "i18n",
      "Storybook",
      "Webflow",
      "Figma",
      "Redux",
      "TanStack Query",
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "Vite",
      "Webpack",
      "Playwright",
      "Docker",
      "Cloudflare",
      "GitLab",
    ],
    rest: 5,
  },
  {
    slug: "ironhack",
    n: "02",
    co: "Ironhack",
    about:
      "An international tech school running intensive bootcamps in web development, UX/UI design and data.",
    yr: "2018–2022",
    range: "2018 → 2022",
    from: 2018,
    to: 2022.5,
    where: "Mexico City · Hybrid",
    desc: "Progressed from teaching assistant to lead teacher, taking on more responsibility in mentorship, curriculum design and technical training.",
    roles: [
      {
        title: "Lead Instructor & Curriculum Designer",
        years: "2021 – 2022",
        time: "1 yr",
        lead: "Promoted",
        summary: ROLE_PLACEHOLDER,
        bullets: [
          "Collaborated on curriculum creation with a global team.",
          "Designed and delivered a B2B React Native and TypeScript program covering software architecture, SOLID, TDD/BDD and production-grade development.",
        ],
        tools: TOOLS_PLACEHOLDER,
      },
      {
        title: "Web Dev Lead Teacher",
        years: "2019 – 2021",
        time: "2 yrs",
        lead: "Promoted",
        summary: ROLE_PLACEHOLDER,
        bullets: [
          "Guided students through full-stack development with the MERN stack.",
          "Mentored over 231 developers.",
        ],
        tools: TOOLS_PLACEHOLDER,
      },
      {
        title: "Web Dev Teaching Assistant",
        years: "2018 – 2019",
        time: "1 yr",
        lead: "Joined Ironhack",
        summary: ROLE_PLACEHOLDER,
        bullets: ["[ Key contribution ]"],
        tools: TOOLS_PLACEHOLDER,
      },
    ],
    achievements: [
      "Guided students through full-stack development with the MERN stack.",
      "Collaborated on curriculum creation with a global team.",
      "Mentored over 231 developers.",
      "Designed and delivered a B2B React Native and TypeScript program covering software architecture, SOLID, TDD/BDD and production-grade development.",
    ],
    highlights: [{ title: "B2B React Native & TypeScript program", year: "[Year]" }],
    stack: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Node.js",
      "MongoDB",
      "Express",
      "Redux",
      "React Native",
      "Jest",
      "Mocha",
      "OOP",
      "BDD",
      "Git",
      "GitHub",
      "Netlify",
      "Angular",
      "Vercel",
    ],
    rest: 4,
  },
  {
    slug: "platzi",
    n: "03",
    co: "Platzi",
    about: "One of the largest online tech-education platforms in Latin America.",
    yr: "2019",
    range: "2019",
    from: 2019,
    to: 2019.95,
    where: "Mexico City · Full-time",
    desc: "Designed and taught a beginner-level course on Gatsby, a React-based framework, for one of the largest tech education platforms in Latin America.",
    roles: [
      {
        title: "Course Creator & Instructor",
        years: "2019",
        time: "Under 1 yr",
        lead: "Joined Platzi",
        summary:
          "Designed and taught a beginner-level course on Gatsby, a React-based framework, for one of the largest tech education platforms in Latin America.",
        bullets: [
          "Covered high-performance websites and web apps — GraphQL, styled-components, Stripe Checkout and production deployment with Netlify.",
          "Earned 219 reviews with a 4.5 / 5 rating.",
        ],
        tools:
          "Gatsby / React / GraphQL / styled-components / Gatsby CLI / ESLint / Stripe Checkout / React Context API / Netlify",
      },
    ],
    achievements: [],
    highlights: [{ title: "Gatsby course", year: "[Year]" }],
    stack: [],
    rest: 3,
  },
  {
    slug: "tech-stand-up",
    n: "04",
    co: "Tech Stand Up",
    about:
      "A Spanish-language podcast about software development, the tech industry and life as a developer.",
    yr: "2020",
    range: "2020",
    from: 2020,
    to: 2020.5,
    where: "Remote · Side project",
    desc: "Co-hosted a Spanish-language podcast on software development, the tech industry and professional experiences.",
    roles: [
      {
        title: "Co-host & Creator",
        years: "2020",
        time: "6 weeks",
        lead: "Started the podcast",
        summary:
          "Co-hosted a Spanish-language podcast on software development, the tech industry and professional experiences.",
        bullets: [
          "Produced 5 episodes over 6 weeks with co-host Diego.",
          "Covered React, SPA deployment tools, Deno, remote work and esports.",
        ],
      },
    ],
    achievements: [],
    highlights: [],
    stack: [],
    rest: 5,
  },
  {
    slug: "freelance",
    n: "05",
    co: "Freelance",
    about:
      "Independent work with clients since 2017 — web applications taken from first sketch to production.",
    yr: "2017–Now",
    range: "2017 → Now",
    from: 2017,
    to: 2026.9,
    where: "Remote · Contract",
    desc: "Building web applications for clients.",
    roles: [
      {
        title: "Independent Contractor",
        years: "2017 – Present",
        time: "Ongoing",
        lead: "Started freelancing",
        summary: "Building web applications for clients.",
        bullets: [
          "Built Furniture Banks — a full-stack platform for managing furniture donation banks, with authentication, inventory tracking and an admin dashboard.",
        ],
        tools: "React / Next.js / Remix / TypeScript / MongoDB / JavaScript",
      },
    ],
    achievements: [],
    highlights: [{ title: "Furniture Banks", year: "[Year]", href: "/projects/furniture-banks" }],
    stack: [],
    rest: 4,
  },
];

/** Ring order in the career orbit, outermost first. */
export const ORBIT_ORDER = ["freelance", "team-liquid", "ironhack", "platzi", "tech-stand-up"];

export const jobBySlug = (slug: string) => JOBS.find((j) => j.slug === slug);
