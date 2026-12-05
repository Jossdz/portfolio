# Jossdz portfolio

TanStack Start + TanStack Redact (lighter React runtime), deployed to Cloudflare Workers with Alchemy v2. Bun, Vite+ (`vp fmt`/`vp lint`/`vp check`), TypeScript 7, Husky (`vp staged` on pre-commit).

```sh
bun install
bun run dev        # alchemy dev
vp check           # fmt + lint + type-aware lint
bunx tsc --noEmit  # TS 7
bun run deploy     # alchemy deploy (stage defaults to live_$USER)
```

CI (`.github/workflows/ci.yml`): checks on every PR/push, deploys PRs to `pr-N` stages (destroyed on close) and `main` to `prod`. Needs repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

## Design assets

Everything used in the portfolio design canvas ("Joss — Portfolio", dark cinematic direction), organised for development.

Design canvas: https://claude.ai/artifact/UQTwWanpVRqERKYxq8FsCG

```
fonts/            Chillax (display titles) and Synonym (body), variable 200–700, .ttf originals + .woff2
tokens/           themes.css — dark/light/auto colours, hero palette, font stacks
design/
  pages/site/     Home, Experience, Projects, Talks
  pages/jobs/     Team Liquid, Ironhack, Platzi, Tech Stand Up, Freelance
  pages/projects/ Furniture Banks (template for every project page)
  demos/          Home in light theme (warm and cool) — superseded by the theme switch
  explorations/   Content explorations, grouped by section (A–X); chosen: A5, B3, C2, D2, R3b, X1
  canvas.json     Canvas layout (boards reference the original flat file names)
code/
  halftone-hero/  WebGL fragment/vertex shaders + lifecycle (lazy start, DPR caps, adaptive octaves, pause offscreen, cleanup)
  headline-wave/  Variable-weight wave: cursor x across the full screen, finger drag, phone tilt (iOS permission)
  stack-spring/   Spring-driven weight hover for the tech stack words
  preferences/    Theme colours + EN/ES strings for the language/theme dropdown
reference/        Original intro-animation file, screenshots
```

## Notes

- `.dc.html` files are the design canvas's page format (template + `class Component extends DCLogic`). Read them as reference markup, styles and logic — they don't run on their own.
- Fonts inside the `.dc.html` files point to canvas upload URLs (`/_blob/...`); use the files in `fonts/` instead.
- IBM Plex Mono (small labels) is from Google Fonts and isn't bundled.
- Check the licences of Chillax and Synonym for web use, and that they cover Spanish characters (á é í ó ú ñ ¿ ¡).

## Still placeholders in the design

Project images and years, Furniture Banks details (client, live link, feature lines, stack, outcome, screenshots), role summaries and tools, 3D company logos, a new contact statement, and Spanish copy beyond the nav and page titles.
