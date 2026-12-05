import { CircleMark } from "../../components/ui/CircleMark";
import { SectionLabel } from "../../components/ui/SectionLabel";
import s from "./Achievements.module.css";

/** "Across the whole time": numbered lines whose mark draws itself on hover. */
export function Achievements({ items }: { items: string[] }) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionLabel left="Across the whole time" right="Hover a line" />
      <ol className={s.list}>
        {items.map((text, i) => (
          <li key={text} className={s.item}>
            <span style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span className="meta muted">{String(i + 1).padStart(2, "0")}</span>
              <CircleMark className={s.mark} />
            </span>
            <span className={s.text}>{text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
