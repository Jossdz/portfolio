import type { CSSProperties } from "react";
import s from "./Placeholder.module.css";

type Props = {
  /** Shown centred until a real image replaces the placeholder. */
  label: string;
  ratio?: string;
  className?: string;
  style?: CSSProperties;
};

/** Image slot with corner brackets. */
export function Placeholder({ label, ratio = "21 / 9", className = "", style }: Props) {
  return (
    <div className={`${s.ph} ${className}`} style={{ aspectRatio: ratio, ...style }}>
      <span className={`meta muted ${s.lbl}`}>[ {label} ]</span>
    </div>
  );
}
