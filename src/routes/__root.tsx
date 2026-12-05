import { HeadContent, Link, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { PageShell } from "../components/layout/PageShell";
import { PrefsProvider, THEME_BOOT_SCRIPT } from "../prefs/PrefsProvider";
import css from "../styles/global.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Jossdz — Jose Carlos Correa" },
      {
        name: "description",
        content:
          "Senior frontend engineer building web systems for millions. React, TypeScript, Node.js.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@100..900&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
      { rel: "stylesheet", href: css },
    ],
  }),
  component: RootDocument,
  notFoundComponent: NotFound,
});

function RootDocument() {
  return (
    // The boot script sets data-theme before hydration, so React must not fight it.
    <html lang="en" data-theme="auto" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        <PrefsProvider>
          <Outlet />
        </PrefsProvider>
        <Scripts />
      </body>
    </html>
  );
}

function NotFound() {
  return (
    <PageShell hasContact={false}>
      <section style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <span className="meta muted">404</span>
        <h1
          style={{
            margin: 0,
            fontSize: "clamp(3rem, 8vw, 8rem)",
            lineHeight: 0.9,
            fontWeight: 300,
          }}
        >
          Lost in orbit.
        </h1>
        <Link to="/" className="nav meta" style={{ alignSelf: "flex-start" }}>
          ← Back home
        </Link>
      </section>
    </PageShell>
  );
}
