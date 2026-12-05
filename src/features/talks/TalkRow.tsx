import type { Talk } from "../../content/talks";
import s from "./TalkSchedule.module.css";

type Props = { talk: Talk; open: boolean; onToggle: () => void };

/** One programme row; opening it reveals the description and slides link. */
export function TalkRow({ talk, open, onToggle }: Props) {
  return (
    <div className={s.row}>
      <button
        type="button"
        className={`bare ${s.cols} ${s.head}`}
        aria-expanded={open}
        onClick={onToggle}
      >
        <span className="meta muted">{talk.date}</span>
        <span className={s.title}>{talk.title}</span>
        <span className="meta">{talk.event}</span>
        <span className={`meta ${s.sign}`}>{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className={`${s.cols} ${s.body}`}>
          <span />
          <span className="muted" style={{ fontSize: 18, lineHeight: 1.5 }}>
            {talk.desc}
          </span>
          <a className={`nav meta ${s.slides}`} href={talk.url} target="_blank" rel="noopener">
            View slides ↗
          </a>
        </div>
      )}
    </div>
  );
}
