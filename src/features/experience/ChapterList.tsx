import type { Job } from "../../content/jobs";
import s from "./ChapterList.module.css";

type Props = { jobs: Job[]; active: number; onPick: (i: number) => void };

/** The orbit's rings as a plain list of buttons. */
export function ChapterList({ jobs, active, onPick }: Props) {
  return (
    <div>
      <div className="meta muted" style={{ paddingBottom: 10 }}>
        Choose a chapter
      </div>
      <div className="rule" style={{ display: "flex", flexDirection: "column" }}>
        {jobs.map((job, i) => (
          <button
            key={job.slug}
            type="button"
            className={`bare ${s.pick}`}
            aria-pressed={i === active}
            onClick={() => onPick(i)}
          >
            <span className={s.co}>{job.co}</span>
            <span className="meta">{job.yr}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
