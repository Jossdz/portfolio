import { useNavigate } from "@tanstack/react-router";
import { createContext, use, useEffect, useState, type ReactNode } from "react";
import type { L, Lang } from "../content/types";
import { STRINGS, type Strings } from "../i18n/strings";

export type Theme = "auto" | "dark" | "light";

type Prefs = {
  /** From the URL prefix (/en/…, /es/…). */
  lang: Lang;
  theme: Theme;
  /** The theme actually showing: "auto" resolved against the OS setting. */
  mode: "dark" | "light";
  /** UI strings for the current language. */
  t: Strings;
  /** Pick the current language from bilingual content. */
  tx: (text: L) => string;
  setLang: (lang: Lang) => void;
  setTheme: (theme: Theme) => void;
};

const THEME_KEY = "jz-theme";

/** Runs before first paint (inlined in <head>) so a stored theme never flashes. */
export const THEME_BOOT_SCRIPT = `try{document.documentElement.dataset.theme=localStorage.getItem("${THEME_KEY}")||"auto"}catch(e){}`;

const readTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
};
const prefersLight = () => matchMedia("(prefers-color-scheme: light)").matches;

/** Canvas-driven effects (the headline wave) read colours from CSS; nudge them to repaint. */
const repaint = () => requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));

const PrefsContext = createContext<Prefs | null>(null);

export function PrefsProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const navigate = useNavigate();
  const [theme, setThemeState] = useState<Theme>("auto");
  const [osLight, setOsLight] = useState(false);

  useEffect(() => {
    const stored = readTheme();
    if (stored === "dark" || stored === "light") setThemeState(stored);
    setOsLight(prefersLight());
    const mq = matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      setOsLight(mq.matches);
      repaint();
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Same page, other language: swap the $lang param and keep the hash.
  const setLang = (next: Lang) => {
    void navigate({
      to: "./",
      params: (prev: Record<string, string>) => ({ ...prev, lang: next }),
      hash: (h) => h ?? "",
    });
  };
  const setTheme = (next: Theme) => {
    setThemeState(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // ponytail: private mode / storage off — the choice just won't persist.
    }
    document.documentElement.dataset.theme = next;
    repaint();
  };

  const mode = theme === "auto" ? (osLight ? "light" : "dark") : theme;
  return (
    <PrefsContext
      value={{ lang, theme, mode, t: STRINGS[lang], tx: (text) => text[lang], setLang, setTheme }}
    >
      {children}
    </PrefsContext>
  );
}

export function usePrefs() {
  const prefs = use(PrefsContext);
  if (!prefs) throw new Error("usePrefs must be used inside <PrefsProvider>");
  return prefs;
}
