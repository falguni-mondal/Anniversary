@./AGENTS.md
@./docs/VIDEO_STYLE_BIBLE.md
@./docs/CREATIVE_DIRECTION.md

# Gemini Session Discipline

- Use `npm` and `npx` exclusively for all installs and scripts (never `pnpm` or `yarn`).
- Work strictly **one sprint at a time** following the phased roadmap, keeping diffs modular and clean.
- Run `npm run typecheck` and `npm run check` after every code edit—and `npm run build` at the end of every sprint—fixing every error before handing back control.
- When the Next.js dev server is running, inspect live errors and compilation issues through `next-devtools` MCP (`nextjs_index` -> `nextjs_call get_errors` / `get_compilation_issues`) rather than guessing.
- Consult `node_modules/next/dist/docs/` before writing version-sensitive Next.js 16 APIs.
- Never hardcode unverified asset paths; every chapter, letter, audio stem, and layer path must pass `src/config/story.manifest.ts` (Zod v4 schema).
- Design portrait-first (`100svh`, safe-area insets, central 55% safe zone, `>= 48x48px` lower-thumb tap targets) and avoid generic AI templates or ungrounded filler copy.
