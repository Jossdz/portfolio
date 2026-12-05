import { useEffect, useRef } from "react";
import { useIntroScroll } from "../../hooks/useIntroScroll";
import { createHalftone } from "../../lib/halftone/createHalftone";
import s from "./IntroHero.module.css";

/**
 * Scroll-driven intro: the name sits on an animated halftone, gains weight as you scroll, then
 * zooms through the screen while ink floods in and the page slides up over it.
 */
export function IntroHero() {
  const intro = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pct = useIntroScroll(intro, stage, name);

  useEffect(() => {
    if (canvas.current && stage.current) return createHalftone(canvas.current, stage.current);
  }, []);

  return (
    <div ref={intro} className={s.intro}>
      <div ref={stage} className={s.stage}>
        <canvas ref={canvas} aria-hidden="true" className={s.canvas} />
        <div aria-hidden="true" className={s.vignette} />
        <div className={`meta ${s.hintRow} ${s.top}`}>
          <span>Jose Carlos Correa</span>
          <span className="hide-sm">Senior Frontend Engineer</span>
          <span>Mexico City</span>
        </div>
        <h1 ref={name} aria-label="Jossdz — Jose Carlos Correa" className={s.name}>
          Jossdz
        </h1>
        <div aria-hidden="true" className={s.flood} />
        <div aria-hidden="true" className={`meta ${s.hintRow} ${s.bottom}`}>
          <span>
            Scroll
            <span className={s.drip} />
          </span>
          <span>{String(pct).padStart(3, "0")}</span>
        </div>
      </div>
    </div>
  );
}
