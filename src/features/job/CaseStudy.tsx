import { SectionLabel } from "../../components/ui/SectionLabel";
import type { CaseStudy as CaseStudyData } from "../../content/experience";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./CaseStudy.module.css";

/** Context → ownership → decision → outcome, anchored so Home can link straight to it. */
export function CaseStudy({ study }: { study: CaseStudyData }) {
  const { t, tx } = usePrefs();
  const parts = [
    [t.context, study.context],
    [t.ownership, study.ownership],
    [t.decision, study.decision],
    [t.outcome, study.outcome],
  ] as const;
  return (
    <section id={study.anchor} className={s.section}>
      <SectionLabel left={t.caseStudy} right="01" />
      <h2 className={s.title}>{tx(study.title)}</h2>
      <dl className={s.parts}>
        {parts.map(([label, text]) => (
          <div key={label} className={`rule ${s.part}`}>
            <dt className="meta muted">{label}</dt>
            <dd>{tx(text)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
