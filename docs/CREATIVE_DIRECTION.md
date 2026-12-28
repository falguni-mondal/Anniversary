# Creative Direction — Anniversary Paper-Cutout Storybook Experience

> **Status**: Phase 0 Proposal — awaiting your review and sign-off before Sprint 1 scaffolding.  
> Every elevated interactive idea beyond your baseline prompt is clearly tagged **`[PROPOSED — APPROVE / TWEAK / SKIP]`** so you can cherry-pick your exact dream combination.

---

## 1. The Emotional Premise & Core Identity

This is not a slideshow, a blog, or a template portfolio. It is a **tactile, illuminated heirloom**—part museum paper-cutout shadowbox (`Image parallax story.mp4`), part keepsake love letter (`Multipage story.mp4` + `Love Diary.mp4`), and part quiet cosmic finale (`Particle Rose.mp4`), engineered from the ground up to feel effortless in one hand on a phone at 60fps.

**Design Philosophy (Anti-AI-Slop Guardrails)**:
- **Zero generic SaaS clichés**: No tiny uppercase eyebrow pills (`01 / CHAPTER`), no 3-column icon grids, no neon purple/cyan gradients, no walls of filler prose.
- **Show, breathe, then whisper**: Alternate rich, atmospheric 5-plane illustrated cutout scenes with quiet, spacious cotton-paper editorial letter pages so every memory has room to land emotionally.
- **One continuous breath**: Scrolling never breaks into jarring page reloads. Even opening a Keepsake Detail Postcard morphs seamlessly via React 19.3 `<ViewTransition share="morph">` and glides right back to the exact scroll position.

---

## 2. Visual System: Palette, Light Arc & Typography

### Core Heirloom Palette (Configured in `src/app/globals.css` via Tailwind CSS v4 `@theme inline`)
- **Paper & Letter Surfaces**: Warm Parchment (`#FBF6EE`), Soft Linen (`#F4ECE1`), Espresso Ink (`#2A1F1D`), Sepia Secondary (`#5A4640`)
- **Tactile Accents**: Wax Crimson (`#8B2635`), Champagne Gold (`#E3C288`)
- **Night & Shadowbox Stage**: Midnight Velvet (`#141118`), Warm Ivory (`#F6EFE6`)

### Scroll-Driven Atmospheric Light Arc (*"Din -> Shaam -> Raat"*)
Borrowing the emotional color cadence of `Image parallax story.mp4` and the `Sunset Scroll` mechanic from the effects reel, the persistent WebGL stage subtly shifts its ambient sky/vignette atmosphere as she scrolls through your story:
1. **Prologue**: Warm Candlelit Linen & Wax Crimson (`#141118` velvet desk + `#FBF6EE` envelope)
2. **Early Chapters (Meeting & First Spark)**: Golden-Hour Apricot & Soft Peach Mist
3. **Middle Chapters (Longing, Turning Point & Togetherness)**: Deep Twilight Indigo -> Radiant Amber Meadow
4. **Intimate Chapters (Quiet Rituals & Everyday Love)**: Warm Café Espresso & Fairy-Light Dusk
5. **Finale**: Deep Midnight Velvet (`#141118`) & Luminous Rose-Gold / Champagne Glow

### Typography Pairing (Loaded via `next/font/google`, zero layout shift)
- **Display & Editorial Letters**: `Cormorant Garamond` (refined, romantic high-contrast book serif; italic weights for whispered subtitles & poetic lines)
- **Subtle UI & Dates**: `Plus Jakarta Sans` (quiet, ultra-legible micro-UI for dates, audio pill, and navigation controls)
- **Personal Signatures & Envelope Notes**: `Caveat` (organic handwritten warmth for envelope prompts, Polaroid captions, and SVG ink sign-offs)

