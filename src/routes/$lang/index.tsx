import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../../components/layout/PageShell";
import { PROFILE } from "../../content/profile";
import { isLang } from "../../content/types";
import { pageHead } from "../../lib/pageHead";
import { personSchema } from "../../lib/personSchema";
import { AboutSection } from "../../features/home/AboutSection";
import { EnterGrid } from "../../features/home/EnterGrid";
import { IndexSection } from "../../features/home/IndexSection";
import { IntroHero } from "../../features/home/IntroHero";
import { SelectedWork } from "../../features/home/SelectedWork";
import { StatementReel } from "../../features/home/StatementReel";
import { TechStack } from "../../features/home/TechStack";

export const Route = createFileRoute("/$lang/")({
  head: ({ params }) => ({
    ...pageHead(params.lang, (_, lang) => ({ title: PROFILE.shortTitle[lang], path: "" })),
    scripts: isLang(params.lang)
      ? [{ type: "application/ld+json", children: JSON.stringify(personSchema(params.lang)) }]
      : [],
  }),
  component: Home,
});

function Home() {
  return (
    <PageShell before={<IntroHero />} overlap>
      <IndexSection />
      <AboutSection />
      <SelectedWork />
      <TechStack />
      <EnterGrid />
      <StatementReel />
    </PageShell>
  );
}
