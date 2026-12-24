import { yearRange } from "../lib/dates";
import type { L, YearMonth } from "./types";

export type Role = {
  title: L;
  start: YearMonth;
  end: YearMonth | null;
  highlights: L[];
  link?: { label: L; href: string };
};

export type CaseStudy = {
  anchor: string;
  title: L;
  context: L;
  ownership: L;
  decision: L;
  outcome: L;
};

export type EntryAction = { label: L } & ({ href: string } | { to: "/$lang/freelance/" });

export type Entry = {
  id: string;
  organization: string;
  /** Single-role entries; multi-role entries list `roles` instead (newest first). */
  title?: L;
  start?: YearMonth;
  /** null = present; omitted = a single month or year. */
  end?: YearMonth | null;
  roles?: Role[];
  location?: L;
  summary: L;
  /** Has its own page at /$lang/experience/$id. */
  detail?: boolean;
  action?: EntryAction;
  caseStudy?: CaseStudy;
  launches?: { name: string; url: string }[];
  /** Image filling the detail-page hero. */
  photo?: string;
  photoAlt?: L;
  /** Index of the letter the detail-page wave heading rests on. */
  rest?: number;
};

const MEXICO_CITY: L = { en: "Mexico City, Mexico", es: "Ciudad de México, México" };

