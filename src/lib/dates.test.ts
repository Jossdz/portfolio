import { describe, expect, test } from "vite-plus/test";
import { formatRange, formatYM, monthsBetween, toFraction, yearRange } from "./dates";

describe("dates", () => {
  test("formats months per language, bare years as-is", () => {
    expect(formatYM("2021-02", "en")).toBe("Feb 2021");
    expect(formatYM("2021-02", "es")).toBe("feb 2021");
    expect(formatYM("2019", "en")).toBe("2019");
  });

  test("ranges: present, single date, span", () => {
    expect(formatRange("2026", null, "Present")).toBe("2026 – Present");
    expect(formatRange("2018-02", "2018-02", "Actualidad")).toBe("02/2018");
    expect(formatRange("2021-02", "2026-03", "Present")).toBe("02/2021 – 03/2026");
    expect(formatRange("2023", "2026-03", "Present")).toBe("2023 – 03/2026");
    expect(formatRange("2021-02", null, "Actualidad")).toBe("02/2021 – Actualidad");
    expect(yearRange("2021-02", "2026-03", "Now")).toBe("2021–2026");
    expect(yearRange("2019", "2019", "Now")).toBe("2019");
  });

  test("durations treat bare years as mid-year transitions", () => {
    expect(monthsBetween("2023-07", "2023-08")).toBe(2);
    expect(monthsBetween("2023", "2026-03")).toBe(33); // Team Liquid engineer ≈ 3 yrs
    expect(monthsBetween("2021-02", "2023")).toBe(30); // developer: Feb 2021 → mid-2023
  });

  test("duration labels round at 7+ leftover months", async () => {
    const { STRINGS } = await import("../i18n/strings");
    expect(STRINGS.en.duration(30)).toBe("2 yrs");
    expect(STRINGS.en.duration(33)).toBe("3 yrs");
    expect(STRINGS.es.duration(2)).toBe("2 meses");
  });

  test("orbit fractions cover the whole month or year", () => {
    expect(toFraction("2020-03", "start")).toBeCloseTo(2020 + 2 / 12);
    expect(toFraction("2020-05", "end")).toBeCloseTo(2020 + 5 / 12);
    expect(toFraction("2019", "end")).toBe(2020);
  });
});
