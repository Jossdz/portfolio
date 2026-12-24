import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../../components/layout/PageShell";
import { ContactCta } from "../../components/ui/ContactCta";
import { PageIntro } from "../../components/ui/PageIntro";
import { TALKS, TALKS_INTRO } from "../../content/talks";
import { TalkSchedule } from "../../features/talks/TalkSchedule";
import { TalksIntro } from "../../features/talks/TalksIntro";
import { pageHead } from "../../lib/pageHead";
import { usePrefs } from "../../prefs/PrefsProvider";

export const Route = createFileRoute("/$lang/talks")({
  head: ({ params }) =>
    pageHead(params.lang, (t, lang) => ({
      title: t.talks,
      description: TALKS_INTRO[lang],
      path: "talks/",
    })),
  component: Talks,
});

function Talks() {
  const { t } = usePrefs();
  return (
    <PageShell>
      <PageIntro
        meta={[t.talksTagline(TALKS.length), null, "2018 → 2026"]}
        image="/images/photos/intro-talks.webp"
        lines={[t.talks]}
        rest={2}
      />
      <TalksIntro />
      <TalkSchedule />
      <ContactCta question={t.talksCta} />
    </PageShell>
  );
}
