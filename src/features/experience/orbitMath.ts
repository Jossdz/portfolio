import { rolesOf, type Entry } from "../../content/experience";
import { toFraction } from "../../lib/dates";

const START = 2017;
const YEARS_PER_TURN = 10;
const MIN_ARC = 0.2; // years: a one-month stint still shows as a visible sliver

/** Degrees clockwise from 12 o'clock for a (fractional) year: one turn = 2017 → 2027. */
export const yearToDeg = (year: number) => ((year - START) / YEARS_PER_TURN) * 360;

/** Position on a circle of `radius` (% of the box) for a year, as CSS left/top. */
export function yearToPoint(year: number, radius: number) {
  const t = (yearToDeg(year) * Math.PI) / 180;
  return {
    left: `${(50 + radius * Math.sin(t)).toFixed(2)}%`,
    top: `${(50 - radius * Math.cos(t)).toFixed(2)}%`,
  };
}

// Six rings must fit between the year labels (r ≈ 42%) and the centre disc (r = 15%).
const OUTER_INSET = 8;
const STEP = 4.6;
const BAND = 3.2;

/** Ring i (outermost = 0): inset from the edge, and the mask stop that leaves a BAND-thick ring. */
export function ringGeometry(i: number) {
  const inset = OUTER_INSET + i * STEP;
  const radius = 50 - inset;
  return { inset: `${inset}%`, mask: `${(100 - (BAND / radius) * 100).toFixed(1)}%` };
}

/** One arc per role, so non-contiguous stints (Ironhack) show their gaps. */
export function arcsOf(entry: Entry): [number, number][] {
  return rolesOf(entry).map((r) => {
    const from = toFraction(r.start, "start");
    const to = Math.max(toFraction(r.end, "end"), from + MIN_ARC);
    return [from, to];
  });
}

/** conic-gradient stops lighting each arc in `color` on a transparent ring. */
export function arcGradient(arcs: [number, number][], color: string) {
  const stops = arcs
    .toSorted((a, b) => a[0] - b[0])
    .map(([a, b]) => {
      const from = `${yearToDeg(a).toFixed(1)}deg`;
      const to = `${yearToDeg(b).toFixed(1)}deg`;
      return `transparent ${from}, ${color} ${from} ${to}, transparent ${to}`;
    });
  return `conic-gradient(from 0deg, transparent 0deg, ${stops.join(", ")}, transparent 360deg)`;
}
