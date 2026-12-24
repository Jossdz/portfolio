import type { Role } from "../../content/experience";
import { formatRange, monthsBetween } from "../../lib/dates";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./RoleList.module.css";

type Props = { role: Role; index: number; count: number; where: string };

/**
 * One role as a native exclusive accordion (`<details name>`); the newest opens first.
 * A rail segment on the left lights up with the role's dates when open.
 */
export function RoleItem({ role, index, count, where }: Props) {
  const { t, tx, lang } = usePrefs();
  const newest = index === 0;
  const dates = formatRange(role.start, role.end, lang, t.present);
  return (
    <details className={s.role} name="roles" open={newest}>
      <summary className={s.summary}>
        <span aria-hidden="true" className={s.seg} />
        <span aria-hidden="true" className={`meta ${s.segYr}`}>
          {dates}
        </span>
        <span style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <span className="meta muted">{t.roleOf(count - index, count)}</span>
          <span
            className={s.title}
            style={{
              fontVariationSettings: `'wght' ${newest ? 700 : 300}`,
              fontWeight: newest ? 700 : 300,
            }}
          >
            {tx(role.title)}
          </span>
        </span>
        <span className={`meta ${s.facts}`}>
          <span className="muted">{t.years}</span>
          <span>{dates}</span>
          {/* A single bare year ("2019") says nothing about how long it lasted. */}
          {(role.start !== role.end || role.start.includes("-")) && (
            <>
              <span className="muted">{t.time}</span>
              <span>{t.duration(monthsBetween(role.start, role.end))}</span>
            </>
          )}
          <span className="muted">{t.where}</span>
          <span>{where}</span>
          <span className={s.toggle}>
            <span className={s.sOpen}>{t.openRole}</span>
            <span className={s.sClose}>{t.closeRole}</span>
          </span>
        </span>
      </summary>
      <div className={s.body}>
        <ul className={s.bullets}>
          {role.highlights.map((h) => (
            <li key={h.en}>
              <span aria-hidden="true">—</span>
              <span>{tx(h)}</span>
            </li>
          ))}
          {role.link && (
            <li>
              <span aria-hidden="true">—</span>
              <span>
                <a
                  href={role.link.href}
                  target="_blank"
                  rel="noopener"
                  style={{ textDecoration: "underline" }}
                >
                  {tx(role.link.label)} ↗
                </a>
              </span>
            </li>
          )}
        </ul>
      </div>
    </details>
  );
}
