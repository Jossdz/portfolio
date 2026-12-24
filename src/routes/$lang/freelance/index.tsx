import { AI_WORKFLOW, FREELANCE_INTRO } from "../../../content/freelance";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../../../components/layout/PageShell";
import { ContactCta } from "../../../components/ui/ContactCta";
import { PageIntro } from "../../../components/ui/PageIntro";
import { PROJECT_MAILTO } from "../../../content/profile";
import { AiWorkflow } from "../../../features/freelance/AiWorkflow";
import { FreelanceIntro } from "../../../features/freelance/FreelanceIntro";
import { FreelanceToolkit } from "../../../features/freelance/FreelanceToolkit";
import { ProjectViewer } from "../../../features/freelance/ProjectViewer";
import { pageHead } from "../../../lib/pageHead";
import { usePrefs } from "../../../prefs/PrefsProvider";

export const Route = createFileRoute("/$lang/freelance/")({
  head: ({ params }) =>
    pageHead(params.lang, (t, lang) => ({
      title: t.freelance,
      description: FREELANCE_INTRO[lang],
      path: "freelance/",
    })),
  component: Freelance,
});

function Freelance() {
  const { t } = usePrefs();
  return (
    <PageShell>
      <PageIntro
        meta={[t.freelanceTagline, null, `2026 → ${t.now}`]}
        image="/images/photos/intro-freelance.webp"
        lines={[t.freelance]}
        rest={5}
      />
      <FreelanceIntro />
      <ProjectViewer />
      <AiWorkflow workflow={AI_WORKFLOW} />
      <FreelanceToolkit />
      <ContactCta question={t.buildCta} mail={{ href: PROJECT_MAILTO, label: t.emailProject }} />
    </PageShell>
  );
}
