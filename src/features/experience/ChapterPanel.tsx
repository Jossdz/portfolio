import { forwardRef } from "react";
import { ButtonLink, RouteButton } from "../../components/ui/ButtonLink";
import { rolesOf, type Entry } from "../../content/experience";
import { formatRange } from "../../lib/dates";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./ChapterPanel.module.css";

type Props = { entry: Entry; range: string };

/** Summary of the chosen chapter, linking to its full story, its project list or its external page. */
export const ChapterPanel = forwardRef<HTMLElement, Props>(function ChapterPanel(
  { entry, range },
  ref,
) {
  const { t, tx, lang } = usePrefs();
  const roles = rolesOf(entry);
  const action = entry.action;
  return (
    <article ref={ref} aria-live="polite" className={s.panel}>
      <div className={`meta muted ${s.head}`}>
        <span>{t.nowViewing}</span>
        <span>
          {range}
          {entry.location && ` · ${tx(entry.location)}`}
        </span>
      </div>
      <h2 className={s.title}>{entry.organization}</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <span className="meta muted">{t.rolesCount(roles.length)}</span>
        <ol className={s.roles}>
          {roles.map((r) => (
            <li key={r.start} className={s.role}>
              {tx(r.title)}{" "}
              <span className="meta muted" style={{ fontSize: 11 }}>
                {formatRange(r.start, r.end, lang, t.present)}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <p className={s.about}>{tx(entry.summary)}</p>
      {entry.detail ? (
        <RouteButton
          to="/$lang/experience/$slug/"
          params={{ lang, slug: entry.id }}
          className={s.open}
        >
          {t.openStory}
        </RouteButton>
      ) : action && "href" in action ? (
        <ButtonLink href={action.href} className={s.open}>
          {tx(action.label)}
        </ButtonLink>
      ) : action ? (
        <RouteButton to={action.to} params={{ lang }} className={s.open}>
          {tx(action.label)}
        </RouteButton>
      ) : null}
    </article>
  );
});
