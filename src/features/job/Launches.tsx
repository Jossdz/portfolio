import { SectionLabel } from "../../components/ui/SectionLabel";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./Launches.module.css";

/** Live sites shipped during the role. */
export function Launches({ items }: { items: { name: string; url: string }[] }) {
  const { t } = usePrefs();
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <SectionLabel left={t.launches} right={t.launchesHint} />
      <ul className={s.list}>
        {items.map((l) => (
          <li key={l.url}>
            <a href={l.url} target="_blank" rel="noopener" className={s.row}>
              <span className={s.name}>{l.name}</span>
              <span className="meta muted">{new URL(l.url).host} ↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
