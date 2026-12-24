// First import on purpose: tokens and utilities must precede component CSS in the single bundle.
import "../styles/global.css";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  useParams,
} from "@tanstack/react-router";
import { PageShell } from "../components/layout/PageShell";
import { PROFILE } from "../content/profile";
import { isLang } from "../content/types";
import { PrefsProvider, THEME_BOOT_SCRIPT, usePrefs } from "../prefs/PrefsProvider";
import chillax from "../../fonts/chillax/Chillax-Variable.subset.woff2?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${PROFILE.displayName} | ${PROFILE.shortTitle.en}` },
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
  const { lang } = useParams({ strict: false });
  const current = isLang(lang) ? lang : "en";
  return (
    // The boot script sets data-theme before hydration, so React must not fight it.
    <html lang={current} data-theme="auto" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        <PrefsProvider lang={current}>
          <Outlet />
        </PrefsProvider>
        <Scripts />
      </body>
    </html>
  );
}

function NotFound() {
  const { t, lang } = usePrefs();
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
          {t.notFound}
        </h1>
        <Link
          to="/$lang/"
          params={{ lang }}
          className="nav meta"
          style={{ alignSelf: "flex-start" }}
        >
          {t.backHome}
        </Link>
      </section>
    </PageShell>
  );
}
