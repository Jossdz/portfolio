import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../../../components/layout/PageShell";
import { ContactCta } from "../../../components/ui/ContactCta";
import { PageIntro } from "../../../components/ui/PageIntro";
import { ExperienceExplorer } from "../../../features/experience/ExperienceExplorer";
import { pageHead } from "../../../lib/pageHead";
import { usePrefs } from "../../../prefs/PrefsProvider";

export const Route = createFileRoute("/$lang/experience/")({
  head: ({ params }) =>
    pageHead(params.lang, (t) => ({ title: t.experience, description: t.experienceDoor })),
  component: Experience,
});

function Experience() {
  const { t } = usePrefs();
  return (
    <PageShell>
      <PageIntro
        meta={[t.chapter(1, t.experience), t.expTagline, "2018 → 2026"]}
        image="/images/photos/intro-experience.webp"
        lines={[t.experience]}
        rest={7}
      />
      <ExperienceExplorer />
      <ContactCta question={t.expCta} />
    </PageShell>
  );
}
