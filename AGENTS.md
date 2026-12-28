# Anniversary Paper-Cutout Parallax Website — Agent Operating Rules

## Authoritative Context (Read First)

- **Extracted Video Aesthetics**: `docs/VIDEO_STYLE_BIBLE.md`
- **Creative Direction & Approved Features**: `docs/CREATIVE_DIRECTION.md`
- **Motion & Timing Constants**: `src/config/motion-tokens.ts`
- **Story Content Contract**: `src/config/story.manifest.ts` (Zod v4 validated)
- **Version-Matched Next.js Docs**: `node_modules/next/dist/docs/` (Consult before writing Next.js 16 APIs)

## Build, Typecheck, and Verification Commands (npm / npx ONLY)

- **Install Dependencies**: `npm install` (lockfile: `package-lock.json` — **NEVER** use `pnpm` or `yarn`, and **NEVER** create `pnpm-lock.yaml`)
- **Dev Server**: `npm run dev` (Turbopack default; serves MCP at `http://localhost:3000/_next/mcp`)
- **Typecheck (TypeScript 7 native `tsc`)**: `npm run typecheck` (`npx next typegen && npx tsc --noEmit`)
- **Lint & Format (Biome v2)**: `npm run check` (`npx biome check --write .`)
- **Production Build**: `npm run build`
- **Bundle Audit**: `npm run analyze` (`npx next build --analyze`)
- **Mobile E2E & Visual Regression**: `npm run test:mobile` (`npx playwright test --project="Mobile Safari" --project="Mobile Chrome"`)

## Non-Negotiable Stack & Post-March-2026 Guardrails

1. **Next.js 16.5+ App Router ONLY**. Use root `proxy.ts` exporting `proxy()` (**NEVER** `middleware.ts`). ALWAYS `await params`, `await searchParams`, `await cookies()`, and `await headers()`.
2. **React 19.3+ with React Compiler enabled (`reactCompiler: true`)**. Place native `<ViewTransition>` inside `page.tsx` ONLY (**NEVER** `layout.tsx`).
3. **TypeScript 7.1+ strict mode**. **NEVER** add `baseUrl` or `target: "es5"` to `tsconfig.json`. Use Biome v2 (`@biomejs/biome` pinned exact) instead of ESLint to avoid `typescript-eslint` peer-dependency conflicts.
4. **Tailwind CSS v4.3 CSS-first config** in `src/app/globals.css` (`@import "tailwindcss";` + `@theme inline`). **NEVER** create `tailwind.config.js` or `tailwind.config.ts`. Delete `create-next-app`'s default `body { font-family: Arial }` rule.
5. **Smooth scroll & unified rAF**: Use `lenis` (`lenis/react`, **NEVER** `@studio-freight/lenis`) with `autoRaf: false` and `syncTouch: false`, driven by `tempus` v1.0.0 (`Tempus.add(({ time, deltaTime }) => ..., { order })`, **NEVER** positional args). Strict order: `order: -1` (Lenis, `time` in ms) -> `order: 0` (`ScrollTrigger.update()` + `gsap.updateRoot(time / 1000)` in seconds) -> `order: 1` (R3F `advance(time)`).
6. **GSAP 3.15+ (`@gsap/react` `useGSAP`)** — all bonus plugins (`ScrollTrigger`, `SplitText` with `autoSplit: true`, `DrawSVGPlugin`) are free on public npm. Configure `ScrollTrigger.config({ ignoreMobileResize: true })`.
7. **Three.js 0.188+ with `@react-three/fiber` 9.8+ and `@react-three/drei` 10.7+ (WebGL 2 `WebGLRenderer`)**. **NEVER** use removed/deprecated Three.js APIs (`PCFSoftShadowMap`, `CubeUVReflectionMapping`, `rangeFog`, `viewportResolution`, `Clock` -> use `Timer`).
8. **NEVER call `next/dynamic(..., { ssr: false })` inside a Server Component**; wrap it inside a `'use client'` loader component (`DioramaStageLoader.tsx`).
9. **Mobile VRAM & 60fps Hard Limits**:
   - **ONE** persistent WebGL 2 `<Canvas>` with `frameloop="never"`, mobile DPR capped `[1, 1.5]`, MSAA disabled on touch devices, and `touch-action: pan-y`.
   - **3-chapter sliding-window texture manager** (`[active - 1, active, active + 1]`): `renderer.info.memory.textures <= 15`, calling `.dispose()` on textures leaving the window.
   - **Zero real-time shadow-map passes** and **zero multi-pass post-processing bloom FBOs**; use custom GLSL offset drop-shadows (`#2A1F1D`, `0.24` opacity) + procedural cotton-paper grain (`uniform highp float uTime;`).
   - **NEVER** call React `setState` inside `useFrame` or Tempus callbacks; read high-frequency scroll/tilt transiently via `useStoryStore.getState()`.
   - Unlock iOS audio (`navigator.audioSession.type = 'playback'` + `AudioContext.resume()`) and gyroscope permission **synchronously before any `await`** inside the single Wax Seal tap gesture.
   - Provide graceful `prefers-reduced-motion: reduce` and WebGL context-loss fallbacks.
   - Include a `?debug` HUD overlay during development displaying live FPS, `innerHeight` vs `visualViewport.height`, ScrollTrigger refresh count, and `renderer.info.memory.textures`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
