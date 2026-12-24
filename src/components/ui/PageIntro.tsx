import type { ReactNode } from "react";
import { Frame } from "./Frame";
import { WaveHeading } from "./WaveHeading";

type Props = {
  /** Three mono labels above the image: left, centre, right. */
  meta: [ReactNode, ReactNode, ReactNode];
  /** Image path under public/. */
  image: string;
  lines: string[];
  rest: number;
  size?: "page" | "project";
};

/** Section pages open with a label row, a wide image, and a wave title overlapping its bottom edge. */
export function PageIntro({ meta: [a, b, c], image, lines, rest, size = "page" }: Props) {
  return (
    <section style={{ marginTop: "calc(var(--hero-top) - var(--section-gap))" }}>
      <div className="meta g12 muted" style={{ marginBottom: 20 }}>
        <span style={{ gridColumn: "1 / 5" }}>{a}</span>
        {b && <span style={{ gridColumn: "5 / 9" }}>{b}</span>}
        <span style={{ gridColumn: "9 / 13", textAlign: "right" }}>{c}</span>
      </div>
      <Frame src={image} eager fadeBottom />
      <WaveHeading key={lines.join(" ")} lines={lines} rest={rest} size={size} />
    </section>
  );
}
