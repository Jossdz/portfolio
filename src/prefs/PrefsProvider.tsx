import { createContext, use, useEffect, useState, type ReactNode } from "react";
import { STRINGS, type Lang, type Strings } from "../i18n/strings";

export type Theme = "auto" | "dark" | "light";

type Prefs = {
  lang: Lang;
  theme: Theme;
  /** The theme actually showing: "auto" resolved against the OS setting. */
  mode: "dark" | "light";
  t: Strings;
  setLang: (lang: Lang) => void;
  setTheme: (theme: Theme) => void;
};

const THEME_KEY = "jz-theme";
const LANG_KEY = "jz-lang";

/** Runs before first paint (inlined in <head>) so a stored theme never flashes. */
export const THEME_BOOT_SCRIPT = `try{document.documentElement.dataset.theme=localStorage.getItem("${THEME_KEY}")||"auto"}catch(e){}`;

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ponytail: private mode / storage off — the choice just won't persist.
  }
};
const prefersLight = () => matchMedia("(prefers-color-scheme: light)").matches;

/** Canvas-driven effects (the headline wave) read colours from CSS; nudge them to repaint. */
const repaint = () => requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));

const PrefsContext = createContext<Prefs | null>(null);

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("auto");
  const [osLight, setOsLight] = useState(false);

  useEffect(() => {
    const storedLang = read(LANG_KEY);
    if (storedLang === "en" || storedLang === "es") setLangState(storedLang);
    const storedTheme = read(THEME_KEY);
    if (storedTheme === "dark" || storedTheme === "light") setThemeState(storedTheme);
    setOsLight(prefersLight());
    const mq = matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      setOsLight(mq.matches);
      repaint();
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    write(LANG_KEY, next);
    repaint();
  };
  const setTheme = (next: Theme) => {
    setThemeState(next);
    write(THEME_KEY, next);
    document.documentElement.dataset.theme = next;
    repaint();
  };

  const mode = theme === "auto" ? (osLight ? "light" : "dark") : theme;
  return (
    <PrefsContext value={{ lang, theme, mode, t: STRINGS[lang], setLang, setTheme }}>
      {children}
    </PrefsContext>
  );
}

export function usePrefs() {
  const prefs = use(PrefsContext);
  if (!prefs) throw new Error("usePrefs must be used inside <PrefsProvider>");
  return prefs;
}
