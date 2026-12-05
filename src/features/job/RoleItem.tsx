import type { Role } from "../../content/jobs";
import s from "./RoleList.module.css";

type Props = { role: Role; index: number; count: number; where: string };

/**
 * One role as a native exclusive accordion (`<details name>`); the newest opens first.
 * A rail segment on the left lights up with the role's years when open.
 */
export function RoleItem({ role, index, count, where }: Props) {
  const newest = index === 0;
  return (
    <details className={s.role} name="roles" open={newest}>
      <summary className={s.summary}>
        <span aria-hidden="true" className={s.seg} />
        <span aria-hidden="true" className={`meta ${s.segYr}`}>
          {role.years}
        </span>
        <span style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <span className="meta muted">
            {role.lead} · Role {count - index} of {count}
          </span>
          <span
            className={s.title}
            style={{
              fontVariationSettings: `'wght' ${newest ? 700 : 300}`,
              fontWeight: newest ? 700 : 300,
            }}
          >
            {role.title}
          </span>
        </span>
        <span className={`meta ${s.facts}`}>
          <span className="muted">Years</span>
          <span>{role.years}</span>
          <span className="muted">Time</span>
          <span>{role.time}</span>
          <span className="muted">Where</span>
          <span>{where}</span>
          <span className={s.toggle}>
            <span className={s.sOpen}>Open +</span>
            <span className={s.sClose}>Close −</span>
          </span>
        </span>
      </summary>
      <div className={s.body}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <p className={s.summaryText}>{role.summary}</p>
          <ul className={s.bullets}>
            {role.bullets.map((b) => (
              <li key={b}>
                <span aria-hidden="true">—</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
        {role.tools && (
          <div className={s.tools}>
            <span className="meta muted">Tools in this role</span>
            <span style={{ fontSize: 18, lineHeight: 1.5, fontWeight: 300 }}>{role.tools}</span>
          </div>
        )}
      </div>
    </details>
  );
}
