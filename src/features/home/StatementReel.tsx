import { useState } from "react";
import { ContactButtons } from "../../components/ui/ContactCta";
import { SectionLabel } from "../../components/ui/SectionLabel";
import { MAILTO, PROFILE, STATEMENTS } from "../../content/profile";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./StatementReel.module.css";

/** VI — Contact: a giant statement; click it to draw the next one. */
export function StatementReel() {
  const { t, tx } = usePrefs();
  const [draw, setDraw] = useState(0);
  const i = draw % STATEMENTS.length;
  const [light, bold] = STATEMENTS[i];
  return (
    <section id="contact" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <SectionLabel left={t.homeContactLabel} right={t.openTo} />
      <button
        type="button"
        className={`bare ${s.reel}`}
        onClick={() => setDraw(draw + 1)}
        aria-label={t.nextStatement}
      >
        <span aria-live="polite" className={s.line}>
          {tx(light)} <span className={s.bold}>{tx(bold)}</span>
        </span>
      </button>
      <div className={s.foot}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span className="meta muted">{t.reelHint(i + 1, STATEMENTS.length)}</span>
          <a href={tx(MAILTO)} className={s.email}>
            {PROFILE.email}
          </a>
        </div>
        <ContactButtons href={tx(MAILTO)} label={t.touch} />
      </div>
    </section>
  );
}
