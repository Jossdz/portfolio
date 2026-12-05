import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { PageShell } from "../../components/layout/PageShell";
import { jobBySlug } from "../../content/jobs";
import { Achievements } from "../../features/job/Achievements";
import { Highlights } from "../../features/job/Highlights";
import { JobHero } from "../../features/job/JobHero";
import { JobPager } from "../../features/job/JobPager";
import { JobStack } from "../../features/job/JobStack";
import { RoleList } from "../../features/job/RoleList";

export const Route = createFileRoute("/experience/$slug")({
  loader: ({ params }) => {
    const job = jobBySlug(params.slug);
    if (!job) throw notFound();
    return job;
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.co ?? "Experience"} — Jossdz` }] }),
  component: JobPage,
});

function JobPage() {
  const job = Route.useLoaderData();
  return (
    <PageShell hasContact={false}>
      <Link
        to="/experience"
        activeOptions={{ exact: true }}
        className="nav meta muted"
        style={{ alignSelf: "flex-start", marginTop: -24 }}
      >
        ← Back to the orbit
      </Link>
      <JobHero job={job} />
      <section className="g12">
        <p
          style={{
            gridColumn: "7 / 13",
            margin: 0,
            fontSize: 24,
            lineHeight: 1.45,
            fontWeight: 300,
          }}
        >
          {job.desc}
        </p>
      </section>
      <RoleList job={job} />
      {job.achievements.length > 0 && <Achievements items={job.achievements} />}
      {job.highlights.length > 0 && <Highlights items={job.highlights} />}
      {job.stack.length > 0 && <JobStack tools={job.stack} />}
      <JobPager job={job} />
    </PageShell>
  );
}
