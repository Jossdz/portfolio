import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../../components/layout/PageShell";
import { ContactCta } from "../../components/ui/ContactCta";
import { PageIntro } from "../../components/ui/PageIntro";
import { ExperienceExplorer } from "../../features/experience/ExperienceExplorer";
import { usePrefs } from "../../prefs/PrefsProvider";

export const Route = createFileRoute("/experience/")({
  head: () => ({ meta: [{ title: "Experience — Jossdz" }] }),
  component: Experience,
});

function Experience() {
  const { t } = usePrefs();
  return (
    <PageShell>
      <PageIntro
        meta={["Chapter 01 · Experience", "Five roles, one orbit", "2017 → 2026"]}
        image="Portrait or workspace · 21:9 · monochrome"
        lines={[t.experience]}
        rest={7}
      />
      <ExperienceExplorer />
      <ContactCta lead="Looking for someone who can" bold="own the frontend" />
    </PageShell>
  );
}
