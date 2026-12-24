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
  en: "I work with clients from the first conversation through launch and maintenance. These projects include a beer catalog with pickup orders, a university website built around its editors, and the portfolio you’re browsing.",
  es: "Trabajo con clientes desde la primera conversación hasta el lanzamiento y el mantenimiento. Estos proyectos incluyen un catálogo de cervezas con pedidos para recoger, un sitio universitario diseñado para quienes publican contenido y el portafolio que estás viendo.",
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
  {
    slug: "jossdz-portfolio",
    title: { en: "Jossdz Portfolio", es: "Portafolio Jossdz" },
    subtitle: {
      en: "100 in all four Lighthouse categories",
      es: "100 en las cuatro categorías de Lighthouse",
    },
    liveUrl: "https://jossdz.com",
    role: { en: "Creator, designer, and developer", es: "Creador, diseñador y desarrollador" },
    overview: {
      en: "I took this portfolio from the initial idea to production. Scroll into the first “o” in Jossdz and the homepage opens into the portfolio. I built the transition around the shape of the wordmark, then carried the same variable typography into headings that respond to the cursor, a finger drag, or the tilt of a phone.",
      es: "Llevé este portafolio desde la idea inicial hasta producción. Al desplazarte, la página de inicio hace zoom en la primera «o» de Jossdz y da paso al portafolio. Construí la transición a partir de la forma del nombre y llevé esa misma tipografía variable a encabezados que responden al cursor, al arrastre del dedo o a la inclinación del teléfono.",
    },
    problem: {
      en: "I wanted the site to demonstrate the craft I bring to frontend work. It needed to load quickly, read well in English and Spanish, and still work on phones and browsers where the full WebGL effect is too expensive.",
      es: "Quería que el sitio mostrara cómo trabajo en frontend. Tenía que cargar rápido, leerse bien en inglés y español y funcionar en teléfonos y navegadores donde el efecto completo de WebGL consume demasiados recursos.",
    },
    ownership: [
      {
        en: "Original concept and creative direction",
        es: "Concepto original y dirección creativa",
      },
      {
        en: "Visual design, motion design, and interactive typography",
        es: "Diseño visual, diseño de movimiento y tipografía interactiva",
      },
      {
        en: "Frontend development, WebGL, and performance optimization",
        es: "Desarrollo frontend, WebGL y optimización del rendimiento",
      },
      {
        en: "Bilingual publishing, Lighthouse auditing, and production deployment",
        es: "Publicación bilingüe, auditoría de Lighthouse y despliegue a producción",
      },
      {
        en: "Cloudflare infrastructure, DNS migration, and domain setup",
        es: "Infraestructura en Cloudflare, migración de DNS y configuración del dominio",
      },
    ],
    decisions: [
      {
        title: { en: "Zoom into a letter", es: "Hacer zoom en una letra" },
        description: {
          en: "As you scroll, the wordmark thickens and the zoom locks onto the center of the first “o”. I measure the letter in the current font and use the same point for the expanding mask so the transition stays aligned as type weight and screen size change.",
          es: "Al desplazarte, el nombre gana peso y el zoom se ancla al centro de la primera «o». Mido la letra con la tipografía en uso y tomo el mismo punto para expandir la máscara, así la transición conserva su alineación aunque cambien el peso de la letra o el tamaño de la pantalla.",
        },
      },
      {
        title: {
          en: "Keep the halftone shader within budget",
          es: "Limitar el costo del shader de semitonos",
        },
        description: {
          en: "The shader starts once the page has loaded and the main thread is idle. It caps canvas resolution on phones, simplifies the noise when frames stay slow, and pauses offscreen or in a hidden tab. Reduced motion gets a single rendered frame, and a CSS gradient covers browsers without suitable WebGL support.",
          es: "El shader se inicializa cuando termina la carga y el hilo principal queda libre. Limita la resolución del canvas en teléfonos, simplifica el ruido cuando el renderizado se vuelve lento y se pausa fuera de pantalla o en pestañas ocultas. Si está activado el movimiento reducido, muestra un solo fotograma. Un degradado en CSS cubre los navegadores sin soporte adecuado para WebGL.",
        },
      },
      {
        title: {
          en: "Get the first screen on display sooner",
          es: "Mostrar antes la primera pantalla",
        },
        description: {
          en: "TanStack Start renders the pages on the server, and TanStack Redact cuts down the React runtime. I consolidated CSS into one stylesheet, subset the WOFF2 fonts and preloaded Chillax for the wordmark. A small script reads the saved theme in the document head so the first paint uses the right colors.",
          es: "TanStack Start renderiza las páginas en el servidor y TanStack Redact reduce el tamaño del runtime de React. Consolidé el CSS en una hoja de estilos, reduje los archivos WOFF2 a los glifos necesarios y precargué Chillax para el nombre del sitio. Un script pequeño lee el tema guardado en el encabezado del documento para aplicar los colores correctos desde el primer renderizado.",
        },
      },
      {
        title: {
          en: "Generate the website and Markdown from the same content",
          es: "Generar el sitio y Markdown con el mismo contenido",
        },
        description: {
          en: "Each language has its own URLs, canonical links, and hreflang alternates. The same typed content feeds the HTML case studies and both Markdown profiles. The home URL can return Markdown through content negotiation, and llms.txt provides direct links to both profiles.",
          es: "Cada idioma tiene sus propias URL, enlaces canónicos y alternativas hreflang. El mismo contenido tipado alimenta los casos de estudio en HTML y los dos perfiles en Markdown. La URL de inicio puede responder en Markdown mediante negociación de contenido y llms.txt enlaza directamente ambos perfiles.",
        },
      },
      {
        title: {
          en: "Make every pull request reviewable on Cloudflare",
          es: "Revisar cada pull request en Cloudflare",
        },
        description: {
          en: "Alchemy defines the Cloudflare Workers deployment. GitHub Actions gives each pull request its own preview after checks pass and automatically tears it down when the request closes. Preview hosts send a noindex header, and pushes to main deploy to production.",
          es: "Alchemy define el despliegue en Cloudflare Workers. GitHub Actions crea una vista previa para cada pull request que supera las comprobaciones y la elimina al cerrarlo. Los entornos de vista previa envían el encabezado noindex y los cambios en main se despliegan a producción.",
        },
      },
      {
        title: {
          en: "Move the domain and keep its setup in code",
          es: "Migrar el dominio y definir su configuración en código",
        },
        description: {
          en: "I moved jossdz.com from Netlify to Cloudflare. I kept the old site running until the new nameservers and HTTPS certificate were active, then switched the domain to the Worker. Alchemy attaches the domain to the production stage only and redirects www to it, so previews can never claim the real address.",
          es: "Migré jossdz.com de Netlify a Cloudflare. Mantuve el sitio anterior en funcionamiento hasta que se activaron los nuevos servidores de nombres y el certificado HTTPS, y entonces apunté el dominio al Worker. Alchemy asigna el dominio únicamente al entorno de producción y redirige www hacia él, así las vistas previas nunca pueden ocupar la dirección real.",
        },
      },
    ],
    outcome: {
      en: "My Lighthouse audit scored 100 out of 100 in Performance, Accessibility, Best Practices, and SEO.",
      es: "Mi auditoría de Lighthouse obtuvo 100 de 100 en rendimiento, accesibilidad, prácticas recomendadas y SEO.",
    },
    technologies: ["TanStack Start", "TanStack Redact", "WebGL", "Cloudflare Workers", "Alchemy"],
    rest: 4,
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
