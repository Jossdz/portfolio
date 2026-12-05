import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/layout/PageShell";
import { AboutSection } from "../features/home/AboutSection";
import { EnterGrid } from "../features/home/EnterGrid";
import { IndexSection } from "../features/home/IndexSection";
import { IntroHero } from "../features/home/IntroHero";
import { StatementReel } from "../features/home/StatementReel";
import { TechStack } from "../features/home/TechStack";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <PageShell before={<IntroHero />} overlap>
      <IndexSection />
      <AboutSection />
      <TechStack />
      <EnterGrid />
      <StatementReel />
    </PageShell>
  );
}
