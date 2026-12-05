import { Link } from "@tanstack/react-router";
import { CircleMark } from "../../components/ui/CircleMark";
import { JOBS, type Job } from "../../content/jobs";
import s from "./JobPager.module.css";

/** Previous / next job, wrapping around the list. */
export function JobPager({ job }: { job: Job }) {
  const i = JOBS.findIndex((j) => j.slug === job.slug);
  const prev = JOBS[(i + JOBS.length - 1) % JOBS.length];
  const next = JOBS[(i + 1) % JOBS.length];
  return (
    <nav aria-label="Other experience" className={`meta rule ${s.pager}`}>
      <Link className={s.pn} to="/experience/$slug" params={{ slug: prev.slug }}>
        <CircleMark size={28} className="muted" />
        <span>
          <span className="muted">← Previous</span>
          <br />
          <span className={s.t}>{prev.co}</span>
        </span>
      </Link>
      <Link
        className={s.pn}
        to="/experience/$slug"
        params={{ slug: next.slug }}
        style={{ textAlign: "right" }}
      >
        <span>
          <span className="muted">Next →</span>
          <br />
          <span className={s.t}>{next.co}</span>
        </span>
        <CircleMark size={28} className="muted" />
      </Link>
    </nav>
  );
}
