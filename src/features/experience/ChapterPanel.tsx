import { forwardRef } from "react";
import { ButtonLink } from "../../components/ui/ButtonLink";
import type { Job } from "../../content/jobs";
import s from "./ChapterPanel.module.css";

/** Summary of the chosen job, linking to its full story. */
export const ChapterPanel = forwardRef<HTMLElement, { job: Job }>(function ChapterPanel(
  { job },
  ref,
) {
  const many = job.roles.length > 1;
  return (
    <article ref={ref} aria-live="polite" className={s.panel}>
      <div className={`meta muted ${s.head}`}>
        <span>Now viewing</span>
        <span>
          {job.yr} · {job.where}
        </span>
      </div>
      <h2 className={s.title}>{job.co}</h2>
      <p className={s.about}>{job.about}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <span className="meta muted">
          {many ? `${job.roles.length} roles · newest first` : "Role"}
        </span>
        <ol className={s.roles}>
          {job.roles.map((r) => (
            <li key={r.title} className={s.role}>
              {r.title}{" "}
              <span className="meta muted" style={{ fontSize: 11 }}>
                {r.years}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <p className="muted" style={{ margin: 0, fontSize: 16, lineHeight: 1.55 }}>
        {job.desc}
      </p>
      <ButtonLink to="/experience/$slug" params={{ slug: job.slug }} className={s.open}>
        Open the full story →
      </ButtonLink>
    </article>
  );
});
