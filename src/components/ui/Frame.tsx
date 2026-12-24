import type { CSSProperties } from "react";
import s from "./Frame.module.css";

type Props = {
  src: string;
  alt?: string;
  ratio?: string;
  /** Above the fold: load right away. */
  eager?: boolean;
  /** Fade into the background behind overlaid text. */
  fadeBottom?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** Wide image slot; decorative by default. */
export function Frame({
  src,
  alt = "",
  ratio = "21 / 9",
  eager,
  fadeBottom,
  className = "",
  style,
}: Props) {
  return (
    <div
      className={`${s.frame} ${fadeBottom ? s.fadeBottom : ""} ${className}`}
      style={{ aspectRatio: ratio, ...style }}
    >
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
    </div>
  );
}
