import { Link } from "@tanstack/react-router";
import { PROJECTS, type Project } from "../../content/projects";
import s from "./ProjectPager.module.css";

/** "Part of Freelance" on the left, the next project on the right. */
export function ProjectPager({ project }: { project: Project }) {
  const next = PROJECTS[(PROJECTS.findIndex((p) => p.slug === project.slug) + 1) % PROJECTS.length];
  return (
    <nav aria-label="More projects" className={`rule ${s.pager}`}>
      <Link className={s.pnav} to="/experience/$slug" params={{ slug: "freelance" }}>
        <span className="meta muted">← Part of</span>
        <span className={s.t}>Freelance</span>
      </Link>
      {next.slug ? (
        <Link className={`${s.pnav} ${s.right}`} to="/projects/$slug" params={{ slug: next.slug }}>
          <span className="meta muted">Next project →</span>
          <span className={s.t}>{next.title}</span>
        </Link>
      ) : (
        <Link className={`${s.pnav} ${s.right}`} to="/projects">
          <span className="meta muted">Next project →</span>
          <span className={s.t}>{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
