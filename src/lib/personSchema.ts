import { PROFILE, TECH_STACK } from "../content/profile";
import type { Lang } from "../content/types";
import { SITE_URL, pageUrl } from "./site";

/** schema.org ProfilePage for the home page. Only facts that are also visible on the site. */
export const personSchema = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: pageUrl(lang),
  inLanguage: lang,
  dateModified: PROFILE.updated,
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: PROFILE.displayName,
    alternateName: [PROFILE.fullName, PROFILE.handle],
    url: `${SITE_URL}/`,
    jobTitle: PROFILE.shortTitle[lang],
    description: PROFILE.description[lang],
    email: PROFILE.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: PROFILE.location[lang],
      addressCountry: "MX",
    },
    knowsAbout: TECH_STACK.map((s) => s.t),
    sameAs: Object.values(PROFILE.links),
  },
});
