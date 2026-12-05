import { useSpringWeight } from "../../hooks/useSpringWeight";
import s from "./TechStack.module.css";

type Props = { word: string; weight: number; bright: boolean };

/** One tech-stack word that springs to the opposite weight on hover. */
export function StackWord({ word, weight, bright }: Props) {
  const hover = Math.min(700, Math.max(200, 900 - weight));
  // An invisible copy at the widest weight reserves the space, so hovering never reflows the line.
  const widest = Math.min(700, Math.max(weight, 900 - weight) + 40);
  const spring = useSpringWeight<HTMLSpanElement>(weight, hover);
  return (
    <span
      className={s.slot}
      aria-hidden="true"
      onPointerEnter={spring.onPointerEnter}
      onPointerLeave={spring.onPointerLeave}
    >
      <span style={{ visibility: "hidden", fontVariationSettings: `'wght' ${widest}` }}>
        {word}
      </span>
      <span
        ref={spring.ref}
        className={s.flip}
        style={{
          fontVariationSettings: `'wght' ${weight}`,
          color: bright ? "var(--paper)" : "var(--muted)",
        }}
      >
        {word}
      </span>
    </span>
  );
}
