const START = 2017;
const YEARS_PER_TURN = 10;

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

/** Ring i (outermost = 0): inset from the edge, and the mask stop that leaves a 4%-thick band. */
export function ringGeometry(i: number) {
  const inset = 8 + i * 6;
  const radius = 50 - inset;
  return { inset: `${inset}%`, mask: `${(100 - (4 / radius) * 100).toFixed(1)}%` };
}
