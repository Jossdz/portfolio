import { DETAIL_ENTRIES } from "../content/experience";
import { PROJECTS } from "../content/freelance";
import type { Lang } from "../content/types";

/** Production origin: canonical URLs always point here, even from previews. */
export const SITE_URL = "https://jossdz.com";

/** Every public page, relative to its language root. */
export const PAGE_PATHS = [
  "",
  "experience/",
  ...DETAIL_ENTRIES.map((e) => `experience/${e.id}/`),
  "freelance/",
  ...PROJECTS.map((p) => `freelance/${p.slug}/`),
  "talks/",
];

export const pageUrl = (lang: Lang, path = "") => `${SITE_URL}/${lang}/${path}`;
export const profileUrl = (lang: Lang) => pageUrl(lang, "profile.md");
