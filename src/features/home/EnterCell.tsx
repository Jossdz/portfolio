import { Link } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";
import { Placeholder } from "../../components/ui/Placeholder";
import { usePrefs } from "../../prefs/PrefsProvider";
import s from "./EnterGrid.module.css";

type Props = {
  title: string;
  kicker: string;
  text: string;
  image: string;
  big?: boolean;
  area: CSSProperties;
} & (
  | { to: "/$lang/experience/" | "/$lang/freelance/" | "/$lang/talks/"; href?: never }
  | { href: string; to?: never }
);

/** One door on the home grid; the image fades in on hover. */
export function EnterCell({ title, kicker, text, image, big, area, ...link }: Props) {
  const { lang } = usePrefs();
  const body: ReactNode = (
    <>
      <Placeholder label={image} ratio="auto" className={s.img} />
      <div className={`meta muted ${s.top}`}>
        <span>{kicker}</span>
        <span className={s.go}>→</span>
      </div>
      <div className={s.bottom}>
        <span className={`${s.t} ${big ? s.big : ""}`}>{title}</span>
        <span className="muted" style={{ fontSize: 15 }}>
          {text}
        </span>
      </div>
    </>
  );
  return link.to ? (
    <Link to={link.to} params={{ lang }} className={s.cell} style={area}>
      {body}
    </Link>
  ) : (
    <a href={link.href} className={s.cell} style={area}>
      {body}
    </a>
  );
}

/** Decorative empty slot with small corner ticks. */
export function Void({ area }: { area: CSSProperties }) {
  return <div className={s.void} aria-hidden="true" style={area} />;
}
