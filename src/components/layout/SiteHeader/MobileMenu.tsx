import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { MAILTO, SOCIAL } from "../../../content/site";
import { usePrefs } from "../../../prefs/PrefsProvider";
import { NAV_ITEMS } from "./navItems";
import { PrefsOptions } from "./PrefsOptions";
import s from "./MobileMenu.module.css";

/** Full-screen menu for phones, built on <details> so it works before hydration. */
export function MobileMenu({ hasContact }: { hasContact: boolean }) {
  const { t } = usePrefs();
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => {
    if (ref.current) ref.current.open = false;
  };

  return (
    <details ref={ref} className={s.mnav} data-mnav>
      <summary className={`meta ${s.summary}`} aria-label="Menu">
        <span className={s.open}>{t.menu}</span>
        <span className={s.close}>{t.close}</span>
        <span className={s.burger} aria-hidden="true">
          <i />
          <i />
        </span>
      </summary>
      <div className={s.panel}>
        <nav aria-label="Mobile" className={s.links}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={s.link}
              activeOptions={{ exact: item.exact }}
              onClick={close}
            >
              {t[item.label]}
            </Link>
          ))}
          {hasContact && (
            <a className={s.link} href="#contact" onClick={close}>
              {t.contact}
            </a>
          )}
        </nav>
        <div>
          <PrefsOptions variant="segmented" />
          <div className={`meta ${s.foot}`}>
            <a className="nav" href={MAILTO}>
              Email ↗
            </a>
            <a className="nav" href={SOCIAL.linkedin} target="_blank" rel="noopener">
              LinkedIn ↗
            </a>
            <a className="nav" href={SOCIAL.github} target="_blank" rel="noopener">
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </details>
  );
}
