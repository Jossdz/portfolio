import { SectionLabel } from "../../components/ui/SectionLabel";
import { rolesOf, type Entry } from "../../content/experience";
import { usePrefs } from "../../prefs/PrefsProvider";
import { RoleItem } from "./RoleItem";
import s from "./RoleList.module.css";

export function RoleList({ entry }: { entry: Entry }) {
  const { t, tx } = usePrefs();
  const roles = rolesOf(entry);
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <SectionLabel left={t.roles} right={t.rolesCount(roles.length)} />
      <div className={s.rail}>
        <div aria-hidden="true" />
        <div>
          {roles.map((role, i) => (
            <RoleItem
              key={role.start}
              role={role}
              index={i}
              count={roles.length}
              where={entry.location ? tx(entry.location) : ""}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
