import { SectionLabel } from "../../components/ui/SectionLabel";
import type { Feature } from "../../content/projects";
import s from "./FeatureList.module.css";

/** "What I built": numbered parts with a one-line description each. */
export function FeatureList({ features }: { features: Feature[] }) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <SectionLabel left="What I built" right={`${features.length} parts`} />
      <ol className={s.list}>
        {features.map((f, i) => (
          <li key={f.t} className={s.item}>
            <span className="meta muted">{String(i + 1).padStart(2, "0")}</span>
            <span className={s.t}>{f.t}</span>
            <span className="muted" style={{ fontSize: 17, lineHeight: 1.55 }}>
              {f.desc}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
