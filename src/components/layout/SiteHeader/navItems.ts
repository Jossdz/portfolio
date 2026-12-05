import type { Strings } from "../../../i18n/strings";

export type NavItem = {
  label: "home" | "experience" | "freelance" | "talks";
  to: "/$lang/" | "/$lang/experience/" | "/$lang/freelance/" | "/$lang/talks/";
  exact?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "home", to: "/$lang/", exact: true },
  { label: "experience", to: "/$lang/experience/" },
  { label: "freelance", to: "/$lang/freelance/" },
  { label: "talks", to: "/$lang/talks/" },
];

export type { Strings };
