import { Link } from "@tanstack/react-router";
import { SectionLabel } from "../../components/ui/SectionLabel";
import { SELECTED_WORK } from "../../content/profile";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./SelectedWork.module.css";

/** III — Selected work: three numbered rows, each linking to its story. */
export function SelectedWork() {
  const { t, tx, lang } = usePrefs();
  return (
    <section
      id="selected-work"
      style={{ display: "flex", flexDirection: "column", gap: 8, scrollMarginTop: 80 }}
    >
      <SectionLabel left={t.workLabel} right={t.workHint} />
      <ol className={s.list}>
        {SELECTED_WORK.map((w, i) => (
          <li key={w.id}>
            <Link
              to={w.link.to}
              params={{ lang, slug: w.link.slug }}
              hash={w.link.hash}
              className={s.row}
            >
              <span className="meta muted">{String(i + 1).padStart(2, "0")}</span>
              <span className={s.title}>{tx(w.title)}</span>
              <span className={`muted ${s.summary}`}>{tx(w.summary)}</span>
              <span className={s.go} aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
