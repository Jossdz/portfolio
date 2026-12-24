import { useEffect, useState, type RefObject } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeIn = (t: number) => t ** 3;

/** Middle of a lowercase "o" in Chillax Bold (its weight once the zoom starts), as a fraction of a line-height: 1 box. */
const O_MIDDLE = 0.576;

/** Centre of the first "o" in `el`, in its own untransformed pixels. */
function centreOfO(el: HTMLElement) {
  const y = el.offsetHeight * O_MIDDLE;
  const text = el.firstChild;
  const at = text?.textContent?.indexOf("o") ?? -1;
  if (!text || at < 0) return { x: el.offsetWidth / 2, y };
  const range = document.createRange();
  range.setStart(text, at);
  range.setEnd(text, at + 1);
  const box = el.getBoundingClientRect();
  const letter = range.getBoundingClientRect();
  const scale = box.width / el.offsetWidth || 1; // undo the zoom
  const tracking = parseFloat(getComputedStyle(el).letterSpacing) || 0; // trails the letter
  return { x: (letter.left - box.left + letter.width / 2) / scale - tracking / 2, y };
}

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
      v.setProperty("--hint", clamp(1 - p * 4).toFixed(2));
      const n = name.current;
      if (n) {
        // Zoom into the centre of the "o" and flood from that same point, so it holds still.
        const o = centreOfO(n);
        const x = n.offsetLeft + o.x;
        const y = n.offsetTop + o.y;
        const reach = Math.hypot(Math.max(x, s.offsetWidth - x), Math.max(y, s.offsetHeight - y));
        v.setProperty("--ox", `${o.x.toFixed(1)}px`);
        v.setProperty("--oy", `${o.y.toFixed(1)}px`);
        v.setProperty("--fx", `${x.toFixed(1)}px`);
        v.setProperty("--fy", `${y.toFixed(1)}px`);
        v.setProperty("--flood", `${(f * reach).toFixed(1)}px`);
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
