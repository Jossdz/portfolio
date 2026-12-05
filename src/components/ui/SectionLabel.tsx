import type { ReactNode } from "react";

/** The thin rule with a mono label on each end that opens most sections. */
export function SectionLabel({ left, right }: { left: ReactNode; right?: ReactNode }) {
  return (
    <div
      className="meta rule muted"
      style={{ display: "flex", justifyContent: "space-between", gap: 24, paddingTop: 14 }}
    >
      <span>{left}</span>
      {right && <span>{right}</span>}
    </div>
  );
}
