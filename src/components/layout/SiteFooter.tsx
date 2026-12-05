import { MAILTO, PROFILE } from "../../content/profile";
import { usePrefs } from "../../prefs/PrefsProvider";

export function SiteFooter({ showEmail }: { showEmail: boolean }) {
  const { tx } = usePrefs();
  return (
    <footer
      className="meta rule muted"
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: "16px 32px",
        paddingTop: 8,
      }}
    >
      <span style={{ padding: "14px 0" }}>© 2026 {PROFILE.displayName}</span>
      {showEmail ? (
        <a className="nav" href={tx(MAILTO)}>
          {PROFILE.email}
        </a>
      ) : (
        <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
          <a className="nav" href={PROFILE.links.github} target="_blank" rel="noopener">
            GitHub ↗
          </a>
          <a className="nav" href={PROFILE.links.linkedin} target="_blank" rel="noopener">
            LinkedIn ↗
          </a>
          <a className="nav" href={PROFILE.links.x} target="_blank" rel="noopener">
            X ↗
          </a>
        </div>
      )}
    </footer>
  );
}
