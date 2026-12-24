import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Alchemy from "alchemy";
import * as Effect from "effect/Effect";

export class Website extends Cloudflare.Website.Vite<Website>()(
  "Website",
  Effect.gen(function* () {
    // Only prod owns the real domain; previews stay on workers.dev.
    if ((yield* Alchemy.Stage) !== "prod") return {};
    return { domain: { name: "jossdz.com", redirects: ["www.jossdz.com"] } };
  }),
) {}

export default Alchemy.Stack(
  "jossdz",
  {
    providers: Cloudflare.providers(),
    state: Cloudflare.state(),
  },
  Effect.gen(function* () {
    const website = yield* Website;
    return { url: website.url.as<string>() };
  }),
);
