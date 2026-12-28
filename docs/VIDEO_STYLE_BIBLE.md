# Video Style Bible — Distilled Reference Analysis & Mobile-Safe Engineering Equivalents

> **Authoritative Session-0 Artifact**: All five kickoff reference videos were inspected once during Phase 0 and distilled permanently into this document and `src/config/motion-tokens.ts`. Every future sprint must treat this bible as the single source of truth for scroll feel, parallax depth, transitions, lighting, typography rhythm, and mobile GPU safety.

---

## 1. Per-Video Timestamped Analysis

### Video 1: `Image parallax story.mp4` (00:43) — *Core Continuous Scroll Spine & Atmospheric Arc*

A continuous vertical-scroll illustrated romantic storybook driven smoothly on a trackpad, accompanied by a warm acoustic Hindi ballad. This video establishes our **primary narrative backbone, emotional pacing, and atmospheric color arc**.

| Timestamp | Chapter / Segment | Visual & Compositional Observations | Motion, Lighting & Typography Rhythm |
| :--- | :--- | :--- | :--- |
| `00:00–00:02` | **The Glance** (*"a love told without words"*) | Warm golden-hour hillside; oversized luminous moon upper-center-left; dark silhouetted tree framing right; couple standing apart on left and right. | Gentle diagonal floating rose petals/bokeh. Crisp white high-contrast editorial serif title (`The Glance`) + delicate subtitle positioned in open sky on the left, balanced opposite the right-hand tree. |
| `00:02–00:07` | **The Blush** (*"and I'm yours"*) | Close-up warm apricot/peach sunset portrait of her looking down shyly on the right; soft cloud/mist veil along the bottom edge. | Seamless vertical glide with a feathered misty horizontal transition (no hard boxes or white dividers). Larger foreground petals drift faster than the portrait, creating immediate 2.5D depth. |
| `00:07–00:15` | **The Wait** (*"hoping for a sign"*) | Dramatic atmospheric shift to deep twilight indigo/violet (`#1A1B4B` -> `#5E4378` -> `#A8649C`). Full moon upper-left, gnarled silhouette tree sweeping right, him seated alone lower-left. | **Compositional flip**: Typography moves to the **right** side to counterbalance the subject on the left. Subtle twinkling stars and drifting firefly motes create quiet longing. |
| `00:15–00:21` | **A Sign** (*"she answers"*) | Swing back to radiant amber-gold afternoon meadow. She walks left while a long translucent white silk scarf streams rightward in the wind. | High-velocity horizontal visual momentum (scarf) contrasting with slow vertical scroll inertia. Title anchors lower-right over golden wheat. |
| `00:21–00:26` | **Your Hand** (*"and I'm complete"*) | Soft-focus pastel pink/gold meadow; couple centered holding hands; lush blurred wildflowers across the foreground bottom edge. | Strong foreground bokeh plane moves noticeably faster than the mid-ground couple and distant pastel sky—classic 5-plane diorama depth hierarchy. |
| `00:26–00:31` | **As One** (*"and I'll be yours"*) | Warm rose-magenta dusk sky with glowing string fairy lights draped across dark upper branches; couple embracing center-left. | Overhead foreground canopy + fairy-light bokeh frames the top of the viewport, creating an intimate shadowbox enclosure. |
| `00:31–00:37` | **The Café** (*"eyes do the talking"*) | Intimate indoor warm tungsten/espresso lighting (`#2A1810` deep shadows, glowing golden pendant bokeh behind). Couple facing each other with steaming mugs. | Warm rim light on faces, subtle rising steam curls. Title sits lower-left in deep dark negative space for crisp contrast. |
| `00:37–00:43` | **Silence** (*"I'll read it all"*) | Deep crimson-gold moonrise; oversized warm harvest moon on the left; couple leaning together under a lantern-lit tree on the right. | Slows to a lingering emotional pause. Soft lantern embers drift upward; title rests upper-left above the moon. |

