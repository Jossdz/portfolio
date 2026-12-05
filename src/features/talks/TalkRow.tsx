import type { Talk } from "../../content/talks";
import { formatYM } from "../../lib/dates";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./TalkSchedule.module.css";

type Props = { talk: Talk; open: boolean; onToggle: () => void };

/** One programme row; opening it reveals the summary and slides link. */
export function TalkRow({ talk, open, onToggle }: Props) {
  const { t, tx, lang } = usePrefs();
  return (
    <div className={s.row}>
      <button
        type="button"
        className={`bare ${s.cols} ${s.head}`}
        aria-expanded={open}
        onClick={onToggle}
      >
        <span className="meta muted">{formatYM(talk.date, lang)}</span>
        <span className={s.title}>{tx(talk.title)}</span>
        <span className="meta">{talk.venue}</span>
        <span className={`meta ${s.sign}`}>{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className={`${s.cols} ${s.body}`}>
          <span />
          <span className="muted" style={{ fontSize: 18, lineHeight: 1.5 }}>
            {tx(talk.summary)}
          </span>
          <a
            className={`nav meta ${s.slides}`}
            href={talk.slidesUrl}
            target="_blank"
            rel="noopener"
          >
            {t.viewSlides}
          </a>
        </div>
      )}
    </div>
  );
}
