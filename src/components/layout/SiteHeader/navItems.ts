import type { Strings } from "../../../i18n/strings";

export type NavItem = {
  label: keyof Strings;
  to: "/" | "/experience" | "/projects" | "/talks";
  exact?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "home", to: "/", exact: true },
  { label: "experience", to: "/experience" },
  { label: "projects", to: "/projects" },
  { label: "talks", to: "/talks" },
];