### Portrait-First Mobile Composition (`375px–430px` primary -> Desktop Museum Matte)
- Every illustrated chapter is composed in **2:3 portrait (`1024×1536`)** with the two of you framed inside the **central 55% safe zone**.
- **Mobile (`< 768px`)**: Full-bleed `100svh` shadowbox stage; chapter titles float cleanly in the **upper sky band** or **lower atmospheric vignette** (never covering faces), respecting `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)`. All interactive controls sit in comfortable **lower-thumb reach (`>= 48×48px` tap targets)**.
- **Desktop (`>= 1024px`)**: The 2:3 diorama presents with an intentional dark velvet **museum matte frame** and generous editorial margins, echoing the gallery poise of `Image parallax story.mp4` and `Love Diary.mp4`.

---

## 3. Proposed Story Architecture (Continuous Journey)

A balanced, deeply paced **6-to-8 chapter arc** (fully configurable via `src/config/story.manifest.ts`—adding or removing chapters requires zero animation code changes):

1. **Optional Private Passphrase Gate (`/unlock`)** `[PROPOSED — APPROVE / TWEAK / SKIP]`
   - A warm linen-card screen asking an intimate shared question (e.g., *"Where did we share our first coffee?"* or a special date) verified by Next.js 16 `proxy.ts` with an `HttpOnly` HMAC cookie, paired with `robots.ts` `noindex` and a spoiler-free OpenGraph cover card so private photos never leak to WhatsApp/iMessage previews or search engines.
2. **Act 0 — The Wax-Sealed Envelope Prologue**
   - Inspired by `Multipage story.mp4`: A tactile cream parchment envelope resting on Midnight Velvet, sealed with a crimson heart wax stamp.
   - Tapping **"Break the Wax Seal"** triggers a crisp seal-crack & flap-open animation while **synchronously unlocking iOS silent-switch audio (`navigator.audioSession.type = 'playback'`), `AudioContext.resume()`, and gyroscope permission** in one single gesture.
3. **Acts 1 to N — Interleaved 5-Plane Paper-Cutout Chapters & Cotton-Paper Editorial Letters**
   - Each memory chapter is a **5-plane WebGL 2 paper-cutout diorama** (`bg`, `far`, `mid`, `near`, `fg`) with warm espresso offset drop-shadows, subtle procedural cotton-paper grain, and gentle ambient particles (petals, fireflies, café steam, or lantern embers).
   - Between chapters (or every 1–2 chapters), the diorama softens and a **semantic HTML Cotton-Paper Editorial Letter** rises gently into view: clean `Cormorant Garamond` prose revealing line-by-line via GSAP `SplitText` (`autoSplit: true`), finishing with an animated handwritten **SVG ink signature** (`DrawSVGPlugin`).
4. **Seamless Keepsake Detail Postcards (`/memory/[slug]`)** `[PROPOSED — APPROVE / TWEAK / SKIP]`
   - Tapping a discreet keepsake badge (*"Open Keepsake"*) on any chapter morphs into a tactile scrapbook postcard inspired by `Love Diary.mp4` & `Multipage story.mp4` (Polaroid frame, date/location stamp, side-by-side Cartoon vs. Real Photo slider, and an extra hidden note), returning smoothly to the exact scroll spot via React 19.3 `<ViewTransition share="morph">`.
5. **The Emotional Finale — Blooming 143-Language Particle Rose (Midnight Velvet)** `[PROPOSED — APPROVE / TWEAK / SKIP]`
   - Inspired by `Particle Rose.mp4`: As the final letter fades, the backdrop settles into deep Midnight Velvet (`#141118`). A mobile-safe single-draw-call GPU particle rose blooms open in 3D space, its inner petals woven with glowing lines of *"I love you"* in multiple languages (including **Bengali — আমি তোমাকে ভালোবাসি**, **Hindi — मुझे तुमसे प्यार है**, English, and optional personal pet names).
   - Closes with your final anniversary dedication, a **"Replay Our Story"** button, and an optional **"Save to Home Screen"** PWA keepsake prompt.

---

## 4. Elevated Interactive Ideas (Pick Your Favorites)

Beyond your baseline prompt, here are 6 high-craft, mobile-60fps-safe interactions synthesized from the videos:

