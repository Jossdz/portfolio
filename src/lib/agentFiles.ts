import { DETAIL_ENTRIES, EXPERIENCE, rolesOf, type Entry } from "../content/experience";
import { AI_WORKFLOW, FREELANCE_INTRO, PROJECTS, type Project } from "../content/freelance";
import { PROFILE, TECH_STACK } from "../content/profile";
import { COMMUNITY, TALKS } from "../content/talks";
import { LANGS, type L, type Lang } from "../content/types";
import { STRINGS } from "../i18n/strings";
import { formatRange, formatYM } from "./dates";
import { PAGE_PATHS, SITE_URL, pageUrl, profileUrl } from "./site";

// Everything here is generated from src/content, so it can't drift from what visitors read.

const H = {
  about: { en: "About", es: "Sobre mí" },
  location: { en: "Location", es: "Ubicación" },
  updated: { en: "Last updated", es: "Última actualización" },
  tools: { en: "Main tools", es: "Herramientas principales" },
  launches: { en: "Selected launches", es: "Lanzamientos destacados" },
  problem: { en: "Problem", es: "Problema" },
  owned: { en: "Responsibilities", es: "Responsabilidades" },
  decisions: { en: "Key decisions", es: "Decisiones clave" },
  outcome: { en: "Outcome", es: "Resultado" },
  slides: { en: "slides", es: "diapositivas" },
  page: { en: "Page", es: "Página" },
} satisfies Record<string, L>;

const bullets = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

function entryMarkdown(e: Entry, lang: Lang) {
  const t = STRINGS[lang];
  const out = [`### ${e.organization}`];
  if (e.location) out.push(`${H.location[lang]}: ${e.location[lang]}`);
  out.push(e.summary[lang]);
  for (const r of rolesOf(e)) {
    out.push(`#### ${r.title[lang]} (${formatRange(r.start, r.end, t.present)})`);
    const items = r.highlights.map((h) => h[lang]);
    if (r.link) items.push(`[${r.link.label[lang]}](${r.link.href})`);
    if (items.length) out.push(bullets(items));
  }
  for (const c of e.caseStudies ?? []) {
    out.push(
      `#### ${t.caseStudy}: ${c.title[lang]}`,
      bullets([
        `${t.context}: ${c.context[lang]}`,
        `${t.ownership}: ${c.ownership[lang]}`,
        `${t.decision}: ${c.decision[lang]}`,
        `${t.outcome}: ${c.outcome[lang]}`,
      ]),
    );
  }
  if (e.launches)
    out.push(`${H.launches[lang]}: ${e.launches.map((l) => `[${l.name}](${l.url})`).join(", ")}`);
  if (e.action && "href" in e.action) out.push(e.action.href);
  if (e.detail) out.push(`${H.page[lang]}: ${pageUrl(lang, `experience/${e.id}/`)}`);
  return out.join("\n\n");
}

const projectMarkdown = (p: Project, lang: Lang) =>
  [
    `### ${p.title[lang]}: ${p.subtitle[lang]}`,
    bullets([
      `${STRINGS[lang].role}: ${p.role[lang]}`,
      `${STRINGS[lang].liveSite}: ${p.liveUrl}`,
      `${H.tools[lang]}: ${p.technologies.join(", ")}`,
      `${H.page[lang]}: ${pageUrl(lang, `freelance/${p.slug}/`)}`,
    ]),
    p.overview[lang],
    `${H.problem[lang]}: ${p.problem[lang]}`,
    `${H.owned[lang]}: ${p.ownership.map((o) => o[lang]).join("; ")}`,
    `${H.decisions[lang]}:`,
    bullets(p.decisions.map((d) => `${d.title[lang]}: ${d.description[lang]}`)),
    `${H.outcome[lang]}: ${p.outcome[lang]}`,
  ].join("\n\n");

