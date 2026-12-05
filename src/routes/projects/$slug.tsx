import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { PageShell } from "../../components/layout/PageShell";
import { ContactCta } from "../../components/ui/ContactCta";
import { PageIntro } from "../../components/ui/PageIntro";
import { projectBySlug } from "../../content/projects";
import { FeatureList } from "../../features/projects/FeatureList";
import { ProjectFacts } from "../../features/projects/ProjectFacts";
import { ProjectNotes } from "../../features/projects/ProjectNotes";
import { ProjectOverview } from "../../features/projects/ProjectOverview";
import { ProjectPager } from "../../features/projects/ProjectPager";
import { ProjectScreens } from "../../features/projects/ProjectScreens";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projectBySlug(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.title ?? "Project"} — Jossdz` }] }),
  component: ProjectPage,
});

function ProjectPage() {
  const project = Route.useLoaderData();
  return (
    <PageShell>
      <PageIntro
        meta={[
          <Link key="back" to="/projects" className="nav" style={{ padding: 0 }}>
            ← All projects
          </Link>,
          "Freelance project",
          project.year,
        ]}
        image={`${project.title} · key visual · 21:9`}
        lines={project.title.split(" ")}
        rest={project.rest ?? 0}
        size="project"
      />
      <ProjectFacts project={project} />
      <ProjectOverview project={project} />
      <FeatureList features={project.features} />
      <ProjectScreens />
      <ProjectNotes project={project} />
      <ProjectPager project={project} />
      <ContactCta lead="Have something to" bold="build" />
    </PageShell>
  );
}
