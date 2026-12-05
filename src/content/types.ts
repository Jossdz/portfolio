export const LANGS = ["en", "es"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (v: unknown): v is Lang => v === "en" || v === "es";

/** Text in every published language; the type makes a missing translation a compile error. */
export type L = Record<Lang, string>;

/** "2021" or "2021-02". */
export type YearMonth = string;
