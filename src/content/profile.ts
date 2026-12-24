import type { L } from "./types";

export const PROFILE = {
  displayName: "José Carlos Correa",
  fullName: "José Carlos Correa Mandujano",
  handle: "jossdz",
  /** Date the facts in src/content last changed; shown to search engines and agents. */
  updated: "2026-12-24",
  shortTitle: { en: "Senior Fullstack Engineer", es: "Ingeniero fullstack sénior" },
  location: { en: "Mexico City", es: "Ciudad de México" },
  summary: {
    en: "I’m José, a fullstack engineer based in Mexico City. At Team Liquid, I helped modernize the React codebase, designed language switching across three apps, and introduced Storybook. Now I design, build, and launch web products for clients, from a retailer’s pickup orders to a university’s publishing workflow.",
    es: "Soy José, ingeniero fullstack en la Ciudad de México. En Team Liquid ayudé a modernizar el código de React, diseñé el cambio de idioma entre tres aplicaciones e incorporé Storybook. Hoy diseño, desarrollo y lanzo productos web para clientes, desde pedidos para recoger en tienda hasta un sistema de publicación para una universidad.",
  },
  description: {
    en: "Senior fullstack engineer and web development expert in Mexico City. I design and build web products and mentor developers.",
    es: "Ingeniero fullstack sénior y especialista en desarrollo web en la Ciudad de México. Diseño y desarrollo productos web y soy mentor de desarrolladores.",
  },
  community: {
    en: "I’ve mentored 230+ developers at Ironhack and co-founded Remix Community CDMX.",
    es: "He sido mentor de más de 230 desarrolladores en Ironhack y cofundé Remix Community CDMX.",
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
  { t: "React", w: 700 },
  { t: "TypeScript", w: 250 },
  { t: "Claude Code", w: 600 },
  { t: "Storybook", w: 300 },
  { t: "React Native", w: 550 },
  { t: "HITL", w: 700 },
  { t: "Remix", w: 250 },
  { t: "Codex", w: 650 },
  { t: "TanStack Start", w: 400 },
  { t: "Astro", w: 600 },
  { t: "Convex", w: 250 },
  { t: "Cloudflare Workers", w: 700 },
];

/** Home contact reel: first part light, second part bold. */
export const STATEMENTS: [L, L][] = [
  [
    { en: "Let’s work", es: "Trabajemos" },
    { en: "together.", es: "juntos." },
  ],
  [
    { en: "Tell me what", es: "Cuéntame qué" },
    { en: "you’re building.", es: "estás creando." },
  ],
  [
    { en: "Invite me to", es: "Invítame a dar" },
    { en: "speak.", es: "una charla." },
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
    link: { to: "/$lang/experience/$slug/", slug: "team-liquid", hash: "localization" },
  },
  {
    id: "ultramarinos-franco",
    title: { en: "Ultramarinos Franco", es: "Ultramarinos Franco" },
    summary: {
      en: "Designed and launched a beer catalog with pickup orders, stock controls, and Mercado Pago.",
      es: "Diseñé y lancé un catálogo de cervezas con pedidos para recoger, control de inventario y Mercado Pago.",
    },
    link: { to: "/$lang/freelance/$slug/", slug: "ultramarinos-franco" },
  },
  {
    id: "cut",
    title: { en: "CUT University", es: "Universidad CUT" },
    summary: {
      en: "Rebuilt the university website so staff could edit and publish content themselves.",
      es: "Rediseñé el sitio de la universidad para que su personal pudiera editar y publicar contenido por su cuenta.",
    },
    link: { to: "/$lang/freelance/$slug/", slug: "cut" },
  },
];
