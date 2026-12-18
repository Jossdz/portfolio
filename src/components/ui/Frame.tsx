import type { CSSProperties } from "react";
import s from "./Frame.module.css";

type Props = {
  src: string;
  ratio?: string;
  /** Above the fold: load right away. */
  eager?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** Wide image slot; decorative (alt="") since a heading always sits on or beside it. */
export function Frame({ src, ratio = "21 / 9", eager, className = "", style }: Props) {
  return (
    <div className={`${s.frame} ${className}`} style={{ aspectRatio: ratio, ...style }}>
      <img src={src} alt="" loading={eager ? "eager" : "lazy"} decoding="async" />
    </div>
  );
}
