import type { L } from "./types";

export type Decision = { title: L; description: L };

export type Project = {
  slug: string;
  title: L;
  subtitle: L;
  liveUrl: string;
  role: L;
  overview: L;
  problem: L;
  ownership: L[];
  decisions: Decision[];
  outcome: L;
  technologies: string[];
  aiWorkflow?: L;
  /** Index of the letter the wave heading rests on. */
  rest: number;
};

const ROLE: L = { en: "Independent Product Engineer", es: "Ingeniero de producto independiente" };

export const FREELANCE_INTRO: L = {
  en: "I work with clients from the first conversation through launch and maintenance. For Ultramarinos Franco, I built a way to browse beers and order for pickup. For CUT, I rebuilt the university website around the people who publish on it.",
  es: "Trabajo con clientes desde la primera conversación hasta el lanzamiento y el mantenimiento. Para Ultramarinos Franco creé un catálogo de cervezas con pedidos para recoger. Para CUT rediseñé el sitio de la universidad pensando en quienes publican contenido.",
};

/** Applies to the client projects. Links are Markdown: AiWorkflow renders them, the agent profile prints them. */
export const AI_WORKFLOW: L = {
  en: "I built Ultramarinos Franco and CUT with Claude Code, with me as the human in the loop (HITL). For some of the work, I orchestrated agents with [Matt Pocock’s skills](https://github.com/mattpocock/skills) and the [Solo](https://soloterm.com) harness.",
  es: "Desarrollé Ultramarinos Franco y CUT con Claude Code, conmigo como humano en el proceso (HITL, human in the loop). En parte del trabajo orquesté agentes con las [skills de Matt Pocock](https://github.com/mattpocock/skills) y el harness [Solo](https://soloterm.com).",
};

/**
 * Published projects only. ponytail: Charreada and Furniture Banks stay out until their detail
 * pages and visuals are ready (editorial notes); add them here with the same shape.
 */
