import { useState } from "react";
import { ContactButtons } from "../../components/ui/ContactCta";
import { SectionLabel } from "../../components/ui/SectionLabel";
import { EMAIL, MAILTO, STATEMENTS } from "../../content/site";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./StatementReel.module.css";

/** V — Contact: a giant statement; click it to draw the next one. */
export function StatementReel() {
  const { t } = usePrefs();
  const [draw, setDraw] = useState(0);
  const i = draw % STATEMENTS.length;
  const [light, bold] = STATEMENTS[i];
  return (
    <section id="contact" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <SectionLabel left="V — Contact" right="Open to senior frontend roles" />
      <button
        type="button"
        className={`bare ${s.reel}`}
        onClick={() => setDraw(draw + 1)}
        aria-label="Show the next statement"
      >
        <span aria-live="polite" className={s.line}>
          {light} <span className={s.bold}>{bold}</span>
        </span>
      </button>
      <div className={s.foot}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span className="meta muted">
            {i + 1} / {STATEMENTS.length} · Click the line for the next one
          </span>
          <a href={MAILTO} className={s.email}>
            {EMAIL}
          </a>
        </div>
        <ContactButtons label={t.touch} />
      </div>
    </section>
  );
}
