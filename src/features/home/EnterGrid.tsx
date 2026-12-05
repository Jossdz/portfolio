import { SectionLabel } from "../../components/ui/SectionLabel";
import { EMAIL } from "../../content/site";
import { TALKS } from "../../content/talks";
import { EnterCell, Void } from "./EnterCell";
import s from "./EnterGrid.module.css";

const at = (gridColumn: string, gridRow: string) => ({ gridColumn, gridRow });

/** IV — Enter: an asymmetric grid of four doors with deliberate voids between them. */
export function EnterGrid() {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <SectionLabel left="IV — Enter" right="Four doors" />
      <nav aria-label="Sections" className={s.grid}>
        <EnterCell
          to="/experience"
          big
          area={at("1 / 6", "1 / 4")}
          kicker="2017 → 2026"
          title="Experience"
          text="Team Liquid, Ironhack, Platzi and more — a career in orbit."
          image="Experience · 5×3"
        />
        <Void area={at("6 / 8", "1 / 2")} />
        <EnterCell
          to="/projects"
          area={at("8 / 11", "1 / 3")}
          kicker="Freelance"
          title="Projects"
          text="Client builds, starting with Furniture Banks."
          image="Projects · 3×2"
        />
        <Void area={at("11 / 13", "1 / 3")} />
        <Void area={at("6 / 8", "2 / 4")} />
        <EnterCell
          to="/talks"
          area={at("8 / 13", "3 / 5")}
          kicker={`${TALKS.length} talks`}
          title="Talks"
          text="React, Remix, GraphQL and learning to code — since 2018."
          image="Talks · 5×2"
        />
        <Void area={at("1 / 3", "4 / 5")} />
        <EnterCell
          href="#contact"
          area={at("3 / 6", "4 / 5")}
          kicker="Say hello"
          title="Contact"
          text={EMAIL}
          image="Contact · 3×1"
        />
        <Void area={at("6 / 8", "4 / 5")} />
      </nav>
    </section>
  );
}