1. **Thumb-Origin Ink-Bleed "Hold to Peek at the Real Photo"** `[PROPOSED — APPROVE / TWEAK / SKIP]`
   - *Inspiration*: Blueprint's `uRealPhotoMix` + Video 5's `Ink Reveal (9/10)`.
   - *Experience*: Press and hold anywhere on a cartoon paper-cutout scene for `> 220ms` (so casual vertical scrolling never misfires). An organic watercolor/ink wash blooms outward from beneath her thumb, softly dissolving the cartoon illustration into the **real photograph** underneath, complete with a subtle haptic/visual halo. Releasing gently restores the paper cutout.
2. **Portal-Zoom Foreground Framing Between Chapters** `[PROPOSED — APPROVE / TWEAK / SKIP]`
   - *Inspiration*: Video 5's `Portal Zoom (8/10)`.
   - *Experience*: As she scrolls into a chapter, the closest foreground paper cutout (`layer4_fg` — tree branches, a café window frame, or wildflowers) gently scales outward past the viewport edges so it feels like physically stepping *through* a paper theatre proscenium into the memory.
3. **Phone-Tilt Living Shadowbox & Candlelight Shift** `[PROPOSED — APPROVE / TWEAK / SKIP]`
   - *Inspiration*: Blueprint gyro tilt + Video 5's `Flashlight Mode (5/10)`.
   - *Experience*: Tilting her phone gently shifts both the 5 paper planes *and* the angle of their custom GLSL espresso drop-shadows (`uShadowOffset`), making the light source feel physically real—and on dark chapters/finale, gently moves a warm candlelight glow across the scene.
4. **Vintage Cassette Audio Pill + Hidden Voice-Note Keepsakes** `[PROPOSED — APPROVE / TWEAK / SKIP]`
   - *Inspiration*: Video 3's `"Our little soundtrack"` cassette + Blueprint Web Audio stems.
   - *Experience*: A whisper-quiet frosted pill in the bottom corner lets her toggle/inspect the current chapter's ambient soundtrack (with smooth Web Audio crossfades between moods) and, optionally, tap a tiny wax/cassette icon on 1–2 special letters to hear a **10–20 second recorded voice note from you**.
5. **"Things I Love About You" Interactive Keepsake Deck** `[PROPOSED — APPROVE / TWEAK / SKIP]`
   - *Inspiration*: Video 3's `"10 Things I love about you"` + Video 2's taped Polaroids.
   - *Experience*: Right before the Finale, a tactile stack of 7–10 miniature linen note cards she can tap/swipe through one-by-one (each revealing a tiny specific habit or memory you adore), rendered in lightweight CSS transforms so it stays 60fps.
6. **Development Placeholder Studio (Ready to Experience Immediately)**
   - While you generate your final cartoon layers and write your real letters, we will craft **tasteful, multi-plane procedural SVG/Canvas-baked placeholder paper-cutout scenes** (matching the exact Golden Hour -> Twilight Indigo -> Warm Café -> Harvest Moon lighting arc) and warm sample romantic prose inside `src/config/story.manifest.ts`. You can test the real 5-plane parallax, shadowbox tilt, ink-bleed reveal, and 60fps scroll on your phone right away, then swap in your final KTX2 layers and personal letters with zero code rewrites.

---

## 5. Open Decisions Before Sprint 1

1. **Chapter & Letter Count**: How many memory chapters (e.g., 5, 6, or 8) and editorial letters do you envision for the final story?
2. **Private Passphrase Gate**: Do you want the `/unlock` romantic passphrase lock screen enabled from Sprint 1, or should the Wax Seal Prologue be the direct entry page?
3. **Audio & Music Mood**: What soundtrack vibe fits you two best (e.g., soft acoustic Hindi/indie guitar like Video 1, warm lo-fi piano/strings, or custom tracks you'll supply)? Do you want the optional short voice-note slots inside letters?
4. **Proposed Interactive Picks**: Which of the `[PROPOSED]` features above (Ink-Bleed Photo Peek, Portal-Zoom Framing, Phone-Tilt Shadowbox, Keepsake Postcard `/memory/[slug]`, "Things I Love" Card Stack, and the 143-Language Particle Rose Finale) do you want locked into our roadmap?
5. **Languages / Personal Touches**: For the Finale rose (if approved) and subtle subtitles, would you like English only, or a romantic weave of English + Bengali / Hindi phrases?