**Key Takeaways Extracted**:
- **Scroll Weight**: Deliberate, silky inertia (`lerp: 0.08`), never twitchy or rubber-banded.
- **Atmospheric Arc**: Color temperature tells half the story—cycling intentionally between warm golden-amber, misty peach, cool indigo twilight, intimate café espresso, and harvest moonrise.
- **Typography Adaptation for Mobile Portrait**: In the desktop video, titles alternate left and right margins. On a `375px–430px` portrait phone, side margins collide with subjects; we will instead keep the couple inside the **central 55% safe zone** and alternate titles cleanly between the **upper sky band** and **lower vignette band** (while preserving left/right editorial asymmetry on desktop).

---

### Video 2: `Love Diary.mp4` (00:27) — *Tactile Scrapbook & Physical Keepsake Materiality*

A Next.js Turbopack spiral-bound interactive scrapbook resting on a deep dark museum backdrop (`#0E0E10`).

| Timestamp | Segment | Visual & Tactile Observations |
| :--- | :--- | :--- |
| `00:00–00:04` | Dev Launch | Next.js Turbopack dev server launching on `localhost:3000`. |
| `00:04–00:06` | Closed Cover -> Open Flip | Spiral-bound collage cover (vintage camera, moon cutout, botanical florals, ribbon) swings open smoothly along its left spine (`~700ms` ease-in-out). |
| `00:06–00:13` | Spread 1 | Warm cream cotton-paper pages (`#F5EFE6`), torn newspaper/kraft collage edges, taped Polaroid strips, satin red bow cutouts, intimate serif quote slips (*"You are the stars in my dark and cold nights..."*). |
| `00:13–00:19` | Spread 2 | 3D Y-axis page turn across wire rings; gingham cloth corner, floral-framed Polaroid, handwritten sticky-note (*"i don't wanna keep secrets just to keep you"*), bouquet cutout. |
| `00:19–00:24` | Spread 3 | Peeking vinyl record, red binder-clipped Polaroids, layered serif typography (*"And if my wishes came true, it would've been you"*), torn vintage book-page edge. |
| `00:24–00:26` | Back Cover Close | Heart padlock, "ADMIT ONE" vintage ticket stub, sheet music scrap, vinyl disc. |

**Key Takeaways Extracted**:
- **Material Cues**: Cream cotton-paper grain, subtle cast elevation shadows, Polaroid white borders, masking tape/wax accents, and dark velvet negative space around paper surfaces make digital memories feel *handmade and collectible*.
- **Mobile Adaptation**: A full two-page horizontal book spread is too small on portrait phones. We translate its tactile soul into **portrait-native Cotton-Paper Editorial Letters** and **Keepsake Postcard Detail Views (`/memory/[slug]`)** morphing via React 19.3 `<ViewTransition share="morph">`.

---

### Video 3: `Multipage story.mp4` (00:36) — *Wax-Sealed Envelope Ritual, Crimson Letters & Soundtrack*

A vintage romantic mail gift experience built around opening a physical envelope into curated keepsake chapters.

| Timestamp | Segment | Visual, Motion & UX Observations |
| :--- | :--- | :--- |
| `00:00–00:02` | **Closed Envelope Cover** | Deep mahogany/burgundy textured surface with cream parchment envelope sealed by a crimson heart wax stamp and dried floral sprig. Handwritten script prompt: *"You got a mail — tap the envelope to open"*. |
| `00:02–00:06` | **Open Envelope Hub** | Flap lifts cleanly (`~520ms`), exposing a burgundy letter card (`"Hello Love"`), a pink tulip, and a tucked Polaroid above the wax seal. Hand-drawn curved arrows invite interaction. |
| `00:06–00:11` | **Love Letter Page** | Deep crimson canvas (`#7A1014`) with crisp ivory serif paragraphs revealing gracefully, minimalist white line-art pinky-promise hands on bottom-left, handwritten signature (*"Yours, forever"*) bottom-right. |
| `00:11–00:16` | **"10 Things I love about you"** | Staggered romantic list on left paired with a fanned stack of candid Polaroids animating in on the right. |
| `00:17–00:22` | **"Our little soundtrack"** | Cream parchment page featuring a hand-drawn vintage cassette tape (*"Summer Roadtrip Mix"*) paired with song cards. |
| `00:23–00:31` | **"Moments I'd relive with you!"** | Deep burgundy gallery of 4 tall vertical photo cards spelling `"YOU / ARE / MY / HOME"` underneath, closing with a single poetic footer line. |
| `00:32–00:35` | **Return & Close** | Clean return to the envelope hub. |

