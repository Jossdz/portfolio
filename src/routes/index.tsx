import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  // ponytail: hydration smoke test for Redact; replace with the real home page.
  const [n, setN] = useState(0);
  return (
    <main>
      <h1>Jossdz</h1>
      <button type="button" onClick={() => setN(n + 1)}>
        clicked {n}
      </button>
    </main>
  );
}
