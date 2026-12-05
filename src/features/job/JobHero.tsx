import { WaveHeading } from "../../components/ui/WaveHeading";
import type { Job } from "../../content/jobs";
import { LogoStage } from "./LogoStage";

export function JobHero({ job }: { job: Job }) {
  return (
    <section style={{ marginTop: -60 }}>
      <div
        className="meta muted"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 24,
          marginBottom: 20,
        }}
      >
        <span>Experience · {job.n}</span>
        <span style={{ textAlign: "center" }}>{job.where}</span>
        <span style={{ textAlign: "right" }}>{job.range}</span>
      </div>
      <LogoStage company={job.co} />
      <WaveHeading key={job.slug} lines={[job.co]} rest={job.rest} size="job" />
    </section>
  );
}