**Key Takeaways Extracted**:
- **The Opening Ritual**: The **Wax-Sealed Envelope** is both emotionally magical and architecturally essential—its tap gesture synchronously unlocks iOS Safari `navigator.audioSession.type = 'playback'`, `AudioContext.resume()`, and `DeviceOrientationEvent.requestPermission()` before any `await`.
- **Contrast & Intimacy**: Pairing warm parchment (`#FBF6EE`) with deep wax crimson (`#8B2635`) and midnight velvet (`#141118`) creates heirloom luxury rather than generic pastel romance.

---

### Video 4: `Particle Rose.mp4` (00:28) — *Midnight Velvet Interactive Finale*

A vertical 9:16 cosmic WebGL particle-and-typography rose blooming in deep space (*"I coded you a rose that says 'I love you' in 143 languages"*).

| Timestamp | Segment | Visual & Camera Choreography Observations |
| :--- | :--- | :--- |
| `00:00–00:03` | **Particle Coalescence** | Sparkling rose-gold/pink and emerald-teal stardust coalesces on a deep midnight-violet starry void (`#0C0714`) into a glowing 3D rosebud with an orbiting light ribbon. |
| `00:03–00:10` | **Slow 3D Bloom** | Reverent upward camera orbit as concentric rose petals unfold smoothly outward in 3D space (`~7s` continuous bloom). |
| `00:10–00:15` | **Macro Push-In** | Smooth dolly-in toward the heart of the blooming rose. |
| `00:15–00:24` | **Typographic Petal Reveal** | Close-up reveals every curved petal is woven from glowing lines of *"I love you"* across languages & scripts (*I love you*, *Je t'aime*, *Quiérote*, *Te amo*, *আমি তোমাকে ভালোবাসি*, *मुझे तुमसे प्यार है*, *愛してる*, *Szeretlek*). |
| `00:24–00:28` | **Pull-Back Finale** | Gentle pull-back to the full luminous bloom suspended among twinkling 4-point stars. |

**Key Takeaways Extracted**:
- **Emotional Climax**: Shifting from sunlit/twilight illustrated memories and tactile paper letters into a quiet, luminous **Midnight Velvet (`#141118`) 3D blooming rose** delivers an unforgettable closing crescendo—and it already shines natively in 9:16 portrait!
- **Personal Touch**: Including Bengali (*আমি তোমাকে ভালোবাসি*), Hindi (*मुझे तुमसे प्यार है*), English, and optional custom personal pet names on the rose petals ties the visual directly to the couple.

---

### Video 5: `10 Website Effects` (00:40) — *Shader & Micro-Interaction Cookbook*

A curated 10-effect reel. Below is the timestamped audit classifying each effect as **ADOPT**, **ADAPT**, or **SKIP** for our mobile-first 60fps anniversary experience:

| # | Timestamp | Effect | Visual Behavior | Decision | Mobile-Safe Engineering Plan |
| :-: | :--- | :--- | :--- | :---: | :--- |
| 1 | `00:00–00:03` | **Paper Burn** | Corner-to-corner glowing ember dissolve revealing next scene. | **ADAPT** | Skip fiery destruction aesthetic; repurpose the **2-octave noise diagonal/radial edge dissolve** as a warm parchment-to-memory or ink-bleed transition (1 shader pass, zero extra FBOs). |
| 2 | `00:03–00:07` | **Sunset Scroll** | Scroll drives sky from `din` (day) -> `shaam` (sunset) -> `raat` (starlit night with lanterns). | **ADOPT** | **Core atmospheric engine**: Drive sky tint uniforms, vignette warmth, and lantern/star opacity directly from Lenis scroll progress (`0 -> 1`). Near-zero GPU cost. |
| 3 | `00:07–00:11` | **Glass Shatter** | Click shatters viewport into tumbling 3D Voronoi glass shards. | **SKIP** | Emotionally jarring for an anniversary gift; rigid-body 3D shard physics + refraction breaks mobile 60fps. |
| 4 | `00:11–00:15` | **Silk Page** | Draggable draped fabric cloth simulation. | **ADAPT** | Skip full spring-mass cloth sim (conflicts with `touch-action: pan-y`). Use a **single-line vertex shader breeze wave** on scarf/ribbon/foliage cutout layers. |
| 5 | `00:15–00:18` | **Flashlight Mode** | Dark page lit by cursor-following warm spotlight. | **ADAPT** | Replace desktop cursor hover with **damped phone-tilt / touch-hold warm candlelight vignette** on dark chapters & Midnight Velvet Finale (3 lines of GLSL). |
| 6 | `00:18–00:22` | **Particle Text** | Headline scatters into particles on hover and reforms. | **SKIP** | Per-pixel DOM-to-particle samplers burn mobile CPU/GPU. Reserve GPU particle clouds strictly for the **Midnight Velvet Rose Finale**. |
| 7 | `00:22–00:26` | **Pond Ripple** | Pointer creates fluid water ripples over image. | **SKIP** | Multi-pass Navier-Stokes FBOs waste mobile VRAM/bandwidth. If a rain/water chapter exists, use a single-pass analytical sine ripple on tap. |
| 8 | `00:26–00:29` | **Portal Zoom** | Scrolling zooms smoothly through a doorway/window frame into the scene behind it. | **ADOPT** | **Signature chapter entry**: Scale/translate `layer4_fg` framing cutouts (foliage/archway/window) outward as scroll crosses chapter boundaries—zero extra draw calls. |
| 9 | `00:29–00:33` | **Ink Reveal** | Organic ink/watercolor wash spreads to reveal a hidden image underneath. | **ADOPT** | **Signature "Hold to Peek at Real Photo" mechanic**: Press-and-hold triggers a thumb-origin single-pass GLSL noise-edged radial ink wipe (`uRealPhotoMix: 0 -> 1`) revealing the real photograph underneath the cartoon cutout. |
| 10 | `00:33–00:37` | **Liquid Glass** | Floating navbar refracting scrolling background like thick glass. | **DOWNGRADE** | Real-time screen-copy refraction doubles GPU fill-rate and glitches over WebGL on iOS Safari. Replace with a **minimal frosted parchment/velvet audio & chapter pill** (`backdrop-filter: blur(12px)` with solid fallback on low-tier/Low Power Mode). |

---

## 2. Mobile GPU / VRAM Risk Register & Engineering Guardrails

Every high-risk effect spotted across the 5 videos is mitigated below to maintain **sustained 60fps** and **<= 22.5 MB peak texture VRAM** on iOS Safari and Android Chrome:

1. **Multi-Chapter Uncompressed PNGs (Video 1 & Video 2)**
   - *Risk*: 8+ chapters × 5 full-bleed RGBA PNGs = ~850 MB uncompressed GPU VRAM -> instant iOS Safari jetsam tab reload.
   - *Mobile-Safe Equivalent*: **3-chapter sliding-window `TextureWindowManager`** keeping only `[active-1, active, active+1]` resident (`renderer.info.memory.textures <= 15`), calling `.dispose()` on textures exiting the window, encoded as **1024×1536 KTX2 (UASTC + Zstd, no mipmaps)** with clean WebP fallback.
2. **Real-Time 3D Shadow Maps & Multi-Pass Post-Processing Bloom (Video 1 & Video 4)**
   - *Risk*: Shadow-map render passes + UnrealBloom FBOs drop iPhones to 20–30fps and trigger thermal throttling.
   - *Mobile-Safe Equivalent*: **Zero shadow-map passes and zero post-processing FBOs**. Each `PaperCutoutPlane` uses a single custom GLSL fragment shader sampling `texture2D(uMap, vUv - uShadowOffset).a` to cast a warm espresso shadow (`#2A1F1D`, `0.24` opacity) + procedural cold-press cotton-paper grain. Luminous glows in the Finale use cheap **additive radial soft-glow sprites**.
3. **100k+ Particle / Per-Character 3D Text Rose (Video 4)**
   - *Risk*: Individual text geometries or 100k+ particles stall mobile vertex/fragment shaders.
   - *Mobile-Safe Equivalent*: **Single-draw-call `InstancedMesh` / `Points` buffer** capped at **2,000 particles on mobile** (`4,500` desktop) driven by a parametric vertex shader, paired with **one pre-baked 1024×1024 typographic petal texture atlas** mapped onto curved low-poly ribbon petals.
4. **Heavy CSS 3D Page-Flip Books & Overlapping `drop-shadow` Stickers (Video 2)**
   - *Risk*: Dozens of animated DOM compositing layers with `filter: drop-shadow` cause severe iOS Safari tile-rasterization jank.
   - *Mobile-Safe Equivalent*: Keep the main journey as **one persistent WebGL 2 `<Canvas>`** interleaved with lightweight semantic HTML cotton-paper letters; isolate keepsake card transitions to native React 19.3 `<ViewTransition share="morph">` (`380ms` GPU-composited).
5. **Third-Party Spotify Embeds & Hover-Only Interactions (Video 3 & Video 5)**
   - *Risk*: Spotify iframes fail under iPhone's hardware silent switch and cannot crossfade with scroll; mouse-hover effects fail on touchscreens.
   - *Mobile-Safe Equivalent*: Self-hosted **Opus/AAC Web Audio API stems** unlocked synchronously inside the Wax Seal tap (`navigator.audioSession.type = 'playback'` + `AudioContext.resume()`), plus **press-and-hold** (Ink Reveal) and **damped gyroscope tilt** (Shadowbox & Candlelight shift) with full touch-only fallbacks.
6. **Three Competing `requestAnimationFrame` Loops**
   - *Risk*: Running Lenis `autoRaf`, GSAP `ticker`, and R3F `frameloop="always"` causes 1-frame WebGL-vs-DOM drift during fast mobile flicks.
   - *Mobile-Safe Equivalent*: **Single Tempus 1.0.0 rAF loop** strictly ordered `order: -1` (Lenis) -> `order: 0` (ScrollTrigger + `gsap.updateRoot(time / 1000)`) -> `order: 1` (R3F `advance(time)`), reading transient scroll/tilt via `useStoryStore.getState()` with zero React `setState` in hot loops.

---

## 3. Distilled Motion & Visual Grammar (Mapped to `src/config/motion-tokens.ts`)

- **Scroll Feel**: `lerp: 0.08`, `syncTouch: false` (preserves crisp native iOS momentum), `touch-action: pan-y`.
- **5-Plane Diorama Parallax Hierarchy**:
  - `layer0_bg` (Sky / Distant Backdrop): `z = -2.4`, scroll multiplier `0.12`, gyro tilt `0.15`
  - `layer1_far` (Horizon / Trees / Architecture): `z = -1.5`, scroll multiplier `0.28`, gyro tilt `0.32`
  - `layer2_mid` (Primary Couple / Subject): `z = -0.6`, scroll multiplier `0.50`, gyro tilt `0.55`
  - `layer3_near` (Mid-Foreground Props / Lanterns / Table): `z = +0.25`, scroll multiplier `0.78`, gyro tilt `0.80`
  - `layer4_fg` (Framing Foliage / Window / Petals / Portal Frame): `z = +1.05`, scroll multiplier `1.18`, gyro tilt `1.05`
- **Paper-Cutout Shadowbox Lighting**: Warm espresso offset shadow (`#2A1F1D`, opacity `0.24`), base UV offset `(0.008, -0.012)` dynamically modulated by phone tilt (`±0.005`), subtle procedural cotton-paper grain (`0.035` intensity).
- **Editorial Pacing**: Letter lines reveal via GSAP `SplitText` (`type: "lines", mask: "lines", autoSplit: true`) at `0.75s` duration / `0.075s` stagger (`power3.out`); handwritten SVG ink signature draws via `DrawSVGPlugin` over `1.4s` (`power2.inOut`).
- **Reduced Motion (`prefers-reduced-motion: reduce`)**: All parallax multipliers collapse to `0`, Lenis smooth scroll disables, gyro tilt disables, ambient particles hide, and scene/letter reveals switch to gentle `0.35s` opacity crossfades.
