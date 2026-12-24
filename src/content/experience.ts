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
  caseStudies?: CaseStudy[];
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
    title: { en: "Independent Product Engineer", es: "Ingeniero de producto independiente" },
    start: "2026",
    end: null,
    location: MEXICO_CITY,
    summary: {
      en: "I work directly with clients to research, design, build, and maintain web products. Recent work includes pickup orders for Ultramarinos Franco and a self-service publishing workflow for CUT University.",
      es: "Trabajo directamente con clientes para investigar, diseñar, desarrollar y mantener productos web. Mis proyectos recientes incluyen pedidos para recoger en Ultramarinos Franco y un sistema de publicación para la Universidad CUT.",
    },
    action: {
      label: { en: "See client projects →", es: "Ver proyectos para clientes →" },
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
      en: "Over five years, my work grew from building React and React Native interfaces to modernizing a frontend monorepo and taking campaign requests from stakeholders through launch.",
      es: "En cinco años pasé de desarrollar interfaces en React y React Native a modernizar el monorepo frontend y llevar campañas desde la solicitud hasta el lanzamiento.",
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
            en: "Worked directly with stakeholders and a designer to take about six Webflow initiatives from intake to deployment, including Liquid Vault and Race to World First.",
            es: "Trabajé directamente con las áreas solicitantes y con diseño para llevar unas seis iniciativas de Webflow de la solicitud al despliegue, entre ellas Liquid Vault y Race to World First.",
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
            en: "Helped define the team’s React migration guidelines and carried out most of the work moving class components to function components with Hooks.",
            es: "Ayudé a definir las pautas de migración en React e hice la mayor parte del trabajo de convertir componentes de clase a componentes de función con Hooks.",
          },
        ],
      },
    ],
    caseStudies: [
      {
        anchor: "localization",
        title: { en: "One language across three apps", es: "Un idioma para tres aplicaciones" },
        context: {
          en: "Team Liquid fans moved between Webflow, React/Vite, and Next.js under one product. Each app needed to respect the same language choice.",
          es: "Los fans de Team Liquid navegaban entre Webflow, React/Vite y Next.js como parte de un mismo producto. Las tres aplicaciones debían respetar el idioma elegido.",
        },
        ownership: {
          en: "I designed the shared language-switching workflow for guests and signed-in fans across all three apps.",
          es: "Diseñé el cambio de idioma entre las tres aplicaciones para visitantes y usuarios con sesión iniciada.",
        },
        decision: {
          en: "With the apps behind a reverse proxy, the main React app managed the saved preference and the other sites synchronized with it.",
          es: "Con las aplicaciones detrás de un proxy inverso, la aplicación principal en React guardaba la preferencia y los otros sitios se sincronizaban con ella.",
        },
        outcome: {
          en: "Fans could pick a language once and keep it as they navigated between apps. I also launched Indonesian and Brazilian Portuguese localizations.",
          es: "Los fans podían elegir su idioma una vez y conservarlo al navegar entre aplicaciones. También lancé las versiones en indonesio y portugués de Brasil.",
        },
      },
      {
        anchor: "storybook",
        title: {
          en: "Reviewing Quest components in Storybook",
          es: "Revisión de componentes de Quests en Storybook",
        },
        context: {
          en: "At Team Liquid, component reviews happened on finished pages, where variants, layout, and placement had to be reviewed together.",
          es: "En Team Liquid revisábamos los componentes en páginas terminadas, junto con sus variantes, su distribución y su ubicación.",
        },
        ownership: {
          en: "I proposed and built the first Storybook workflow and wrote contribution guidelines. During the Quests redesign, I prototyped ways to draw two concave corners across Quest card variants.",
          es: "Propuse e implementé el primer flujo de trabajo con Storybook y escribí las guías de contribución. En el rediseño de Quests, probé cómo dibujar dos esquinas cóncavas en las distintas tarjetas.",
        },
        decision: {
          en: "CSS masks caused rendering issues in Safari, so the team implemented the borders in SVG. I used TypeScript and Storybook to build and compare variants in isolation.",
          es: "Las máscaras CSS causaban problemas de renderizado en Safari, así que el equipo implementó los bordes con SVG. Usé TypeScript y Storybook para desarrollar y comparar las variantes de forma aislada.",
        },
        outcome: {
          en: "Teammates could compare variants, share components, and review accessibility checks before integrating components into pages.",
          es: "El equipo podía comparar variantes, compartir componentes y revisar pruebas de accesibilidad antes de integrarlos en las páginas.",
        },
      },
    ],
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
      en: "Mentored 230+ developers across teaching roles, contributed to a React curriculum used in about six countries, and designed a React Native and TypeScript program for FEMSA.",
      es: "Fui mentor de más de 230 desarrolladores, contribuí a un plan de estudios de React utilizado en unos seis países y diseñé un programa de React Native y TypeScript para FEMSA.",
    },
    detail: true,
    rest: 4,
    roles: [
      {
        title: {
          en: "TypeScript / Mobile SME & Lead Teacher",
          es: "Especialista en TypeScript y móvil e instructor principal",
        },
        start: "2023",
        end: "2023",
        highlights: [
          {
            en: "Met with FEMSA to define its training needs, owned the syllabus, and taught React Native and TypeScript in person to 20+ developers.",
            es: "Me reuní con FEMSA para entender sus necesidades, diseñé el temario e impartí formación presencial en React Native y TypeScript a más de 20 desarrolladores.",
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
            en: "Worked with instructors across campuses to update the React curriculum for Hooks and add Redux lessons, labs, and exercises.",
            es: "Colaboré con docentes de distintos campus para actualizar el plan de React con Hooks y añadir lecciones, prácticas y ejercicios de Redux.",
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
            en: "Guided career changers through three full-stack MERN projects per student, from planning through implementation and maintenance.",
            es: "Acompañé a personas que cambiaban de carrera en tres proyectos full-stack con MERN por estudiante, desde la planificación hasta el desarrollo y el mantenimiento.",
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
            en: "Supported career changers in full-stack labs, led technical admissions interviews, and automated recurring teaching tasks.",
            es: "Acompañé a personas que cambiaban de carrera en prácticas full-stack, dirigí entrevistas técnicas de admisión y automaticé tareas docentes repetitivas.",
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
            en: "The course is no longer available on Platzi; it had a 4.5/5 rating across 219 reviews when last checked.",
            es: "El curso ya no está disponible en Platzi; tenía una calificación de 4.5/5 en 219 reseñas en la última consulta.",
          },
        ],
      },
    ],
  },
  {
    id: "tech-stand-up",
    organization: "Tech Stand Up",
    title: { en: "Podcast Co-creator and Co-host", es: "Cocreador y copresentador del podcast" },
    start: "2020-03",
    end: "2020-05",
    summary: {
      en: "Co-created and co-hosted five Spanish-language podcast episodes on web development, deployment, Deno, remote work, and esports.",
      es: "Cocreé y copresenté cinco episodios en español sobre desarrollo web, despliegues, Deno, trabajo remoto y esports.",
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
      en: "Designed the syllabus and starter project for an introductory React workshop, then taught it twice in person.",
      es: "Diseñé el temario y el proyecto base de un taller introductorio de React y lo impartí dos veces de forma presencial.",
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
