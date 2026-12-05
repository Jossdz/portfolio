import { Placeholder } from "../../components/ui/Placeholder";

export function ProjectScreens() {
  return (
    <section
      style={{ display: "grid", gridTemplateColumns: "minmax(0, 7fr) minmax(0, 5fr)", gap: 24 }}
    >
      <Placeholder label="Screen · dashboard" ratio="4 / 3" />
      <Placeholder label="Screen · mobile" ratio="3 / 4" />
    </section>
  );
}
