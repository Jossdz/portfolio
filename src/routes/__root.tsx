// First import on purpose: tokens and utilities must precede component CSS in the single bundle.
import "../styles/global.css";
import { HeadContent, Link, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { PageShell } from "../components/layout/PageShell";
import { PrefsProvider, THEME_BOOT_SCRIPT } from "../prefs/PrefsProvider";
import chillax from "../../fonts/chillax/Chillax-Variable.subset.woff2?url";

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
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      // The LCP element on every page is set in Chillax: fetch it with the HTML, not after the CSS.
      { rel: "preload", href: chillax, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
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
