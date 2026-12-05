import type { Entry } from "../../content/experience";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./ChapterList.module.css";

type Props = {
  entries: Entry[];
  active: number;
  onPick: (i: number) => void;
  rangeOf: (e: Entry) => string;
};

/** The orbit's rings as a plain list of buttons. */
export function ChapterList({ entries, active, onPick, rangeOf }: Props) {
  const { t } = usePrefs();
  return (
    <div>
      <div className="meta muted" style={{ paddingBottom: 10 }}>
        {t.chooseChapter}
      </div>
      <div className="rule" style={{ display: "flex", flexDirection: "column" }}>
        {entries.map((entry, i) => (
          <button
            key={entry.id}
            type="button"
            className={`bare ${s.pick}`}
            aria-pressed={i === active}
            onClick={() => onPick(i)}
          >
            <span className={s.co}>{entry.organization}</span>
            <span className="meta">{rangeOf(entry)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
