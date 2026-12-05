import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { redact } from "@tanstack/redact/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, lazyPlugins } from "vite-plus";

// Design assets are reference material, not app code.
const ignorePatterns = [
  "code/**",
  "design/**",
  "reference/**",
  "tokens/**",
  "fonts/**",
  "_to_delete/**",
  "src/routeTree.gen.ts",
];

export default defineConfig({
  fmt: { ignorePatterns },
  staged: { "*": "vp check --fix" },
  lint: {
    ignorePatterns,
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  // One stylesheet instead of one per route chunk: each extra file was another render-blocking request.
  build: { cssCodeSplit: false },
  // Redact swaps React imports in server deps too, so bundle them all.
  ssr: { noExternal: true },
  // Order matters: Redact goes after Start and React. Unit tests need none of them, and Start's
  // plugin calls a Vitest hook the Vite+ bundled Vitest lacks, so tests run plugin-free.
  plugins: lazyPlugins(() =>
    process.env.VITEST
      ? []
      : [
          tanstackStart(),
          react(),
          redact({ features: { activity: false, fragmentRefs: false, portal: false } }),
        ],
  ),
});
