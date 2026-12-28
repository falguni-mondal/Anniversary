# Launch Checklist & Asset Swap Guide

## 1. Automated Mobile QA (Run Before Every Deploy)

```bash
npm run check
npm run typecheck
npm run build
npm run test:mobile
```

> First-time Playwright browser install (once per machine):
> `npx playwright install webkit chromium`

---

## 2. Swapping In Your Real Illustrated Layers & Drive Photos

All personal memories, chapter text, layer URLs, and real-photo paths live in **`src/config/story.manifest.ts`** (validated by Zod v4). You never need to edit WebGL shaders or scroll animation code:

1. Generate your 5 transparent RGBA layers (`1024×1536`, 2:3 portrait, couple framed inside the central 55% safe zone) for each chapter.
2. Encode them to **KTX2 (UASTC + Zstd, no mipmaps)** using Khronos KTX-Software 4.4.2+:
   ```bash
   for f in raw_layers/*.png; do
     base=$(basename "$f" .png)
     ktx create --format R8G8B8A8_SRGB --assign-tf srgb --encode uastc --zstd 18 "$f" "ktx2_layers/${base}.ktx2"
     ktx validate --gltf-basisu "ktx2_layers/${base}.ktx2"
   done
   ```
3. Convert your `.HEIC` / large `.jpg` photos from your `Love` Drive folder to lightweight `1024×1536` WebP (`quality 82`).
4. Upload `.ktx2` layers and `.webp` photos to your **Cloudflare R2** bucket (`$0` egress), set `usePlaceholderArtwork: false` in `src/config/story.manifest.ts`, and paste the R2 URLs into each chapter's `layers` and `realPhotoPath`.

---

## 3. Deploying to Vercel Hobby ($0/month)

1. Push the repository to a **private** GitHub repo.
2. Import into Vercel Hobby and set these Environment Variables (matching `.env.example`):
   - `GIFT_PASSPHRASE=2023`
   - `GIFT_AUTH_SECRET=<strong 32-byte random hex>`
   - `NEXT_PUBLIC_R2_BASE_URL=https://pub-<your-bucket>.r2.dev`
   - `NEXT_PUBLIC_ENABLE_DEBUG_HUD=false` (set `true` on Preview only during physical phone QA)

---

## 4. Mandatory 6-Point Physical Phone Sign-Off Checklist

Complete all 6 checks on a real iPhone (Safari) and Android phone (Chrome) over Wi-Fi before sharing the link:

- [ ] **1. Zero Mid-Scroll Refreshes (`?debug` HUD)**: Open the Vercel Preview URL with `?debug`. Scroll vertically while Safari's address bar retracts/expands and confirm `ST refreshes` stays `0` and `textures` stays `<= 15/15`.
- [ ] **2. Low Power Mode 30Hz Stress Pass**: Enable Low Power Mode on iPhone and scroll rapidly end-to-end twice. Confirm zero tab reloads, zero stuck opacity, and smooth fallback.
- [ ] **3. WebGL Context Loss & Recovery**: Trigger `renderer.forceContextLoss()` in Safari Web Inspector; confirm the CSS gradient fallback appears without crashing, then restore with `renderer.forceContextRestore()`.
- [ ] **4. iPhone Silent-Switch Audio & Lock-Screen Resume**: Flip the hardware switch to Silent, tap **"Break the Wax Seal"**, confirm ambient audio plays smoothly, lock the screen for 10 seconds, unlock, and confirm audio + scroll resume cleanly.
- [ ] **5. One-Thumb Ergonomics & Gesture Isolation**: Confirm fast vertical thumb flicks never stall over the WebGL canvas, **"Hold to peek"** never misfires during casual scrolling, and **"Return to Story"** sits comfortably in lower-thumb reach.
- [ ] **6. Private Link Preview & Add to Home Screen**: Send the live URL to yourself in WhatsApp/iMessage to verify the spoiler-free OpenGraph card (`A Sealed Letter For You`), and test **"Add to Home Screen"** for standalone keepsake launch.
