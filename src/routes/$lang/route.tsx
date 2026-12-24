import { Outlet, createFileRoute, notFound } from "@tanstack/react-router";
import { PROFILE } from "../../content/profile";
import { isLang } from "../../content/types";

export const Route = createFileRoute("/$lang")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  head: ({ params }) => ({
    meta: [
      {
        name: "description",
        content: PROFILE.description[isLang(params.lang) ? params.lang : "en"],
      },
    ],
  }),
  component: Outlet,
});
