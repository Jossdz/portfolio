import { SectionLabel } from "../../components/ui/SectionLabel";
import type { Decision } from "../../content/freelance";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./FeatureList.module.css";

/** "Key decisions": numbered, each with its reasoning. */
export function FeatureList({ decisions }: { decisions: Decision[] }) {
  const { t, tx } = usePrefs();
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <SectionLabel left={t.keyDecisions} right={t.nDecisions(decisions.length)} />
      <ol className={s.list}>
        {decisions.map((d, i) => (
          <li key={d.title.en} className={s.item}>
            <span className="meta muted">{String(i + 1).padStart(2, "0")}</span>
            <span className={s.t}>{tx(d.title)}</span>
            <span className="muted" style={{ fontSize: 17, lineHeight: 1.55 }}>
              {tx(d.description)}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
