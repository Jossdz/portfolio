import { SectionLabel } from "../../components/ui/SectionLabel";
import type { Job } from "../../content/jobs";
import { RoleItem } from "./RoleItem";
import s from "./RoleList.module.css";

export function RoleList({ job }: { job: Job }) {
  const n = job.roles.length;
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <SectionLabel left="Roles" right={`${n} ${n > 1 ? "roles" : "role"} · newest first`} />
      <div className={s.rail}>
        <div aria-hidden="true" />
        <div>
          {job.roles.map((role, i) => (
            <RoleItem key={role.title} role={role} index={i} count={n} where={job.where} />
          ))}
        </div>
      </div>
    </section>
  );
}
