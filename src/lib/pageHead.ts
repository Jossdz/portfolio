import { PROFILE } from "../content/profile";
import { isLang, type Lang } from "../content/types";
import { STRINGS, type Strings } from "../i18n/strings";

export function pageHead(
  lang: string,
  pick: (t: Strings, locale: Lang) => { title: string; description?: string },
) {
  const locale = isLang(lang) ? lang : "en";
  const page = pick(STRINGS[locale], locale);
  const title = `${page.title} | ${PROFILE.displayName}`;
  const description = page.description ?? PROFILE.description[locale];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  };
}
