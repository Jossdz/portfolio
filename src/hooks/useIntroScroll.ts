import { useEffect, useState, type RefObject } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeIn = (t: number) => t ** 3;

/**
 * Drives the home intro from scroll progress through `intro` (a tall track holding the sticky
 * `stage`): the name gains weight, then zooms through the screen while ink floods in. Writes CSS
 * variables on `intro` and returns progress as a 0–100 integer for the counter.
 */
export function useIntroScroll(
  intro: RefObject<HTMLElement | null>,
  stage: RefObject<HTMLElement | null>,
  name: RefObject<HTMLElement | null>,
) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const i = intro.current;
      const s = stage.current;
      if (!i || !s) return;
      const total = Math.max(1, i.offsetHeight - s.offsetHeight);
      const p = clamp(-i.getBoundingClientRect().top / total);
      const a = easeOut(clamp(p / 0.4));
      const b = easeIn(clamp((p - 0.3) / 0.55));
      const f = easeOut(clamp((p - 0.62) / 0.3));
      const v = i.style;
      v.setProperty("--wght", (200 + 500 * a).toFixed(0));
      v.setProperty("--track", `${(0.02 - 0.06 * a).toFixed(3)}em`);
      v.setProperty("--scale", ((1 + 0.5 * a) * 90 ** b).toFixed(3));
      v.setProperty(
        "--flood",
        `${(f * Math.hypot(s.offsetWidth, s.offsetHeight) * 0.56).toFixed(1)}px`,
      );
      v.setProperty("--hint", clamp(1 - p * 4).toFixed(2));
      const n = name.current;
      if (n) {
        // Zoom into the gap after the first letters, not the word's centre.
        const chars = n.textContent?.trim().length || 1;
        v.setProperty("--ox", `${((n.offsetWidth / chars) * 0.62).toFixed(1)}px`);
      }
      setPct(Math.round(p * 100));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    };
    addEventListener("scroll", onScroll, { passive: true, capture: true });
    addEventListener("resize", onScroll);
    update();
    void document.fonts.ready.then(update);
    return () => {
      removeEventListener("scroll", onScroll, { capture: true });
      removeEventListener("resize", onScroll);
    };
  }, [intro, stage, name]);

  return pct;
}
