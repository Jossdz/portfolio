import { Link } from "@tanstack/react-router";
import { usePrefs } from "../../../prefs/PrefsProvider";
import { MobileMenu } from "./MobileMenu";
import { NAV_ITEMS } from "./navItems";
import { PrefsMenu } from "./PrefsMenu";
import s from "./SiteHeader.module.css";

export function SiteHeader({ hasContact }: { hasContact: boolean }) {
  const { t, lang } = usePrefs();
  return (
    <header className={`meta ${s.head}`}>
      <Link to="/$lang/" params={{ lang }} className={s.logo}>
        Jossdz
      </Link>
      <div className={s.right}>
        <nav aria-label={t.primaryNav} className={s.primary}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              params={{ lang }}
              className="nav"
              activeOptions={{ exact: item.exact }}
            >
              {t[item.label]}
            </Link>
          ))}
          {hasContact && (
            <a className="nav" href="#contact">
              {t.contact}
            </a>
          )}
        </nav>
        <PrefsMenu />
      </div>
      <MobileMenu hasContact={hasContact} />
    </header>
  );
}