/** The full professional profile as one Markdown document. */
export function profileMarkdown(lang: Lang) {
  const t = STRINGS[lang];
  return `${[
    `# ${PROFILE.displayName}`,
    `> ${PROFILE.description[lang]}`,
    bullets([
      `${PROFILE.fullName} (${PROFILE.handle})`,
      PROFILE.shortTitle[lang],
      `${H.location[lang]}: ${PROFILE.location[lang]}`,
      `Email: ${PROFILE.email}`,
      `Web: ${pageUrl(lang)}`,
      `LinkedIn: ${PROFILE.links.linkedin}`,
      `GitHub: ${PROFILE.links.github}`,
      `X: ${PROFILE.links.x}`,
      `${H.updated[lang]}: ${PROFILE.updated}`,
    ]),
    `## ${H.about[lang]}`,
    PROFILE.summary[lang],
    PROFILE.community[lang],
    `${H.tools[lang]}: ${TECH_STACK.map((s) => s.t).join(", ")}`,
    `## ${t.experience}`,
    ...EXPERIENCE.map((e) => entryMarkdown(e, lang)),
    `## ${t.freelance}`,
    FREELANCE_INTRO[lang],
    `${t.aiWorkflow}: ${AI_WORKFLOW[lang]}`,
    ...PROJECTS.map((p) => projectMarkdown(p, lang)),
    `## ${t.talks}`,
    `### ${COMMUNITY.name} (${COMMUNITY.role[lang]})`,
    COMMUNITY.summary[lang],
    bullets(
      TALKS.map(
        (k) =>
          `${formatYM(k.date, lang)}, ${k.venue}: ${k.title[lang]}. ${k.summary[lang]} ([${H.slides[lang]}](${k.slidesUrl}))`,
      ),
    ),
  ].join("\n\n")}\n`;
}

/** Index for agents (llmstxt.org). Google ignores it; coding and browsing agents may read it. */
export const llmsTxt = () => `# ${PROFILE.displayName}

> ${PROFILE.description.en} ${PROFILE.community.en}

The profile files hold everything on this site: roles, dates, case studies, projects, talks, and contact details.

## Profile

- [Full profile](${profileUrl("en")}): Complete professional profile in English
- [Perfil completo](${profileUrl("es")}): Complete professional profile in Spanish

## Pages

${bullets([
  `[Home](${pageUrl("en")}): Summary, selected work, and contact`,
  `[Experience](${pageUrl("en", "experience/")}): Career timeline`,
  ...DETAIL_ENTRIES.map(
    (e) => `[${e.organization}](${pageUrl("en", `experience/${e.id}/`)}): ${e.summary.en}`,
  ),
  `[Projects](${pageUrl("en", "freelance/")}): Client and personal work`,
  ...PROJECTS.map(
    (p) => `[${p.title.en}](${pageUrl("en", `freelance/${p.slug}/`)}): ${p.subtitle.en}`,
  ),
  `[Talks](${pageUrl("en", "talks/")}): ${TALKS.length} talks and workshops with slides`,
])}
`;

/** Everyone is welcome, AI crawlers included: the site exists to be found and quoted. */
export const robotsTxt = () => `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

export const sitemapXml = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${LANGS.flatMap((l) => PAGE_PATHS.map((p) => `  <url><loc>${pageUrl(l, p)}</loc></url>`)).join("\n")}
</urlset>
`;

const TEXT = "text/plain; charset=utf-8";
const MARKDOWN = "text/markdown; charset=utf-8";

const FILES: Record<string, [body: () => string, type: string]> = {
  "/robots.txt": [robotsTxt, TEXT],
  "/sitemap.xml": [sitemapXml, "application/xml; charset=utf-8"],
  "/llms.txt": [llmsTxt, TEXT],
  "/en/profile.md": [() => profileMarkdown("en"), MARKDOWN],
  "/es/profile.md": [() => profileMarkdown("es"), MARKDOWN],
};

const HOME = /^\/(?:(en|es)\/?)?$/;
export const isHome = (pathname: string) => HOME.test(pathname);

/** The generated file for a request, or null when a page should answer. */
export function agentFile(request: Request): Response | null {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const { pathname } = new URL(request.url);
  // ponytail: any mention of text/markdown wins, q-values ignored; browsers never send it.
  const wantsMarkdown = request.headers.get("accept")?.includes("text/markdown");
  const home = HOME.exec(pathname);
  const key = home && wantsMarkdown ? `/${home[1] ?? "en"}/profile.md` : pathname;
  if (!Object.hasOwn(FILES, key)) return null;
  const [body, type] = FILES[key];
  return new Response(request.method === "HEAD" ? null : body(), {
    headers: { "content-type": type, "cache-control": "public, max-age=3600" },
  });
}
