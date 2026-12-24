import type { L } from "./types";

export const PROFILE = {
  displayName: "José Carlos Correa",
  fullName: "José Carlos Correa Mandujano",
  handle: "jossdz",
  shortTitle: { en: "Senior Fullstack Engineer", es: "Ingeniero fullstack sénior" },
  location: { en: "Mexico City", es: "Ciudad de México" },
  summary: {
    en: "I’m a senior frontend engineer with 8+ years across web engineering, independent product delivery, and technical education. At Team Liquid, I helped modernize a React and TypeScript platform and introduced its initial Storybook workflow. Today I build and launch products for clients, from customer-facing interfaces to the systems and tools that keep them running.",
    es: "Soy senior frontend engineer con más de 8 años entre ingeniería web, entrega independiente de productos y educación técnica. En Team Liquid ayudé a modernizar una plataforma en React y TypeScript e introduje su primer flujo de trabajo con Storybook. Hoy construyo y lanzo productos para clientes, desde las interfaces que usan sus clientes hasta los sistemas y herramientas que las mantienen funcionando.",
  },
  description: {
    en: "Senior fullstack engineer and web development expert in Mexico City. I design and build web products and mentor developers.",
    es: "Ingeniero fullstack sénior y especialista en desarrollo web en la Ciudad de México. Diseño y desarrollo productos web y soy mentor de desarrolladores.",
  },
  community: {
    en: "I’ve mentored 230+ developers at Ironhack and founded and organized Remix meetups in Mexico City.",
    es: "He sido mentor de más de 230 desarrolladores en Ironhack y fundé y organicé meetups de Remix en la Ciudad de México.",
  },
  email: "carloscorrea.dev@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/jossdz/",
    github: "https://github.com/jossdz",
    x: "https://x.com/jossdz",
  },
  /** ponytail: résumé button stays hidden until the final PDF URL exists. */
  resumePdf: null as string | null,
} satisfies Record<string, unknown>;

export const MAILTO: L = {
  en: `mailto:${PROFILE.email}?subject=Let%27s%20work%20together`,
  es: `mailto:${PROFILE.email}?subject=Trabajemos%20juntos`,
};
export const PROJECT_MAILTO: L = {
  en: `mailto:${PROFILE.email}?subject=Project%20inquiry`,
  es: `mailto:${PROFILE.email}?subject=Consulta%20sobre%20un%20proyecto`,
};

/** Home tech-stack words; `w` is the resting weight, hover swaps to 900 − w. */
export const TECH_STACK = [
  { t: "TypeScript", w: 200 },
  { t: "React", w: 700 },
  { t: "Remix", w: 300 },
  { t: "Next.js", w: 600 },
  { t: "Sass", w: 200 },
  { t: "Tailwind CSS", w: 700 },
  { t: "Node.js", w: 250 },
  { t: "Express", w: 550 },
  { t: "GraphQL", w: 400 },
  { t: "Docker", w: 650 },
];

/** Home contact reel: first part light, second part bold. */
export const STATEMENTS: [L, L][] = [
  [
    { en: "Own the", es: "Hazte cargo del" },
    { en: "frontend.", es: "frontend." },
  ],
  [
    { en: "Elevate the", es: "Eleva al" },
    { en: "team.", es: "equipo." },
  ],
  [
    { en: "Built to", es: "Hecho para" },
    { en: "last.", es: "durar." },
  ],
];

export type SelectedWork = {
  id: string;
  title: L;
  summary: L;
  link: { to: "/$lang/experience/$slug/" | "/$lang/freelance/$slug/"; slug: string; hash?: string };
};

export const SELECTED_WORK: SelectedWork[] = [
  {
    id: "team-liquid-localization",
    title: { en: "One language across three apps", es: "Un idioma para tres aplicaciones" },
    summary: {
      en: "Designed language switching so Team Liquid fans could keep their preference across Webflow, React, and Next.js.",
      es: "Diseñé el cambio de idioma para que los fans de Team Liquid conservaran su preferencia entre Webflow, React y Next.js.",
    },
    link: { to: "/$lang/experience/$slug/", slug: "team-liquid", hash: "storybook" },
  },
  {
    id: "ultramarinos-franco",
    title: { en: "Ultramarinos Franco", es: "Ultramarinos Franco" },
    summary: {
      en: "Built a filterable catalog and reservation platform with admin tooling, inventory safeguards, and Mercado Pago integration.",
      es: "Construí un catálogo filtrable y una plataforma de reservas con herramientas de administración, protección de inventario e integración con Mercado Pago.",
    },
    link: { to: "/$lang/freelance/$slug/", slug: "ultramarinos-franco" },
  },
  {
    id: "cut",
    title: { en: "CUT University Website", es: "Sitio web de la Universidad CUT" },
    summary: {
      en: "Built a university website that staff can update themselves without code deployments.",
      es: "Construí el sitio web de una universidad que el personal puede actualizar por su cuenta, sin despliegues de código.",
    },
    link: { to: "/$lang/freelance/$slug/", slug: "cut" },
  },
];
