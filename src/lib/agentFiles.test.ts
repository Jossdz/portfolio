import { describe, expect, test } from "vite-plus/test";
import { EXPERIENCE } from "../content/experience";
import { PROJECTS } from "../content/freelance";
import { TALKS } from "../content/talks";
import { LANGS } from "../content/types";
import { agentFile, llmsTxt, profileMarkdown, sitemapXml } from "./agentFiles";
import { PAGE_PATHS } from "./site";

const get = (path: string, accept = "*/*") =>
  agentFile(new Request(`https://jossdz.com${path}`, { headers: { accept } }));

describe("agent files", () => {
  test("the profile covers every job, project and talk in both languages", () => {
    for (const lang of LANGS) {
      const md = profileMarkdown(lang);
      for (const e of EXPERIENCE) expect(md).toContain(e.summary[lang]);
      for (const p of PROJECTS) expect(md).toContain(p.outcome[lang]);
      for (const k of TALKS) expect(md).toContain(k.slidesUrl);
      expect(md).not.toMatch(/undefined|\[object/);
    }
    expect(llmsTxt()).not.toMatch(/undefined|\[object/);
  });

  test("the sitemap lists every page in every language", () => {
    expect(sitemapXml().match(/<loc>/g)).toHaveLength(PAGE_PATHS.length * LANGS.length);
  });

  test("home answers in Markdown only when asked", async () => {
    expect(get("/en/", "text/html")).toBeNull();
    expect(await get("/es/", "text/markdown, */*")?.text()).toBe(profileMarkdown("es"));
    expect(await get("/", "text/markdown")?.text()).toBe(profileMarkdown("en"));
    expect(get("/en/talks/", "text/markdown")).toBeNull();
    expect(get("/robots.txt")?.headers.get("content-type")).toContain("text/plain");
  });
});
