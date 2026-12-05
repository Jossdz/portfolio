import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../../components/layout/PageShell";
import { ContactCta } from "../../components/ui/ContactCta";
import { PageIntro } from "../../components/ui/PageIntro";
import { FreelanceToolkit } from "../../features/projects/FreelanceToolkit";
import { ProjectViewer } from "../../features/projects/ProjectViewer";
import { usePrefs } from "../../prefs/PrefsProvider";

export const Route = createFileRoute("/projects/")({
  head: () => ({ meta: [{ title: "Projects — Jossdz" }] }),
  component: Projects,
});

function Projects() {
  const { t } = usePrefs();
  return (
    <PageShell>
      <PageIntro
        meta={["Chapter 02 · Projects", "Freelance work", "2017 → now"]}
        image="Studio or product still · 21:9 · monochrome"
        lines={[t.projects]}
        rest={5}
      />
      <ProjectViewer />
      <FreelanceToolkit />
      <ContactCta lead="Have something to" bold="build" />
    </PageShell>
  );
}
