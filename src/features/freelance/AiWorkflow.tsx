import type { L } from "../../content/types";
import { usePrefs } from "../../prefs/PrefsProvider";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/;

/** How the client projects were built with AI, label left, text right. */
export function AiWorkflow({ workflow }: { workflow: L }) {
  const { t, tx } = usePrefs();
  // Splitting on two capture groups yields text, label, href, text, label, href, …, text.
  const parts = tx(workflow).split(LINK);
  return (
    <section className="g12" style={{ rowGap: 24 }}>
      <h2 className="meta muted" style={{ gridColumn: "1 / 4", margin: 0 }}>
        {t.aiWorkflow}
      </h2>
      <p
        style={{
          gridColumn: "4 / 12",
          margin: 0,
          fontSize: "clamp(1.4rem, 2.4vw, 2rem)",
          lineHeight: 1.35,
          letterSpacing: "-0.015em",
          fontWeight: 300,
        }}
      >
        {parts.map((part, i) =>
          i % 3 === 0 ? (
            part
          ) : i % 3 === 1 ? (
            <a key={part} href={parts[i + 1]} target="_blank" rel="noopener">
              {part}
            </a>
          ) : null,
        )}
      </p>
    </section>
  );
}
