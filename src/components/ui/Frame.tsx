import type { CSSProperties } from "react";
import s from "./Frame.module.css";

type Props = {
  src: string;
  alt?: string;
  ratio?: string;
  /** Above the fold: load right away. */
  eager?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** Wide image slot; decorative by default. */
export function Frame({ src, alt = "", ratio = "21 / 9", eager, className = "", style }: Props) {
  return (
    <div className={`${s.frame} ${className}`} style={{ aspectRatio: ratio, ...style }}>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
    </div>
  );
}
