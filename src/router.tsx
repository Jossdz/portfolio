import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  // Paths follow the content spec: /en/, /en/experience/, …
  return createRouter({ routeTree, scrollRestoration: true, trailingSlash: "always" });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
