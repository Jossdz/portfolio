import { useRef } from "react";
import { useHeadlineWave } from "../../hooks/useHeadlineWave";
import s from "./WaveHeading.module.css";

/** Server-rendered weights by distance from the resting letter, so nothing jumps on hydrate. */
const REST_WEIGHTS = [700, 620, 449, 304, 231, 206];
const weightAt = (distance: number) => REST_WEIGHTS[distance] ?? 200;

type Props = {
  /** Each entry is one line; words wrap together, never mid-word. */
  lines: string[];
  /** Index of the letter (spaces excluded) the wave rests on. */
  rest: number;
  as?: "h1" | "h2";
  size?: "statement" | "page" | "job" | "project";
};

export function WaveHeading({ lines, rest, as: Tag = "h1", size = "page" }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const label = lines.join(" ");
  useHeadlineWave(ref, rest, label);

  let i = 0;
  return (
    <Tag ref={ref} aria-label={label} className={`${s.heading} ${s[size]}`}>
      <span aria-hidden="true">
        {lines.map((line) => (
          <span key={line} className={s.line}>
            {line.split(" ").map((word, w) => (
              <span key={w} className={s.word}>
                {Array.from(word).map((ch) => {
                  const wght = weightAt(Math.abs(i++ - rest));
                  return (
                    <span
                      key={i}
                      className="lv"
                      style={{ fontWeight: wght, fontVariationSettings: `'wght' ${wght}` }}
                    >
                      {ch}
                    </span>
                  );
                })}
                {/* Collapses visually; keeps words apart for crawlers that read raw text. */}{" "}
              </span>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  );
}
