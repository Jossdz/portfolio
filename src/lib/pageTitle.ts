import { isLang } from "../content/types";
import { STRINGS, type Strings } from "../i18n/strings";

/** `<title>` for a route: "Experience — Jossdz", in the URL's language. */
export function pageTitle(lang: string, pick: (t: Strings) => string) {
  return { meta: [{ title: `${pick(STRINGS[isLang(lang) ? lang : "en"])} — Jossdz` }] };
}
