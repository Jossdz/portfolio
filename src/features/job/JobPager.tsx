import { Link } from "@tanstack/react-router";
import { CircleMark } from "../../components/ui/CircleMark";
import { DETAIL_ENTRIES, type Entry } from "../../content/experience";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./JobPager.module.css";

/** Previous / next chapter that has its own page, wrapping around (just "next" when there are only two). */
export function JobPager({ entry }: { entry: Entry }) {
  const { t, lang } = usePrefs();
  const i = DETAIL_ENTRIES.findIndex((e) => e.id === entry.id);
  const prev = DETAIL_ENTRIES[(i + DETAIL_ENTRIES.length - 1) % DETAIL_ENTRIES.length];
  const next = DETAIL_ENTRIES[(i + 1) % DETAIL_ENTRIES.length];
  return (
    <nav aria-label={t.otherExperience} className={`meta rule ${s.pager}`}>
      {prev.id !== next.id && (
        <Link className={s.pn} to="/$lang/experience/$slug/" params={{ lang, slug: prev.id }}>
          <CircleMark size={28} className="muted" />
          <span>
            <span className="muted">{t.previous}</span>
            <br />
            <span className={s.t}>{prev.organization}</span>
          </span>
        </Link>
      )}
      <Link
        className={s.pn}
        to="/$lang/experience/$slug/"
        params={{ lang, slug: next.id }}
        style={{ textAlign: "right", marginLeft: "auto" }}
      >
        <span>
          <span className="muted">{t.next}</span>
          <br />
          <span className={s.t}>{next.organization}</span>
        </span>
        <CircleMark size={28} className="muted" />
      </Link>
    </nav>
  );
}
