import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/layout/PageShell";
import { ContactCta } from "../components/ui/ContactCta";
import { PageIntro } from "../components/ui/PageIntro";
import { TALKS } from "../content/talks";
import { TalkSchedule } from "../features/talks/TalkSchedule";
import { usePrefs } from "../prefs/PrefsProvider";

export const Route = createFileRoute("/talks")({
  head: () => ({ meta: [{ title: "Talks — Jossdz" }] }),
  component: Talks,
});

function Talks() {
  const { t } = usePrefs();
  return (
    <PageShell>
      <PageIntro
        meta={["Chapter 03 · Talks", `${TALKS.length} talks & workshops`, "2018 → 2026"]}
        image="On stage · 21:9 · monochrome"
        lines={[t.talks]}
        rest={2}
      />
      <TalkSchedule />
      <ContactCta lead="Planning a meetup, bootcamp or" bold="workshop" />
    </PageShell>
  );
}
