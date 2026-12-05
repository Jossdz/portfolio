import { Fragment } from "react";
import { SectionLabel } from "../../components/ui/SectionLabel";
import { STACK } from "../../content/site";
import { StackWord } from "./StackWord";
import s from "./TechStack.module.css";

/** III — Tech stack: big words, hover one to swap its weight. */
export function TechStack() {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <SectionLabel left="III — Tech stack" right="Hover a word" />
      <p aria-label={STACK.map((x) => x.t).join(", ")} className={s.words}>
        {STACK.map((x, i) => (
          <Fragment key={x.t}>
            <StackWord word={x.t} weight={x.w} bright={i % 3 === 1} />
            <span aria-hidden="true" className="muted" style={{ fontWeight: 200 }}>
              {" / "}
            </span>
          </Fragment>
        ))}
      </p>
    </section>
  );
}
