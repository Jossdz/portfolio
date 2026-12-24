import { PROFILE } from "../content/profile";
import { LANGS, isLang, type Lang } from "../content/types";
import { STRINGS, type Strings } from "../i18n/strings";
import { SITE_URL, pageUrl, profileUrl } from "./site";

type Page = {
  title: string;
  description?: string;
  /** Path under the language root ("" = home). Omit when the page doesn't exist (404). */
  path?: string;
};

/** Title, description, social card and canonical/hreflang links, in the URL's language. */
export function pageHead(lang: string, pick: (t: Strings, locale: Lang) => Page) {
  const locale = isLang(lang) ? lang : "en";
  const page = pick(STRINGS[locale], locale);
  const title = `${page.title} | ${PROFILE.displayName}`;
  const description = page.description ?? PROFILE.description[locale];
  const { path } = page;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: PROFILE.displayName },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: path === "" ? "profile" : "website" },
      { property: "og:site_name", content: PROFILE.displayName },
      { property: "og:locale", content: locale === "es" ? "es_MX" : "en_US" },
      { property: "og:image", content: `${SITE_URL}/images/og.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${PROFILE.displayName}, ${PROFILE.shortTitle.en}` },
      { name: "twitter:card", content: "summary_large_image" },
      ...(path === undefined ? [] : [{ property: "og:url", content: pageUrl(locale, path) }]),
    ],
    links:
      path === undefined
        ? []
        : [
            { rel: "canonical", href: pageUrl(locale, path) },
            ...LANGS.map((l) => ({ rel: "alternate", hrefLang: l, href: pageUrl(l, path) })),
            { rel: "alternate", hrefLang: "x-default", href: pageUrl("en", path) },
            // The whole profile as Markdown, for agents that would rather not parse the page.
            { rel: "alternate", type: "text/markdown", href: profileUrl(locale) },
          ],
  };
}