export const PROJECTS: Project[] = [
  {
    slug: "ultramarinos-franco",
    title: { en: "Ultramarinos Franco", es: "Ultramarinos Franco" },
    subtitle: {
      en: "Beer catalog and pickup orders",
      es: "Catálogo de cervezas y pedidos para recoger",
    },
    liveUrl: "https://ultramarinosfranco.com",
    role: ROLE,
    overview: {
      en: "I was a regular customer at Ultramarinos Franco. After researching how customers checked prices and availability, I proposed, designed, and launched a filterable catalog and pickup ordering system.",
      es: "Era cliente habitual de Ultramarinos Franco. Después de investigar cómo la gente consultaba precios y disponibilidad, propuse, diseñé y lancé un catálogo con filtros y pedidos para recoger.",
    },
    problem: {
      en: "Many beers had no price label. The shop relied on a long Canva menu that could fall out of sync with stock, so finding a beer and checking its price took extra work.",
      es: "Muchas cervezas no tenían etiqueta de precio. La tienda usaba un menú largo en Canva que podía quedar desactualizado, así que encontrar una cerveza y confirmar su precio requería más tiempo.",
    },
    ownership: [
      {
        en: "Research, visual design, and the customer catalog",
        es: "Investigación, diseño visual y catálogo para clientes",
      },
      {
        en: "Domain modeling and backend functions",
        es: "Modelado del dominio y funciones de backend",
      },
      {
        en: "Admin tooling and authentication",
        es: "Herramientas de administración y autenticación",
      },
      { en: "Payments and deployment", es: "Pagos y despliegue" },
    ],
    decisions: [
      {
        title: { en: "Keep inventory consistent", es: "Mantener el inventario consistente" },
        description: {
          en: "Used serializable transactions and automatic optimistic-concurrency retries to protect stock integrity.",
          es: "Usé transacciones serializables y reintentos automáticos con concurrencia optimista para proteger la integridad del inventario.",
        },
      },
      {
        title: {
          en: "Handle missed payment notifications",
          es: "Cubrir notificaciones de pago perdidas",
        },
        description: {
          en: "Implemented HMAC-verified, idempotent Mercado Pago webhooks and a scheduled reconciliation job for payments whose webhooks did not arrive.",
          es: "Implementé webhooks de Mercado Pago idempotentes y verificados con HMAC, más una tarea programada que concilia los pagos cuyos webhooks no llegaron.",
        },
      },
      {
        title: {
          en: "Choose tools for a local retailer",
          es: "Elegir herramientas para un comercio local",
        },
        description: {
          en: "I compared Supabase and Convex and chose Convex for its real-time data and resource allowances at the expected scale. I built the frontend with TanStack Start and deployed it to Cloudflare Workers.",
          es: "Comparé Supabase y Convex y elegí Convex por sus datos en tiempo real y los recursos disponibles para la escala prevista. Desarrollé el frontend con TanStack Start y lo desplegué en Cloudflare Workers.",
        },
      },
      {
        title: {
          en: "Manage Cloudflare deployments in code",
          es: "Gestionar los despliegues en Cloudflare desde el código",
        },
        description: {
          en: "I used Alchemy, an infrastructure-as-code tool built on Effect, to control how the app deploys to Cloudflare Workers and automatically publish a preview for each pull request.",
          es: "Usé Alchemy, una herramienta de infraestructura como código basada en Effect, para controlar cómo se despliega la aplicación en Cloudflare Workers y publicar automáticamente una vista previa por cada pull request.",
        },
      },
    ],
    outcome: {
      en: "Customers can check prices and availability, order for pickup, and pay online. Staff can manage the catalog and inventory from an admin interface.",
      es: "Los clientes pueden consultar precios y disponibilidad, hacer pedidos para recoger y pagar en línea. El personal gestiona el catálogo y el inventario desde un panel de administración.",
    },
    technologies: ["TanStack Start", "Convex", "Cloudflare Workers", "Alchemy", "Mercado Pago"],
    aiWorkflow: AI_WORKFLOW,
    rest: 4,
  },
  {
    slug: "cut",
    title: { en: "CUT University", es: "Universidad CUT" },
    subtitle: {
      en: "A website university staff can publish to",
      es: "Un sitio donde el personal puede publicar",
    },
    liveUrl: "https://cut.com.mx",
    role: ROLE,
    overview: {
      en: "I handled discovery, design, development, and deployment for a new university website built around a publishing workflow for staff.",
      es: "Me encargué de la investigación, el diseño, el desarrollo y el despliegue del nuevo sitio de la universidad, con un flujo de publicación para el personal.",
    },
    problem: {
      en: "Updates to the old WordPress site depended on one person working through a visual editor. Changes took weeks to make, and pages looked inconsistent.",
      es: "Las actualizaciones del sitio anterior dependían de una persona que trabajaba con el editor visual de WordPress. Los cambios tardaban semanas y las páginas tenían estilos inconsistentes.",
    },
    ownership: [
      { en: "Discovery, design, and development", es: "Investigación, diseño y desarrollo" },
      { en: "CMS integration", es: "Integración del CMS" },
      { en: "Technical SEO", es: "SEO técnico" },
      { en: "CI/CD and preview deployments", es: "CI/CD y despliegues de vista previa" },
    ],
    decisions: [
      {
        title: {
          en: "Give staff control over content",
          es: "Dar al personal el control del contenido",
        },
        description: {
          en: "Set up EmDash CMS so multiple editors can manage content under their own accounts and an administrator can manage access.",
          es: "Configuré EmDash CMS para que varias personas pudieran editar contenido con sus propias cuentas y una persona administradora pudiera gestionar el acceso.",
        },
      },
      {
        title: { en: "Make changes reviewable", es: "Hacer los cambios revisables" },
        description: {
          en: "Set up pull-request preview deployments for stakeholder review before production releases.",
          es: "Configuré despliegues de vista previa por pull request para que los stakeholders revisen antes de publicar en producción.",
        },
      },
      {
        title: { en: "Set up technical SEO", es: "Configurar el SEO técnico" },
        description: {
          en: "Added an XML sitemap, JSON-LD structured data, and route-level Open Graph and Twitter card metadata.",
          es: "Agregué un sitemap XML, datos estructurados JSON-LD y metadatos de Open Graph y Twitter Card por ruta.",
        },
      },
    ],
    outcome: {
      en: "University staff can publish content themselves. For code changes, the team can share a preview for review before deploying to production.",
      es: "El personal de la universidad puede publicar contenido por su cuenta. Para cambios de código, el equipo puede compartir una vista previa antes de desplegar a producción.",
    },
    technologies: ["Astro", "Cloudflare Workers", "EmDash CMS"],
    aiWorkflow: AI_WORKFLOW,
    rest: 2,
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
