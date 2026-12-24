import handler, { createServerEntry } from "@tanstack/react-start/server-entry";
import { agentFile, isHome } from "./lib/agentFiles";
import { SITE_URL } from "./lib/site";

export default createServerEntry({
  async fetch(request, opts) {
    const page = agentFile(request) ?? (await handler.fetch(request, opts));
    const { host, pathname } = new URL(request.url);
    const response = new Response(page.body, page);
    // The home URL answers in HTML or Markdown depending on Accept.
    if (isHome(pathname)) response.headers.append("vary", "Accept");
    // Previews and workers.dev copies must not compete with the real domain.
    if (host !== new URL(SITE_URL).host) response.headers.set("x-robots-tag", "noindex");
    return response;
  },
});
