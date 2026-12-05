import { EMAIL, MAILTO, SOCIAL } from "../../content/site";

export function SiteFooter({ showEmail }: { showEmail: boolean }) {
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
      <span style={{ padding: "14px 0" }}>© 2026 Jose Carlos Correa</span>
      {showEmail ? (
        <a className="nav" href={MAILTO}>
          {EMAIL}
        </a>
      ) : (
        <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
          <a className="nav" href={SOCIAL.github} target="_blank" rel="noopener">
            GitHub ↗
          </a>
          <a className="nav" href={SOCIAL.linkedin} target="_blank" rel="noopener">
            LinkedIn ↗
          </a>
          <a className="nav" href={SOCIAL.x} target="_blank" rel="noopener">
            X ↗
          </a>
        </div>
      )}
    </footer>
  );
}
