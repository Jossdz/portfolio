import { useEffect, useRef } from "react";
import { usePrefs } from "../../../prefs/PrefsProvider";
import { PrefsOptions } from "./PrefsOptions";
import s from "./PrefsMenu.module.css";

/** Header dropdown: "EN / ●". Closes on outside click or Escape. */
export function PrefsMenu() {
  const { t, lang, mode } = usePrefs();
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const d = ref.current;
      if (d?.open && !d.contains(e.target as Node)) d.open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      const d = ref.current;
      if (e.key !== "Escape" || !d?.open) return;
      d.open = false;
      d.querySelector("summary")?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details ref={ref} className={s.prefs}>
      <summary className={`meta ${s.summary}`} aria-label={`${t.language} / ${t.theme}`}>
        <span>{lang.toUpperCase()}</span>
        <span aria-hidden="true" style={{ opacity: 0.5 }}>
          /
        </span>
        <span aria-hidden="true">{mode === "light" ? "○" : "●"}</span>
        <span className={s.chev} aria-hidden="true">
          ▾
        </span>
      </summary>
      <div className={`meta ${s.panel}`}>
        <PrefsOptions variant="list" />
      </div>
    </details>
  );
}
