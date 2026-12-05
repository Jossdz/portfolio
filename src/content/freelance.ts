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
  /** Index of the letter the wave heading rests on. */
  rest: number;
};

const ROLE: L = { en: "Independent Product Engineer", es: "Product Engineer independiente" };

export const FREELANCE_INTRO: L = {
  en: "I work with clients to build and launch web products, from customer-facing catalogs and reservation flows to content-managed sites and internal tools.",
  es: "Trabajo con clientes para construir y lanzar productos web, desde catálogos y flujos de reserva para sus clientes hasta sitios administrados con CMS y herramientas internas.",
};

/**
 * Published projects only. ponytail: Charreada and Furniture Banks stay out until their detail
 * pages and visuals are ready (editorial notes); add them here with the same shape.
 */
export const PROJECTS: Project[] = [
  {
    slug: "ultramarinos-franco",
    title: { en: "Ultramarinos Franco", es: "Ultramarinos Franco" },
    subtitle: { en: "Catalog and reservations platform", es: "Plataforma de catálogo y reservas" },
    liveUrl: "https://ultramarinosfranco.com",
    role: ROLE,
    overview: {
      en: "Built and launched a catalog and reservations platform for a specialty-beer retailer in Mexico City.",
      es: "Construí y lancé una plataforma de catálogo y reservas para una tienda de cerveza de especialidad en la Ciudad de México.",
    },
    problem: {
      en: "The retailer relied on a static PDF menu. Staff needed an easier way to update it, and customers needed a way to find and reserve products.",
      es: "La tienda dependía de un menú estático en PDF. El personal necesitaba una forma más sencilla de actualizarlo, y los clientes, una forma de encontrar y reservar productos.",
    },
    ownership: [
      { en: "Customer catalog and reservations", es: "Catálogo y reservas para clientes" },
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
          en: "Work within the runtime budget",
          es: "Trabajar dentro del presupuesto del runtime",
        },
        description: {
          en: "Designed low-compute, read-heavy functions within Cloudflare Workers constraints and used Convex as the reactive data layer.",
          es: "Diseñé funciones de bajo cómputo y orientadas a lectura dentro de los límites de Cloudflare Workers, con Convex como capa de datos reactiva.",
        },
      },
    ],
    outcome: {
      en: "Replaced a static PDF with a filterable catalog. Customers can browse and place an order for pickup, and the retailer can update the catalog through admin tools.",
      es: "Un catálogo filtrable reemplazó al PDF estático. Los clientes pueden explorar y hacer un pedido para recoger en tienda, y la tienda actualiza el catálogo desde las herramientas de administración.",
    },
    technologies: ["Cloudflare Workers", "Convex", "Mercado Pago"],
    rest: 4,
  },
  {
    slug: "cut",
    title: { en: "CUT University Website", es: "Sitio web de la Universidad CUT" },
    subtitle: {
      en: "Self-managed institutional website",
      es: "Sitio institucional autogestionado",
    },
    liveUrl: "https://cut.com.mx",
    role: ROLE,
    overview: {
      en: "Built and launched an institutional website university staff can manage themselves.",
      es: "Construí y lancé un sitio institucional que el personal de la universidad puede administrar por su cuenta.",
    },
    problem: {
      en: "The previous WordPress-based process made content updates slow. Staff needed a way to publish changes without waiting on a developer deployment.",
      es: "El proceso anterior, basado en WordPress, hacía lentas las actualizaciones de contenido. El personal necesitaba publicar cambios sin esperar un despliegue de un desarrollador.",
    },
    ownership: [
      { en: "Website delivery", es: "Entrega del sitio" },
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
          en: "Integrated EmDash CMS so staff can publish updates without code deployments.",
          es: "Integré EmDash CMS para que el personal publique actualizaciones sin despliegues de código.",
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
      en: "University staff gained a self-service publishing workflow, and stakeholders can review changes on preview deployments.",
      es: "El personal de la universidad ahora publica por su cuenta, y los stakeholders revisan los cambios en despliegues de vista previa.",
    },
    technologies: ["Astro", "Cloudflare Workers", "EmDash CMS"],
    rest: 2,
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
