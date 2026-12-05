import { createFileRoute, redirect } from "@tanstack/react-router";

// ponytail: always English at the bare root; add Accept-Language detection if Spanish traffic warrants it.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/$lang/", params: { lang: "en" } });
  },
});
