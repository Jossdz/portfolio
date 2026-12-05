import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { PageShell } from "../../../components/layout/PageShell";
import { entryById, entryYears } from "../../../content/experience";
import { CaseStudy } from "../../../features/job/CaseStudy";
import { JobHero } from "../../../features/job/JobHero";
import { JobPager } from "../../../features/job/JobPager";
import { Launches } from "../../../features/job/Launches";
import { RoleList } from "../../../features/job/RoleList";
import { usePrefs } from "../../../prefs/PrefsProvider";

export const Route = createFileRoute("/$lang/experience/$slug")({
  loader: ({ params }) => {
    const entry = entryById(params.slug);
    if (!entry?.detail) throw notFound();
    return entry;
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.organization ?? "Experience"} — Jossdz` }],
  }),
  component: JobPage,
});

function JobPage() {
  const entry = Route.useLoaderData();
  const { t, tx, lang } = usePrefs();
  return (
    <PageShell hasContact={false}>
      <Link
        to="/$lang/experience/"
        params={{ lang }}
        activeOptions={{ exact: true }}
        className="nav meta muted"
        style={{ alignSelf: "flex-start", marginTop: -24 }}
      >
        {t.backToOrbit}
      </Link>
      <JobHero entry={entry} range={entryYears(entry, t.now)} />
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
          {tx(entry.summary)}
        </p>
      </section>
      <RoleList entry={entry} />
      {entry.caseStudy && <CaseStudy study={entry.caseStudy} />}
      {entry.launches && <Launches items={entry.launches} />}
      <JobPager entry={entry} />
    </PageShell>
  );
}
