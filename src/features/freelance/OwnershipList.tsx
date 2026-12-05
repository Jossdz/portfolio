import type { L } from "../../content/types";
import { usePrefs } from "../../prefs/PrefsProvider";

/** "What I owned": short labels, label column left. */
export function OwnershipList({ items }: { items: L[] }) {
  const { t, tx } = usePrefs();
  return (
    <section className="g12" style={{ rowGap: 24 }}>
      <span className="meta muted" style={{ gridColumn: "1 / 4" }}>
        {t.whatIOwned}
      </span>
      <ul
        style={{
          gridColumn: "4 / 13",
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "flex",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        {items.map((item) => (
          <li
            key={item.en}
            style={{ padding: "9px 14px", border: "1px solid rgb(var(--lr) / 0.22)", fontSize: 17 }}
          >
            {tx(item)}
          </li>
        ))}
      </ul>
    </section>
  );
}
