import handler, { createServerEntry } from "@tanstack/react-start/server-entry";
import { agentFile, isHome } from "./lib/agentFiles";

export default createServerEntry({
  async fetch(request, opts) {
    const page = agentFile(request) ?? (await handler.fetch(request, opts));
    const { pathname } = new URL(request.url);
    const response = new Response(page.body, page);
    // The home URL answers in HTML or Markdown depending on Accept.
    if (isHome(pathname)) response.headers.append("vary", "Accept");
    return response;
  },
});
