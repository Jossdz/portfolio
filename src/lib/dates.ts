import type { Lang, YearMonth } from "../content/types";

// ponytail: fixed month names instead of Intl, whose output differs between server and browser ICU data.
const MONTHS: Record<Lang, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
};

const parse = (ym: YearMonth) => {
  const [y, m] = ym.split("-").map(Number);
  return { y, m: m || 0 };
};

/** "Feb 2021", or "2021" when only the year is known. */
export function formatYM(ym: YearMonth, lang: Lang) {
  const { y, m } = parse(ym);
  return m ? `${MONTHS[lang][m - 1]} ${y}` : String(y);
}

const formatNumericYM = (ym: YearMonth) => {
  const [year, month] = ym.split("-");
  return month ? `${month}/${year}` : year;
};

/** "02/2021 – 03/2026", "2026 – Present", or a single date when start = end. */
export function formatRange(start: YearMonth, end: YearMonth | null, present: string) {
  const first = formatNumericYM(start);
  if (end === start) return first;
  return `${first} – ${end === null ? present : formatNumericYM(end)}`;
}

/** Years only: "2021–2026", "2026–Now", "2019". */
export function yearRange(start: YearMonth, end: YearMonth | null, now: string) {
  const a = parse(start).y;
  if (end === null) return `${a}–${now}`;
  const b = parse(end).y;
  return a === b ? String(a) : `${a}–${b}`;
}

/** Fractional year for the orbit. A bare year spans the whole year; null means now. */
export function toFraction(ym: YearMonth | null, edge: "start" | "end") {
  if (ym === null) {
    const d = new Date();
    return d.getUTCFullYear() + (d.getUTCMonth() + 1) / 12;
  }
  const { y, m } = parse(ym);
  if (!m) return edge === "start" ? y : y + 1;
  return y + (m - 1 + (edge === "end" ? 1 : 0)) / 12;
}

/** Whole months between two dates (bare years count from mid-year: they mark a transition, not a start). */
export function monthsBetween(start: YearMonth, end: YearMonth | null) {
  const at = (ym: YearMonth | null) => {
    if (ym === null) {
      const d = new Date();
      return d.getUTCFullYear() * 12 + d.getUTCMonth() + 1;
    }
    const { y, m } = parse(ym);
    return y * 12 + (m || 7);
  };
  return Math.max(1, at(end) - at(start) + 1);
}
