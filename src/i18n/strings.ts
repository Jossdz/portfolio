export type Lang = "en" | "es";

export const STRINGS = {
  en: {
    home: "Home",
    experience: "Experience",
    projects: "Projects",
    talks: "Talks",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    touch: "Get in touch",
    language: "Language",
    theme: "Theme",
    auto: "Auto",
    dark: "Dark",
    light: "Light",
    headline: "Building web systems for millions.",
  },
  es: {
    home: "Inicio",
    experience: "Experiencia",
    projects: "Proyectos",
    talks: "Charlas",
    contact: "Contacto",
    menu: "Menú",
    close: "Cerrar",
    touch: "Escríbeme",
    language: "Idioma",
    theme: "Tema",
    auto: "Auto",
    dark: "Oscuro",
    light: "Claro",
    headline: "Construyendo sistemas web para millones.",
  },
} satisfies Record<Lang, Record<string, string>>;

export type Strings = (typeof STRINGS)["en"];
