import { Link } from "@tanstack/react-router";
import { PROJECTS, type Project } from "../../content/freelance";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./ProjectPager.module.css";

/** Back to Freelance on the left, the next project on the right. */
export function ProjectPager({ project }: { project: Project }) {
  const { t, tx, lang } = usePrefs();
  const next = PROJECTS[(PROJECTS.findIndex((p) => p.slug === project.slug) + 1) % PROJECTS.length];
  return (
    <nav aria-label={t.moreProjects} className={`rule ${s.pager}`}>
      <Link className={s.pnav} to="/$lang/freelance/" params={{ lang }}>
        <span className="meta muted">{t.backTo}</span>
        <span className={s.t}>{t.freelance}</span>
      </Link>
      <Link
        className={`${s.pnav} ${s.right}`}
        to="/$lang/freelance/$slug/"
        params={{ lang, slug: next.slug }}
      >
        <span className="meta muted">{t.nextProject}</span>
        <span className={s.t}>{tx(next.title)}</span>
      </Link>
    </nav>
  );
}
