import type { Lang } from "../../../i18n/strings";
import { usePrefs, type Theme } from "../../../prefs/PrefsProvider";
import s from "./PrefsOptions.module.css";

const LANGS: { id: Lang; long: string; short: string }[] = [
  { id: "en", long: "English", short: "EN" },
  { id: "es", long: "Español", short: "ES" },
];
const THEMES: Theme[] = ["auto", "dark", "light"];

/**
 * Language and theme toggles. `list` stacks them under headings (header dropdown); `segmented`
 * shows two button groups (mobile menu).
 */
export function PrefsOptions({ variant }: { variant: "list" | "segmented" }) {
  const { t, lang, theme, setLang, setTheme } = usePrefs();
  const segmented = variant === "segmented";

  const langButtons = LANGS.map((l) => (
    <button
      key={l.id}
      type="button"
      className={s.opt}
      aria-pressed={lang === l.id}
      onClick={() => setLang(l.id)}
    >
      {segmented ? l.short : l.long}
    </button>
  ));
  const themeButtons = THEMES.map((id) => (
    <button
      key={id}
      type="button"
      className={s.opt}
      aria-pressed={theme === id}
      onClick={() => setTheme(id)}
    >
      {t[id]}
    </button>
  ));

  if (segmented) {
    return (
      <div className={`meta ${s.segRow}`}>
        <div className={s.seg} role="group" aria-label={t.language}>
          {langButtons}
        </div>
        <div className={s.seg} role="group" aria-label={t.theme}>
          {themeButtons}
        </div>
      </div>
    );
  }
  return (
    <>
      <span className={s.heading}>{t.language}</span>
      {langButtons}
      <span className={s.sep} />
      <span className={s.heading}>{t.theme}</span>
      {themeButtons}
    </>
  );
}
