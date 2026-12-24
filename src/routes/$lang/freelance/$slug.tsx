import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { PageShell } from "../../../components/layout/PageShell";
import { ContactCta } from "../../../components/ui/ContactCta";
import { PageIntro } from "../../../components/ui/PageIntro";
import { projectBySlug } from "../../../content/freelance";
import { PROJECT_MAILTO } from "../../../content/profile";
import { AiWorkflow } from "../../../features/freelance/AiWorkflow";
import { FeatureList } from "../../../features/freelance/FeatureList";
import { OwnershipList } from "../../../features/freelance/OwnershipList";
import { ProjectFacts } from "../../../features/freelance/ProjectFacts";
import { ProjectNotes } from "../../../features/freelance/ProjectNotes";
import { ProjectOverview } from "../../../features/freelance/ProjectOverview";
import { ProjectPager } from "../../../features/freelance/ProjectPager";
import { pageHead } from "../../../lib/pageHead";
import { usePrefs } from "../../../prefs/PrefsProvider";

export const Route = createFileRoute("/$lang/freelance/$slug")({
  loader: ({ params }) => {
    const project = projectBySlug(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData, params }) =>
    pageHead(params.lang, (t, lang) => ({
      title: loaderData?.title[lang] ?? t.freelance,
      description: loaderData?.overview[lang],
      path: loaderData && `freelance/${loaderData.slug}/`,
    })),
  component: ProjectPage,
});

function ProjectPage() {
  const project = Route.useLoaderData();
  const { t, tx, lang } = usePrefs();
  const title = tx(project.title);
  return (
    <PageShell>
      <PageIntro
        meta={[
          <Link
            key="back"
            to="/$lang/freelance/"
            params={{ lang }}
            className="nav"
            style={{ padding: 0 }}
          >
            {t.allFreelance}
          </Link>,
          tx(project.subtitle),
          project.technologies[0],
        ]}
        image={`/images/projects/${project.slug}.webp`}
        lines={title.split(" ")}
        rest={project.rest}
        size="project"
      />
      <ProjectFacts project={project} />
      <ProjectOverview project={project} />
      <OwnershipList items={project.ownership} />
      <FeatureList decisions={project.decisions} />
      {project.aiWorkflow && <AiWorkflow workflow={project.aiWorkflow} />}
      <ProjectNotes project={project} />
      <ProjectPager project={project} />
      <ContactCta question={t.buildCta} mail={{ href: PROJECT_MAILTO, label: t.emailProject }} />
    </PageShell>
  );
}