/** In display order. */
export const EXPERIENCE: Entry[] = [
  {
    id: "independent",
    organization: "Independent",
    title: { en: "Independent Product Engineer", es: "Product Engineer independiente" },
    start: "2026",
    end: null,
    location: MEXICO_CITY,
    summary: {
      en: "Build and launch client-facing web products with end-to-end responsibility for implementation and deployment.",
      es: "Construyo y lanzo productos web para clientes, con responsabilidad de principio a fin sobre la implementación y el despliegue.",
    },
    action: {
      label: { en: "Explore freelance projects →", es: "Ver proyectos freelance →" },
      to: "/$lang/freelance/",
    },
  },
  {
    id: "team-liquid",
    photo: "/images/photos/job-team-liquid.webp",
    organization: "Team Liquid",
    location: {
      en: "Remote from Mexico City, Mexico",
      es: "Remoto desde la Ciudad de México, México",
    },
    summary: {
      en: "Progressed from Frontend Developer to Frontend Engineer while helping build and modernize fan-facing web and mobile experiences.",
      es: "Pasé de Frontend Developer a Frontend Engineer mientras ayudaba a construir y modernizar experiencias web y móviles para los fans.",
    },
    detail: true,
    rest: 5,
    roles: [
      {
        title: { en: "Frontend Engineer", es: "Frontend Engineer" },
        start: "2023",
        end: "2026-03",
        highlights: [
          {
            en: "Co-led frontend architecture and developer-tooling modernization across the fan-facing platform.",
            es: "Codirigí la modernización de la arquitectura frontend y de las herramientas de desarrollo en toda la plataforma para fans.",
          },
          {
            en: "Helped drive TypeScript adoption in the frontend monorepo by defining compiler configuration, module conventions, and migration practices with the team.",
            es: "Impulsé la adopción de TypeScript en el monorepo frontend definiendo con el equipo la configuración del compilador, las convenciones de módulos y las prácticas de migración.",
          },
          {
            en: "Proposed and delivered the initial Storybook workflow, including research, implementation, and contribution guidelines.",
            es: "Propuse y entregué el primer flujo de trabajo con Storybook, incluyendo la investigación, la implementación y las guías de contribución.",
          },
          {
            en: "Owned delivery and stakeholder communication for Webflow marketing and campaign pages from request through launch.",
            es: "Fui responsable de la entrega y la comunicación con stakeholders de las páginas de marketing y campañas en Webflow, desde la solicitud hasta el lanzamiento.",
          },
        ],
      },
      {
        title: { en: "Frontend Developer", es: "Frontend Developer" },
        start: "2021-02",
        end: "2023",
        highlights: [
          {
            en: "Implemented responsive web and mobile interfaces from Figma designs.",
            es: "Implementé interfaces web y móviles responsivas a partir de diseños en Figma.",
          },
          {
            en: "Implemented internationalization workflows and launched Indonesian and Brazilian Portuguese localizations.",
            es: "Implementé flujos de internacionalización y lancé las versiones en indonesio y portugués de Brasil.",
          },
          {
            en: "Contributed production features to the React Native app and adapted shared web component patterns for mobile.",
            es: "Contribuí funcionalidades en producción a la app de React Native y adapté patrones de componentes web compartidos para móvil.",
          },
          {
            en: "Helped migrate React class components to hooks-based components and standardize frontend patterns.",
            es: "Ayudé a migrar componentes de clase de React a componentes con hooks y a estandarizar los patrones del frontend.",
          },
        ],
      },
    ],
    caseStudy: {
      anchor: "storybook",
      title: { en: "Introducing Storybook at Team Liquid", es: "Storybook en Team Liquid" },
      context: {
        en: "Team Liquid was modernizing its frontend architecture and standardizing how the team built React components.",
        es: "Team Liquid estaba modernizando su arquitectura frontend y estandarizando cómo el equipo construía componentes de React.",
      },
      ownership: {
        en: "I researched and proposed an initial Storybook workflow, implemented it, and wrote contribution guidelines for teammates.",
        es: "Investigué y propuse un primer flujo de trabajo con Storybook, lo implementé y escribí guías de contribución para el equipo.",
      },
      decision: {
        en: "I paired the initial implementation with contribution guidelines so teammates had a documented way to extend the workflow.",
        es: "Acompañé la primera implementación con guías de contribución para que el equipo tuviera una forma documentada de ampliar el flujo.",
      },
      outcome: {
        en: "The rollout established a Storybook workflow and documented how teammates could contribute.",
        es: "El lanzamiento estableció un flujo de trabajo con Storybook y dejó documentado cómo podía contribuir el equipo.",
      },
    },
    launches: [
      { name: "Team Liquid", url: "https://tl.gg/" },
      { name: "Liquid Vault", url: "https://tl.gg/vault" },
      {
        name: "World of Warcraft Race to World First",
        url: "https://teamliquid.com/race-to-world-first",
      },
    ],
  },
  {
    id: "ironhack",
    photo: "/images/photos/job-ironhack.webp",
    organization: "Ironhack",
    location: { en: "Mexico City, Mexico / remote", es: "Ciudad de México, México / remoto" },
    summary: {
      en: "Mentored 230+ developers and developed frontend curriculum and professional engineering training.",
      es: "Fui mentor de más de 230 desarrolladores y desarrollé currículum de frontend y formación profesional en ingeniería.",
    },
    detail: true,
    rest: 4,
    roles: [
      {
        title: { en: "SME & Lead Teacher — B2B Program", es: "SME y Lead Teacher — Programa B2B" },
        start: "2023-07",
        end: "2023-08",
        highlights: [
          {
            en: "Designed and delivered a React Native and TypeScript program for 20+ developers.",
            es: "Diseñé e impartí un programa de React Native y TypeScript para más de 20 desarrolladores.",
          },
          {
            en: "Led nine live sessions across two end-to-end projects covering architecture, SOLID principles, testing, and production tooling.",
            es: "Dirigí nueve sesiones en vivo a lo largo de dos proyectos completos sobre arquitectura, principios SOLID, testing y herramientas de producción.",
          },
        ],
      },
      {
        title: { en: "Curriculum Engineer", es: "Curriculum Engineer" },
        start: "2021-07",
        end: "2021-09",
        highlights: [
          {
            en: "Created React, Redux, hooks, and TypeScript lectures, labs, and exercises used across programs in approximately six countries.",
            es: "Creé clases, labs y ejercicios de React, Redux, hooks y TypeScript usados en programas de aproximadamente seis países.",
          },
          {
            en: "Standardized materials for full-time and part-time cohorts.",
            es: "Estandaricé los materiales para los grupos de tiempo completo y de medio tiempo.",
          },
        ],
      },
      {
        title: { en: "Lead Teacher", es: "Lead Teacher" },
        start: "2019-03",
        end: "2021-02",
        highlights: [
          {
            en: "Guided cohorts through full-stack MERN projects and mentored 230+ developers.",
            es: "Guié a varios grupos en proyectos full-stack con MERN y fui mentor de más de 230 desarrolladores.",
          },
          {
            en: "Collaborated with a global teaching team to improve curriculum.",
            es: "Colaboré con un equipo docente global para mejorar el currículum.",
          },
        ],
      },
      {
        title: { en: "Teaching Assistant", es: "Teaching Assistant" },
        start: "2018-02",
        end: "2019-02",
        highlights: [
          {
            en: "Mentored students through full-stack labs and projects and led technical admissions interviews.",
            es: "Acompañé a estudiantes en labs y proyectos full-stack y dirigí entrevistas técnicas de admisión.",
          },
        ],
      },
    ],
  },
  {
    id: "platzi",
    organization: "Platzi",
    photo: "/images/photos/platzi-gatsby-course.webp",
    photoAlt: {
      en: "Platzi’s Gatsby course page featuring José Carlos Correa as instructor.",
      es: "Portada del curso de Gatsby en Platzi, impartido por José Carlos Correa.",
    },
    location: MEXICO_CITY,
    summary: {
      en: "Pitched a project-based Gatsby course, wrote the syllabus, built the sample storefront, and recorded the lessons at Platzi.",
      es: "Propuse un curso práctico de Gatsby, escribí el temario, construí la tienda de ejemplo y grabé las clases en Platzi.",
    },
    detail: true,
    rest: 3,
    roles: [
      {
        title: { en: "Gatsby Course Instructor", es: "Instructor del curso de Gatsby" },
        start: "2019",
        end: "2019",
        link: {
          label: { en: "See the Platzi Swag storefront", es: "Ver la tienda de Platzi Swag" },
          href: "https://platziswag-gatsby.netlify.app/#productos",
        },
        highlights: [
          {
            en: "Taught static site generation and built a storefront with React, GraphQL, and styled-components.",
            es: "Enseñé generación de sitios estáticos y construí una tienda con React, GraphQL y styled-components.",
          },
          {
            en: "Taught payments with Stripe Checkout and production deployment with Netlify.",
            es: "Enseñé a integrar pagos con Stripe Checkout y a desplegar a producción con Netlify.",
          },
          {
            en: "The course received a 4.5/5 rating across 219 reviews.",
            es: "El curso recibió una calificación de 4.5/5 en 219 reseñas.",
          },
        ],
      },
    ],
  },
  {
    id: "tech-stand-up",
    organization: "Tech Stand Up",
    title: { en: "Podcast Co-creator", es: "Cocreador del podcast" },
    start: "2020-03",
    end: "2020-05",
    summary: {
      en: "Co-created a Spanish-language technology podcast and released five episodes covering web development, remote work, and esports.",
      es: "Cocreé un podcast de tecnología en español y publicamos cinco episodios sobre desarrollo web, trabajo remoto y esports.",
    },
    action: {
      label: { en: "Listen to the podcast ↗", es: "Escuchar el podcast ↗" },
      href: "https://podcasts.apple.com/us/podcast/tech-stand-up/id1513334918",
    },
  },
  {
    id: "aprende-ti",
    organization: "Aprende TI",
    title: { en: "Instructor", es: "Instructor" },
    start: "2018-02",
    summary: {
      en: "Developed curriculum for in-person web technology workshops and delivered a React workshop.",
      es: "Desarrollé el currículum de talleres presenciales de tecnologías web e impartí un taller de React.",
    },
  },
];

export const entryById = (id: string) => EXPERIENCE.find((e) => e.id === id);
export const DETAIL_ENTRIES = EXPERIENCE.filter((e) => e.detail);

/** Roles to show: the entry's own list, or its single title as one role. */
export const rolesOf = (e: Entry): Role[] =>
  e.roles ??
  (e.title && e.start
    ? [
        {
          title: e.title,
          start: e.start,
          end: e.end === undefined ? e.start : e.end,
          highlights: [],
        },
      ]
    : []);

/** Earliest start → latest end across the entry's roles, in years: "2021–2026", "2026–Now". */
export function entryYears(e: Entry, now: string) {
  const roles = rolesOf(e);
  const start = roles.map((r) => r.start).toSorted()[0];
  const end = roles.some((r) => r.end === null)
    ? null
    : (roles
        .map((r) => r.end as string)
        .toSorted()
        .at(-1) ?? start);
  return yearRange(start, end, now);
}
