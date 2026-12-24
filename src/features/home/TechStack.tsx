import { Fragment } from "react";
import { SectionLabel } from "../../components/ui/SectionLabel";
import { TECH_STACK as STACK } from "../../content/profile";
import { usePrefs } from "../../prefs/PrefsProvider";
import { StackWord } from "./StackWord";
import s from "./TechStack.module.css";

/** IV — Tech stack: big words, hover one to swap its weight. */
export function TechStack() {
  const { t } = usePrefs();
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <SectionLabel left={t.stackLabel} />
      <p className={s.words}>
        <span className={s.srOnly}>{STACK.map((x) => x.t).join(", ")}</span>
        {STACK.map((x, i) => (
          <Fragment key={x.t}>
            <StackWord word={x.t} weight={x.w} bright={i % 3 === 1} />
            {i < STACK.length - 1 && (
              <span aria-hidden="true" className="muted" style={{ fontWeight: 200 }}>
                {" / "}
              </span>
            )}
          </Fragment>
        ))}
      </p>
    </section>
  );
}
