import { useEffect, useRef } from "react";
import { useIntroScroll } from "../../hooks/useIntroScroll";
import { PROFILE } from "../../content/profile";
import { createHalftone } from "../../lib/halftone/createHalftone";
import { usePrefs } from "../../prefs/PrefsProvider";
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
  const { t, tx } = usePrefs();

  useEffect(() => {
    if (canvas.current && stage.current) return createHalftone(canvas.current, stage.current);
  }, []);

  return (
    <div ref={intro} className={s.intro}>
      <div ref={stage} className={s.stage}>
        <canvas ref={canvas} aria-hidden="true" className={s.canvas} />
        <div aria-hidden="true" className={s.vignette} />
        <div className={`meta ${s.hintRow} ${s.top}`}>
          <span>{PROFILE.displayName}</span>
          <span className="hide-sm">{tx(PROFILE.shortTitle)}</span>
          <span>{tx(PROFILE.location)}</span>
        </div>
        <h1 ref={name} aria-label={`Jossdz — ${PROFILE.displayName}`} className={s.name}>
          Jossdz
        </h1>
        <div aria-hidden="true" className={s.flood} />
        <div aria-hidden="true" className={`meta ${s.hintRow} ${s.bottom}`}>
          <span>
            {t.scroll}
            <span className={s.drip} />
          </span>
          <span>{String(pct).padStart(3, "0")}</span>
        </div>
      </div>
    </div>
  );
}
