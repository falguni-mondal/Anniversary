'use client';

import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { useLayoutEffect, useMemo, useRef } from 'react';
import {
  BUTTERFLY_PALETTES,
  type ButterflyPalette,
  FLOWER_PALETTES,
  type FlowerPalette,
  PaperButterflyBodySvg,
  PaperButterflyWingSvg,
  type PaperFlowerSpecies,
  PaperFlowerSvg,
  type PaperLeafSpecies,
  PaperLeafSvg,
  type PaperOrigamiKind,
  PaperOrigamiSvg,
  PaperPeacockFeatherSvg,
} from '@/components/diary/PaperCraftArt';
import type { DiaryPageContent } from '@/config/story.manifest';

gsap.registerPlugin(MotionPathPlugin);

interface DiaryPaperCreaturesProps {
  visiblePages: DiaryPageContent[];
  isMobile: boolean;
  isOpeningCover: boolean;
  isPageFlipping: boolean;
  isPromiseSealed: boolean;
}

interface LandingSlot {
  x: number;
  y: number;
  rot: number;
  from: 'left' | 'right' | 'top';
}

interface ButterflySpec {
  id: string;
  palette: ButterflyPalette;
  landX: number;
  landY: number;
  restRotation: number;
  scale: number;
  delay: number;
  fromSide: 'left' | 'right' | 'top';
}

interface FlowerSpec {
  id: string;
  species: PaperFlowerSpecies;
  palette: FlowerPalette;
  landX: number;
  landY: number;
  restRotation: number;
  scale: number;
  delay: number;
}

interface LeafSpec {
  id: string;
  species: PaperLeafSpecies;
  landX: number;
  landY: number;
  restRotation: number;
  scale: number;
  delay: number;
}

interface FeatherSpec {
  id: string;
  landX: number;
  landY: number;
  restRotation: number;
  delay: number;
}

interface OrigamiSpec {
  id: string;
  kind: PaperOrigamiKind;
  landX: number;
  landY: number;
  restRotation: number;
  delay: number;
}

const FLOWER_SPECIES_CYCLE: readonly PaperFlowerSpecies[] = ['rose', 'lotus', 'cosmos', 'marigold'];
const LEAF_SPECIES_CYCLE: readonly PaperLeafSpecies[] = ['maple', 'ginkgo', 'birch', 'peepal'];
const ORIGAMI_CYCLE: readonly PaperOrigamiKind[] = ['swan', 'crane', 'boat', 'heart', 'plane'];

// Butterflies perch strictly on the Polaroid white borders, top washi-tape strip, or just outside the frame — NEVER on the main image or text
const LEFT_PHOTO_PERCH_SLOTS: LandingSlot[] = [
  { x: 25, y: 21, rot: 14, from: 'top' },
  { x: 11, y: 28, rot: 22, from: 'left' },
  { x: 40, y: 28, rot: -20, from: 'top' },
  { x: 11, y: 47, rot: 18, from: 'left' },
  { x: 40, y: 47, rot: -22, from: 'top' },
  { x: 12, y: 63, rot: -18, from: 'left' },
  { x: 39, y: 63, rot: 24, from: 'top' },
  { x: 14, y: 22, rot: 16, from: 'left' },
];

const RIGHT_PHOTO_PERCH_SLOTS: LandingSlot[] = [
  { x: 75, y: 21, rot: -14, from: 'top' },
  { x: 60, y: 28, rot: 20, from: 'top' },
  { x: 89, y: 28, rot: -24, from: 'right' },
  { x: 60, y: 47, rot: 24, from: 'top' },
  { x: 89, y: 47, rot: -18, from: 'right' },
  { x: 61, y: 63, rot: -16, from: 'top' },
  { x: 88, y: 63, rot: 22, from: 'right' },
  { x: 86, y: 22, rot: -16, from: 'right' },
];

// Dedicated mobile single-page Polaroid border & top washi-tape perches — NEVER on the main image or text
const MOBILE_PHOTO_PERCH_SLOTS: LandingSlot[] = [
  { x: 50, y: 21, rot: -12, from: 'top' },
  { x: 16, y: 23, rot: 22, from: 'left' },
  { x: 84, y: 23, rot: -22, from: 'right' },
  { x: 13, y: 42, rot: 18, from: 'left' },
  { x: 87, y: 42, rot: -16, from: 'right' },
  { x: 14, y: 62, rot: -18, from: 'left' },
  { x: 86, y: 62, rot: 20, from: 'right' },
  { x: 66, y: 21, rot: -14, from: 'top' },
];

// PC 2-page spread margin slots — strictly clear of text AND the 4 PC hover-curl corner triangles
const BOTANICAL_SLOTS_PC = [
  { x: 7, y: 34 },
  { x: 93, y: 34 },
  { x: 7, y: 54 },
  { x: 93, y: 54 },
  { x: 7, y: 69 },
  { x: 93, y: 69 },
  { x: 45, y: 15 },
  { x: 55, y: 15 },
  { x: 45, y: 84 },
  { x: 55, y: 84 },
];

// Dedicated mobile single-page outer-corner & mid-edge slots (no hover curl on mobile, clear of centered titles & captions)
const BOTANICAL_SLOTS_MOBILE = [
  { x: 11, y: 13 },
  { x: 89, y: 13 },
  { x: 11, y: 89 },
  { x: 89, y: 89 },
  { x: 9, y: 48 },
  { x: 91, y: 48 },
];

/**
 * Collision-free spatial picker: chooses the first candidate slot whose final (x, y)
 * is at least `minDist` percentage units away from every already-placed element on the spread.
 */
function pickFreeSlot<T extends { x: number; y: number }>(
  candidates: readonly T[],
  startIdx: number,
  placed: Array<{ x: number; y: number }>,
  minDist: number,
): T {
  const n = candidates.length;
  const start = ((startIdx % n) + n) % n;
  for (let offset = 0; offset < n; offset++) {
    const cand = candidates[(start + offset) % n];
    const collides = placed.some((p) => Math.hypot(p.x - cand.x, p.y - cand.y) < minDist);
    if (!collides) {
      placed.push({ x: cand.x, y: cand.y });
      return cand;
    }
  }
  let best = candidates[start];
  let bestDist = -1;
  for (let offset = 0; offset < n; offset++) {
    const cand = candidates[(start + offset) % n];
    const nearest = placed.reduce(
      (min, p) => Math.min(min, Math.hypot(p.x - cand.x, p.y - cand.y)),
      Infinity,
    );
    if (nearest > bestDist) {
      bestDist = nearest;
      best = cand;
    }
  }
  placed.push({ x: best.x, y: best.y });
  return best;
}

// Zero-per-frame-blur soft radial ground shadow
const SOFT_SHADOW_STYLE = {
  background:
    'radial-gradient(ellipse at center, rgba(29,16,8,0.46) 0%, rgba(29,16,8,0.2) 46%, rgba(29,16,8,0) 74%)',
} as const;

// Static GPU-cached optical blur style (rasterized ONCE, crossfaded via pure GPU opacity — 0ms mobile blur lag)
const STATIC_BLUR_STYLE = {
  filter: 'blur(4px)',
} as const;

// Initial hidden state baked into JSX so elements NEVER flash at top-left (0, 0) on mount or cleanup
const INITIAL_HIDDEN_STYLE = {
  opacity: 0,
  visibility: 'hidden' as const,
};

/**
 * Animated overlay sitting directly over the open diary spread (`pointer-events-none`).
 * Real-world top-down Z-axis (~5cm above the page) descent with GPU-cached optical rack-focus:
 * - Peacock feather (Morpankh): ONLY on Page 1, ch7-2 page, and Closing Vow page when sealed.
 * - Detailed veined 3D butterflies: different colors & resting positions on every page.
 * - Full multi-layered flowers (rose, lotus, cosmos, marigold) in different colors per page.
 * - Alternating real botanical leaves (maple, ginkgo, birch, peepal) & folded origami keepsakes
 *   (swan, crane, boat, folded heart, heart-plane) — keeping page density clean and uncluttered.
 */
export function DiaryPaperCreatures({
  visiblePages,
  isMobile,
  isOpeningCover,
  isPageFlipping,
  isPromiseSealed,
}: DiaryPaperCreaturesProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  const primaryPage = visiblePages[0];
  const spreadKey = visiblePages.map((p) => p.pageNumber).join('-');

  // Identify the 3 sacred Peacock Feather triggers
  const hasPageOne = visiblePages.some((p) => p.pageNumber === 1);
  const hasCh72Page = visiblePages.some((p) => p.photos.some((ph) => ph.id === 'ch7-2'));
  const hasClosingVowPage = visiblePages.some((p) => Boolean(p.isClosingVowPage));

  const scene = useMemo(() => {
    const pageNum = primaryPage?.pageNumber ?? 1;
    const chapterNum = primaryPage?.chapterNumber ?? 1;

    const feathers: FeatherSpec[] = [];
    if (hasPageOne) {
      feathers.push({
        id: `feather-p1-${spreadKey}`,
        landX: isMobile ? 85 : 44,
        landY: isMobile ? 80 : 56,
        restRotation: isMobile ? -16 : -12,
        delay: 0.22,
      });
    }
    if (hasCh72Page) {
      feathers.push({
        id: `feather-ch72-${spreadKey}`,
        landX: isMobile ? 85 : 56,
        landY: isMobile ? 80 : 56,
        restRotation: isMobile ? -14 : -10,
        delay: 0.25,
      });
    }
    if (hasClosingVowPage && isPromiseSealed) {
      feathers.push({
        id: `feather-sealed-${spreadKey}`,
        landX: isMobile ? 15 : 57,
        landY: isMobile ? 76 : 66,
        restRotation: isMobile ? 18 : 14,
        delay: 0.12,
      });
    }

    const butterflies: ButterflySpec[] = [];
    const flowers: FlowerSpec[] = [];
    const leaves: LeafSpec[] = [];
    let origami: OrigamiSpec | null = null;

    // Track all placed coordinates on this spread so NO two papercraft elements ever overlap
    const placed: Array<{ x: number; y: number }> = feathers.map((f) => ({
      x: f.landX,
      y: f.landY,
    }));
    const minSep = isMobile ? 20 : 16;

    if (hasPageOne) {
      // Page 1: Dedicated mobile vs PC placement (strictly clear of text & PC corner-curl zones)
      flowers.push({
        id: `fl-p1-${spreadKey}`,
        species: 'rose',
        palette: FLOWER_PALETTES[0],
        landX: isMobile ? 12 : 7,
        landY: isMobile ? 88 : 66,
        restRotation: -18,
        scale: isMobile ? 0.86 : 0.98,
        delay: 0.6,
      });
      leaves.push({
        id: `lf-p1-${spreadKey}`,
        species: 'maple',
        landX: isMobile ? 12 : 7,
        landY: isMobile ? 13 : 34,
        restRotation: 24,
        scale: isMobile ? 0.82 : 0.94,
        delay: 0.85,
      });
      butterflies.push({
        id: `bf-p1-r-${spreadKey}`,
        palette: BUTTERFLY_PALETTES[1],
        landX: isMobile ? 84 : 88,
        landY: isMobile ? 23 : 28,
        restRotation: -22,
        scale: isMobile ? 0.84 : 0.94,
        delay: 0.82,
        fromSide: 'right',
      });
    } else if (hasClosingVowPage) {
      // Closing vow: Dedicated mobile 4-corner perimeter vs PC Page 39/40 margins
      butterflies.push({
        id: `bf-vow-${spreadKey}`,
        palette: BUTTERFLY_PALETTES[3],
        landX: isMobile ? 87 : 44,
        landY: isMobile ? 14 : 28,
        restRotation: -18,
        scale: isMobile ? 0.82 : 0.94,
        delay: 0.28,
        fromSide: 'right',
      });
      flowers.push({
        id: `fl-vow-1-${spreadKey}`,
        species: 'rose',
        palette: FLOWER_PALETTES[1],
        landX: isMobile ? 88 : 93,
        landY: isMobile ? 88 : 66,
        restRotation: 16,
        scale: isMobile ? 0.84 : 0.98,
        delay: 0.42,
      });
      if (isPromiseSealed) {
        flowers.push({
          id: `fl-seal-2-${spreadKey}`,
          species: 'lotus',
          palette: FLOWER_PALETTES[2],
          landX: isMobile ? 13 : 93,
          landY: isMobile ? 14 : 34,
          restRotation: -22,
          scale: isMobile ? 0.82 : 0.94,
          delay: 0.28,
        });
        origami = {
          id: `origami-seal-${spreadKey}`,
          kind: 'swan',
          landX: isMobile ? 88 : 75,
          landY: isMobile ? 48 : 24,
          restRotation: -8,
          delay: 0.45,
        };
      }
    } else if (hasCh72Page) {
      // ch7-2 forever promise page: Dedicated mobile corner framing vs PC spread margins
      butterflies.push({
        id: `bf-ch72-${spreadKey}`,
        palette: BUTTERFLY_PALETTES[0],
        landX: isMobile ? 16 : 88,
        landY: isMobile ? 23 : 28,
        restRotation: 22,
        scale: isMobile ? 0.84 : 0.95,
        delay: 0.45,
        fromSide: isMobile ? 'left' : 'right',
      });
      flowers.push({
        id: `fl-ch72-${spreadKey}`,
        species: 'marigold',
        palette: FLOWER_PALETTES[2],
        landX: isMobile ? 12 : 93,
        landY: isMobile ? 88 : 66,
        restRotation: -16,
        scale: isMobile ? 0.84 : 0.96,
        delay: 0.62,
      });
      leaves.push({
        id: `lf-ch72-${spreadKey}`,
        species: 'peepal',
        landX: isMobile ? 88 : 93,
        landY: isMobile ? 13 : 42,
        restRotation: 22,
        scale: isMobile ? 0.8 : 0.92,
        delay: 0.82,
      });
    } else {
      // Regular story spreads: mathematically mapped non-overlapping positions
      const spreadIdx = isMobile ? pageNum : Math.floor((pageNum - 1) / 2);
      const origamiMode = spreadIdx % 3; // 1 = replace leaf, 2 = replace a flower, 0 = botanical only
      const bSlots = isMobile ? BOTANICAL_SLOTS_MOBILE : BOTANICAL_SLOTS_PC;
      const flSeed = pageNum * 3 + chapterNum;

      // 1. Place outer-margin Flowers, Origami & Leaves first with strict Euclidean separation
      const flSpecies = FLOWER_SPECIES_CYCLE[(pageNum + chapterNum) % FLOWER_SPECIES_CYCLE.length];
      const flPalette = FLOWER_PALETTES[(pageNum * 3 + chapterNum * 2) % FLOWER_PALETTES.length];

      if (origamiMode !== 2 || !isMobile) {
        const slot = pickFreeSlot(bSlots, flSeed, placed, minSep);
        flowers.push({
          id: `fl-a-${spreadKey}`,
          species: flSpecies,
          palette: flPalette,
          landX: slot.x,
          landY: slot.y,
          restRotation: -28 + ((pageNum * 19) % 56),
          scale: isMobile ? 0.86 : 0.96,
          delay: 0.42,
        });
      }

      if (!isMobile && origamiMode !== 2) {
        const slot = pickFreeSlot(bSlots, flSeed + 3, placed, minSep);
        flowers.push({
          id: `fl-b-${spreadKey}`,
          species: FLOWER_SPECIES_CYCLE[(pageNum + chapterNum + 2) % FLOWER_SPECIES_CYCLE.length],
          palette: FLOWER_PALETTES[(pageNum * 3 + chapterNum * 2 + 4) % FLOWER_PALETTES.length],
          landX: slot.x,
          landY: slot.y,
          restRotation: -24 + ((pageNum * 23) % 48),
          scale: 0.84,
          delay: 0.72,
        });
      }

      if (origamiMode === 1 || origamiMode === 2) {
        const origamiOrder = Math.max(0, spreadIdx - Math.floor(spreadIdx / 3) - 1);
        const kind = ORIGAMI_CYCLE[origamiOrder % ORIGAMI_CYCLE.length];
        const oSlot = pickFreeSlot(bSlots, flSeed + 5, placed, minSep);
        origami = {
          id: `origami-${kind}-${spreadKey}`,
          kind,
          landX: oSlot.x,
          landY: oSlot.y,
          restRotation:
            kind === 'boat'
              ? 0
              : kind === 'swan'
                ? -6 + (pageNum % 12)
                : -16 + ((pageNum * 11) % 32),
          delay: 0.48,
        };
      }

      if (origamiMode !== 1) {
        const lfSlot = pickFreeSlot(bSlots, flSeed + 6, placed, minSep);
        const lfSpecies = LEAF_SPECIES_CYCLE[(pageNum + chapterNum) % LEAF_SPECIES_CYCLE.length];
        leaves.push({
          id: `lf-a-${spreadKey}`,
          species: lfSpecies,
          landX: lfSlot.x,
          landY: lfSlot.y,
          restRotation: -32 + ((pageNum * 17) % 64),
          scale: isMobile ? 0.84 : 0.94,
          delay: 0.56,
        });
      }

      // 2. Place Photo-Perched Butterflies (closer to / resting on Polaroid photo edges; 3 butterflies on select spreads)
      const pIdxA = (pageNum * 3 + chapterNum) % BUTTERFLY_PALETTES.length;
      const pIdxB = (pIdxA + 3) % BUTTERFLY_PALETTES.length;
      const pIdxC = (pIdxA + 5) % BUTTERFLY_PALETTES.length;

      if (isMobile) {
        const slotA = pickFreeSlot(
          MOBILE_PHOTO_PERCH_SLOTS,
          pageNum * 3 + chapterNum,
          placed,
          minSep,
        );
        butterflies.push({
          id: `bf-a-${spreadKey}`,
          palette: BUTTERFLY_PALETTES[pIdxA],
          landX: slotA.x,
          landY: slotA.y,
          restRotation: slotA.rot,
          scale: 0.84,
          delay: 0.22,
          fromSide: slotA.from,
        });

        if (pageNum % 2 === 0 || pageNum % 3 === 0) {
          const slotB = pickFreeSlot(
            MOBILE_PHOTO_PERCH_SLOTS,
            pageNum * 3 + chapterNum + 3,
            placed,
            minSep,
          );
          butterflies.push({
            id: `bf-b-${spreadKey}`,
            palette: BUTTERFLY_PALETTES[pIdxB],
            landX: slotB.x,
            landY: slotB.y,
            restRotation: slotB.rot,
            scale: 0.78,
            delay: 0.54,
            fromSide: slotB.from,
          });
        }

        if (pageNum % 4 === 0) {
          const slotC = pickFreeSlot(
            MOBILE_PHOTO_PERCH_SLOTS,
            pageNum * 3 + chapterNum + 6,
            placed,
            minSep,
          );
          butterflies.push({
            id: `bf-c-${spreadKey}`,
            palette: BUTTERFLY_PALETTES[pIdxC],
            landX: slotC.x,
            landY: slotC.y,
            restRotation: slotC.rot,
            scale: 0.72,
            delay: 0.86,
            fromSide: slotC.from,
          });
        }
      } else {
        const leftSlot = pickFreeSlot(
          LEFT_PHOTO_PERCH_SLOTS,
          pageNum * 5 + chapterNum * 2,
          placed,
          minSep,
        );
        const rightSlot = pickFreeSlot(
          RIGHT_PHOTO_PERCH_SLOTS,
          pageNum * 7 + chapterNum * 3 + 2,
          placed,
          minSep,
        );

        butterflies.push(
          {
            id: `bf-a-${spreadKey}`,
            palette: BUTTERFLY_PALETTES[pIdxA],
            landX: leftSlot.x,
            landY: leftSlot.y,
            restRotation: leftSlot.rot,
            scale: 0.94,
            delay: 0.22,
            fromSide: leftSlot.from,
          },
          {
            id: `bf-b-${spreadKey}`,
            palette: BUTTERFLY_PALETTES[pIdxB],
            landX: rightSlot.x,
            landY: rightSlot.y,
            restRotation: rightSlot.rot,
            scale: 0.87,
            delay: 0.54,
            fromSide: rightSlot.from,
          },
        );

        // Add a 3rd smaller butterfly perched on another photo corner on every 3rd spread
        if (spreadIdx % 3 === 0) {
          const thirdPool = spreadIdx % 2 === 0 ? LEFT_PHOTO_PERCH_SLOTS : RIGHT_PHOTO_PERCH_SLOTS;
          const thirdSlot = pickFreeSlot(thirdPool, pageNum * 3 + chapterNum + 4, placed, minSep);
          butterflies.push({
            id: `bf-c-${spreadKey}`,
            palette: BUTTERFLY_PALETTES[pIdxC],
            landX: thirdSlot.x,
            landY: thirdSlot.y,
            restRotation: thirdSlot.rot,
            scale: 0.76,
            delay: 0.86,
            fromSide: thirdSlot.from,
          });
        }
      }
    }

    return { feathers, butterflies, flowers, leaves, origami };
  }, [
    primaryPage,
    spreadKey,
    isMobile,
    hasPageOne,
    hasCh72Page,
    hasClosingVowPage,
    isPromiseSealed,
  ]);

  // useLayoutEffect runs BEFORE browser paint & intentionally omits isPageFlipping from deps:
  // - When a flip begins (isPageFlipping -> true), old elements stay frozen in place while the
  //   parent stage smoothly fades opacity 1 -> 0 in 150ms (NEVER snapping to top-left 0,0!).
  // - When the flip ends & scene updates to the new spread, new elements start hidden in JSX
  //   (opacity: 0; visibility: hidden) and animate cleanly into place on the first frame.
  useLayoutEffect(() => {
    if (isOpeningCover) return;
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const rect = stage.getBoundingClientRect();
    const w = Math.max(rect.width, 320);
    const h = Math.max(rect.height, 460);

    const runRackFocus = (tl: gsap.core.Timeline, root: HTMLElement, duration: number) => {
      const blurLayer = root.querySelector<HTMLElement>('[data-blur-layer="true"]');
      const sharpLayer = root.querySelector<HTMLElement>('[data-sharp-layer="true"]');
      if (blurLayer && sharpLayer) {
        gsap.set(blurLayer, { autoAlpha: 0.94 });
        gsap.set(sharpLayer, { autoAlpha: 0.06 });
        tl.to(
          blurLayer,
          { autoAlpha: 0, duration: duration * 0.88, ease: 'power2.inOut' },
          duration * 0.08,
        ).to(
          sharpLayer,
          { autoAlpha: 1, duration: duration * 0.86, ease: 'power2.inOut' },
          duration * 0.1,
        );
      }
    };

    const setReducedFocus = (root: HTMLElement) => {
      const blurLayer = root.querySelector<HTMLElement>('[data-blur-layer="true"]');
      const sharpLayer = root.querySelector<HTMLElement>('[data-sharp-layer="true"]');
      if (blurLayer) gsap.set(blurLayer, { autoAlpha: 0 });
      if (sharpLayer) gsap.set(sharpLayer, { autoAlpha: 1 });
    };

    const ctx = gsap.context(() => {
      // 1. PEACOCK FEATHER — REAL FALLING-FEATHER AERODYNAMICS (CUSP-HANG + PHASE-LAGGED PITCH + SETTLE)
      scene.feathers.forEach((feather) => {
        const featherEl = stage.querySelector<HTMLElement>(`[data-paper-feather="${feather.id}"]`);
        if (!featherEl) return;
        const bodyEl = featherEl.querySelector<HTMLElement>('[data-feather-body="true"]');
        const shadowEl = featherEl.querySelector<HTMLElement>('[data-feather-shadow="true"]');

        const endX = (feather.landX / 100) * w;
        const endY = (feather.landY / 100) * h;

        if (prefersReduced) {
          gsap.set(featherEl, {
            x: endX,
            y: endY,
            rotation: feather.restRotation,
            scale: 1,
            autoAlpha: 1,
          });
          setReducedFocus(featherEl);
          return;
        }

        const swingDir = feather.landX > 50 ? -1 : 1;

        gsap.set(featherEl, {
          x: endX - swingDir * 44,
          y: endY - 26,
          rotation: feather.restRotation - swingDir * 24,
          scale: 1.66,
          autoAlpha: 0,
        });
        if (bodyEl) gsap.set(bodyEl, { rotateX: 18, rotateY: swingDir * -22 });
        if (shadowEl) gsap.set(shadowEl, { x: 34, y: 40, scale: 1.24, opacity: 0.1 });

        const ftl = gsap.timeline({ delay: feather.delay });
        ftl.to(featherEl, { autoAlpha: 1, duration: 0.28, ease: 'power1.out' }, 0);
        runRackFocus(ftl, featherEl, 3.05);

        ftl.to(
          featherEl,
          {
            keyframes: [
              {
                x: endX + swingDir * 38,
                y: endY - 19,
                rotation: feather.restRotation + swingDir * 16,
                scale: 1.46,
                duration: 0.64,
                ease: 'power1.inOut',
              },
              {
                x: endX + swingDir * 41,
                y: endY - 20.5,
                rotation: feather.restRotation + swingDir * 24,
                scale: 1.48,
                duration: 0.2,
                ease: 'sine.out',
              },
              {
                x: endX - swingDir * 25,
                y: endY - 11,
                rotation: feather.restRotation - swingDir * 12,
                scale: 1.25,
                duration: 0.62,
                ease: 'power1.inOut',
              },
              {
                x: endX - swingDir * 27,
                y: endY - 12,
                rotation: feather.restRotation - swingDir * 17,
                scale: 1.265,
                duration: 0.18,
                ease: 'sine.out',
              },
              {
                x: endX + swingDir * 11,
                y: endY - 4,
                rotation: feather.restRotation + swingDir * 6.5,
                scale: 1.09,
                duration: 0.56,
                ease: 'power1.inOut',
              },
              {
                x: endX - swingDir * 2,
                y: endY - 0.5,
                rotation: feather.restRotation + swingDir * 2.4,
                scale: 1.015,
                duration: 0.42,
                ease: 'power2.out',
              },
              {
                x: endX,
                y: endY,
                rotation: feather.restRotation - swingDir * 0.8,
                scale: 1,
                duration: 0.24,
                ease: 'sine.inOut',
              },
              {
                x: endX,
                y: endY,
                rotation: feather.restRotation,
                scale: 1,
                duration: 0.22,
                ease: 'power1.out',
              },
            ],
          },
          0,
        );

        if (bodyEl) {
          ftl.to(
            bodyEl,
            {
              keyframes: [
                { rotateX: 11, rotateY: swingDir * 12, duration: 0.64, ease: 'power1.inOut' },
                { rotateX: 22, rotateY: swingDir * 26, duration: 0.2, ease: 'power2.out' },
                { rotateX: 8, rotateY: swingDir * -10, duration: 0.62, ease: 'power1.inOut' },
                { rotateX: 16, rotateY: swingDir * -18, duration: 0.18, ease: 'power2.out' },
                { rotateX: 7, rotateY: swingDir * 8, duration: 0.56, ease: 'power1.inOut' },
                { rotateX: 4, rotateY: swingDir * -2, duration: 0.42, ease: 'power2.out' },
                { rotateX: 0, rotateY: 0, duration: 0.44, ease: 'power2.out' },
              ],
            },
            0,
          );
        }

        if (shadowEl) {
          ftl.to(
            shadowEl,
            { x: 3, y: 4, scale: 0.96, opacity: 0.36, duration: 3.05, ease: 'power2.out' },
            0,
          );
        }

        ftl.to(featherEl, {
          rotation: feather.restRotation + 1.5,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // 2. LAYERED 3D PAPER BUTTERFLIES — Z-AXIS DESCENT WITH RACK FOCUS + VARIED SPOTS
      scene.butterflies.forEach((bf, idx) => {
        const el = stage.querySelector<HTMLElement>(`[data-paper-bf="${bf.id}"]`);
        if (!el) return;

        const leftWings = el.querySelectorAll<HTMLElement>('[data-wing="left"]');
        const rightWings = el.querySelectorAll<HTMLElement>('[data-wing="right"]');
        const shadow = el.querySelector<HTMLElement>('[data-bf-shadow="true"]');

        const endX = (bf.landX / 100) * w;
        const endY = (bf.landY / 100) * h;

        if (prefersReduced) {
          gsap.set(el, {
            x: endX,
            y: endY,
            rotation: bf.restRotation,
            scale: bf.scale,
            autoAlpha: 1,
          });
          setReducedFocus(el);
          gsap.set(leftWings, { rotateY: 22 });
          gsap.set(rightWings, { rotateY: -22 });
          return;
        }

        const startX =
          bf.fromSide === 'left'
            ? Math.max(endX - 115, -35)
            : bf.fromSide === 'right'
              ? Math.min(endX + 115, w + 35)
              : endX + (idx % 2 === 0 ? -75 : 75);
        const startY =
          bf.fromSide === 'top' ? Math.max(endY - 95, -25) : endY + (bf.landY < 50 ? -52 : 52);

        const mid1X = startX + (endX - startX) * 0.42 + (bf.fromSide === 'left' ? 32 : -32);
        const mid1Y = startY + (endY - startY) * 0.36 + (idx % 2 === 0 ? -38 : 34);
        const mid2X = startX + (endX - startX) * 0.78 + (bf.fromSide === 'left' ? -18 : 18);
        const mid2Y = endY + (bf.landY < 50 ? 22 : -22);

        gsap.set(el, { x: startX, y: startY, scale: bf.scale * 1.54, autoAlpha: 0 });
        if (shadow) gsap.set(shadow, { x: 28, y: 34, scale: 1.2, opacity: 0.1 });

        gsap.set(leftWings, { rotateY: 12 });
        gsap.set(rightWings, { rotateY: -12 });
        const flightFlapLeft = gsap.to(leftWings, {
          rotateY: 70,
          duration: 0.115,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: bf.delay,
        });
        const flightFlapRight = gsap.to(rightWings, {
          rotateY: -70,
          duration: 0.115,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: bf.delay,
        });

        const flightDuration = 1.95 + idx * 0.2;
        const btl = gsap.timeline({ delay: bf.delay });

        btl.to(el, { autoAlpha: 1, duration: 0.24, ease: 'power1.out' }, 0);
        runRackFocus(btl, el, flightDuration);

        btl
          .to(
            el,
            {
              duration: flightDuration,
              ease: 'power2.inOut',
              motionPath: {
                path: [
                  { x: startX, y: startY },
                  { x: mid1X, y: mid1Y },
                  { x: mid2X, y: mid2Y },
                  { x: endX, y: endY },
                ],
                curviness: 1.5,
                autoRotate: 90,
              },
            },
            0,
          )
          .to(el, { scale: bf.scale, duration: flightDuration, ease: 'power2.out' }, 0);

        if (shadow) {
          btl.to(
            shadow,
            {
              x: 2,
              y: 4,
              scale: 0.95,
              opacity: 0.34,
              duration: flightDuration,
              ease: 'power2.out',
            },
            0,
          );
        }

        btl.to(el, {
          rotation: bf.restRotation,
          duration: 0.36,
          ease: 'power2.out',
          onStart: () => {
            flightFlapLeft.kill();
            flightFlapRight.kill();
            const restTl = gsap.timeline({ repeat: -1, repeatDelay: 1.6 + idx * 0.9 });
            restTl
              .to(leftWings, { rotateY: 56, duration: 0.75, ease: 'sine.inOut' }, 0)
              .to(rightWings, { rotateY: -56, duration: 0.75, ease: 'sine.inOut' }, 0)
              .to(leftWings, { rotateY: 18, duration: 0.95, ease: 'sine.inOut' }, 0.85)
              .to(rightWings, { rotateY: -18, duration: 0.95, ease: 'sine.inOut' }, 0.85);
          },
        });
      });

      // 3. FULL BOTANICAL FLOWERS — Z-AXIS FLOAT FROM ~5CM ABOVE WITH RACK FOCUS
      scene.flowers.forEach((flower, idx) => {
        const el = stage.querySelector<HTMLElement>(`[data-paper-flower="${flower.id}"]`);
        if (!el) return;
        const bodyEl = el.querySelector<HTMLElement>('[data-flower-body="true"]');
        const shadowEl = el.querySelector<HTMLElement>('[data-flower-shadow="true"]');

        const endX = (flower.landX / 100) * w;
        const endY = (flower.landY / 100) * h;

        if (prefersReduced) {
          gsap.set(el, {
            x: endX,
            y: endY,
            rotation: flower.restRotation,
            scale: flower.scale,
            autoAlpha: 1,
          });
          setReducedFocus(el);
          return;
        }

        const dir = idx % 2 === 0 ? 1 : -1;
        gsap.set(el, {
          x: endX - dir * 30,
          y: endY - 22,
          rotation: flower.restRotation - dir * 48,
          scale: flower.scale * 1.62,
          autoAlpha: 0,
        });
        if (bodyEl) gsap.set(bodyEl, { rotateX: 22, rotateY: dir * -18 });
        if (shadowEl) gsap.set(shadowEl, { x: 26, y: 30, scale: 1.24, opacity: 0.1 });

        const ftl = gsap.timeline({ delay: flower.delay });
        ftl.to(el, { autoAlpha: 1, duration: 0.28, ease: 'power1.out' }, 0);
        runRackFocus(ftl, el, 2.05);

        ftl.to(
          el,
          {
            keyframes: [
              {
                x: endX + dir * 20,
                y: endY - 12,
                rotation: flower.restRotation + dir * 24,
                scale: flower.scale * 1.38,
                duration: 0.72,
                ease: 'power1.inOut',
              },
              {
                x: endX - dir * 10,
                y: endY - 4,
                rotation: flower.restRotation - dir * 10,
                scale: flower.scale * 1.14,
                duration: 0.68,
                ease: 'power1.inOut',
              },
              {
                x: endX,
                y: endY,
                rotation: flower.restRotation,
                scale: flower.scale,
                duration: 0.65,
                ease: 'power2.out',
              },
            ],
          },
          0,
        );

        if (bodyEl) {
          ftl.to(
            bodyEl,
            {
              keyframes: [
                { rotateX: 14, rotateY: dir * 14, duration: 0.72, ease: 'sine.inOut' },
                { rotateX: 6, rotateY: dir * -7, duration: 0.68, ease: 'sine.inOut' },
                { rotateX: 0, rotateY: 0, duration: 0.65, ease: 'power2.out' },
              ],
            },
            0,
          );
        }

        if (shadowEl) {
          ftl.to(
            shadowEl,
            { x: 2, y: 3, scale: 0.95, opacity: 0.32, duration: 2.05, ease: 'power2.out' },
            0,
          );
        }
      });

      // 4. DIVERSE BOTANICAL LEAVES (MAPLE, GINKGO, BIRCH, PEEPAL) — CUSP-HANG AERODYNAMICS
      scene.leaves.forEach((leaf, idx) => {
        const el = stage.querySelector<HTMLElement>(`[data-paper-leaf="${leaf.id}"]`);
        if (!el) return;
        const bodyEl = el.querySelector<HTMLElement>('[data-leaf-body="true"]');
        const shadowEl = el.querySelector<HTMLElement>('[data-leaf-shadow="true"]');

        const endX = (leaf.landX / 100) * w;
        const endY = (leaf.landY / 100) * h;

        if (prefersReduced) {
          gsap.set(el, {
            x: endX,
            y: endY,
            rotation: leaf.restRotation,
            scale: leaf.scale,
            autoAlpha: 1,
          });
          setReducedFocus(el);
          return;
        }

        const dir = idx % 2 === 0 ? -1 : 1;
        gsap.set(el, {
          x: endX - dir * 36,
          y: endY - 24,
          rotation: leaf.restRotation - dir * 72,
          scale: leaf.scale * 1.65,
          autoAlpha: 0,
        });
        if (bodyEl) gsap.set(bodyEl, { rotateX: 28, rotateY: dir * -26 });
        if (shadowEl) gsap.set(shadowEl, { x: 28, y: 32, scale: 1.24, opacity: 0.1 });

        const ltl = gsap.timeline({ delay: leaf.delay });
        ltl.to(el, { autoAlpha: 1, duration: 0.28, ease: 'power1.out' }, 0);
        runRackFocus(ltl, el, 2.35);

        ltl.to(
          el,
          {
            keyframes: [
              {
                x: endX + dir * 28,
                y: endY - 15,
                rotation: leaf.restRotation + dir * 28,
                scale: leaf.scale * 1.4,
                duration: 0.68,
                ease: 'power1.inOut',
              },
              {
                x: endX + dir * 30,
                y: endY - 16,
                rotation: leaf.restRotation + dir * 38,
                scale: leaf.scale * 1.42,
                duration: 0.18,
                ease: 'sine.out',
              },
              {
                x: endX - dir * 14,
                y: endY - 6,
                rotation: leaf.restRotation - dir * 14,
                scale: leaf.scale * 1.15,
                duration: 0.66,
                ease: 'power1.inOut',
              },
              {
                x: endX + dir * 2,
                y: endY - 0.5,
                rotation: leaf.restRotation + dir * 3,
                scale: leaf.scale * 1.015,
                duration: 0.48,
                ease: 'power2.out',
              },
              {
                x: endX,
                y: endY,
                rotation: leaf.restRotation,
                scale: leaf.scale,
                duration: 0.35,
                ease: 'sine.out',
              },
            ],
          },
          0,
        );

        if (bodyEl) {
          ltl.to(
            bodyEl,
            {
              keyframes: [
                { rotateX: 16, rotateY: dir * 18, duration: 0.68, ease: 'power1.inOut' },
                { rotateX: 26, rotateY: dir * 30, duration: 0.18, ease: 'power2.out' },
                { rotateX: 10, rotateY: dir * -14, duration: 0.66, ease: 'power1.inOut' },
                { rotateX: 4, rotateY: dir * 3, duration: 0.48, ease: 'power2.out' },
                { rotateX: 0, rotateY: 0, duration: 0.35, ease: 'power2.out' },
              ],
            },
            0,
          );
        }

        if (shadowEl) {
          ltl.to(
            shadowEl,
            { x: 2, y: 4, scale: 0.96, opacity: 0.32, duration: 2.35, ease: 'power2.out' },
            0,
          );
        }
      });

      // 5. FOLDED ORIGAMI KEEPSAKES — CRAFT-SPECIFIC PHYSICS:
      // - Crane & Swan: fly in gracefully from above/side with banked 3D glide -> soft touchdown -> resting bob
      // - Boat: stays ON the paper surface (no Z-axis air drop), sailing gently here & there across the page margin
      // - Plane: crisp banked swoop from ~5cm above -> skims onto the paper & slides to a stop
      // - Heart: soft drifting tumble from ~5cm above -> settles with a subtle paper heartbeat
      if (scene.origami) {
        const origami = scene.origami;
        const el = stage.querySelector<HTMLElement>(`[data-paper-origami="${origami.id}"]`);
        if (el) {
          const bodyEl = el.querySelector<HTMLElement>('[data-origami-body="true"]');
          const shadow = el.querySelector<HTMLElement>('[data-origami-shadow="true"]');
          const endX = (origami.landX / 100) * w;
          const endY = (origami.landY / 100) * h;

          if (prefersReduced) {
            gsap.set(el, {
              x: endX,
              y: endY,
              rotation: origami.restRotation,
              scale: 1,
              autoAlpha: 1,
            });
            setReducedFocus(el);
          } else if (origami.kind === 'boat') {
            // Paper boat stays directly on the page surface (zero Z-axis lift/blur) and sails gently here & there
            setReducedFocus(el);
            const dir = origami.landX > 50 ? -1 : 1;
            const clampX = (v: number) => Math.max(w * 0.06, Math.min(w * 0.94, v));
            const clampY = (v: number) => Math.max(h * 0.09, Math.min(h * 0.91, v));

            const startX = clampX(endX - dir * 32);
            const startY = clampY(endY + 4);
            const wp1X = clampX(endX + dir * 24);
            const wp1Y = clampY(endY - 12);
            const wp2X = clampX(endX - dir * 18);
            const wp2Y = clampY(endY + 10);
            const wp3X = clampX(endX + dir * 32);
            const wp3Y = clampY(endY + 5);

            gsap.set(el, { x: startX, y: startY, rotation: -3, scale: 1, autoAlpha: 0 });
            if (bodyEl) gsap.set(bodyEl, { rotateX: 0, rotateY: 0 });
            if (shadow) gsap.set(shadow, { x: 2, y: 4, scale: 0.96, opacity: 0.34 });

            const otl = gsap.timeline({ delay: origami.delay });
            otl.to(el, { autoAlpha: 1, duration: 0.55, ease: 'power1.out' }, 0);
            otl.to(el, { x: endX, y: endY, duration: 1.5, ease: 'sine.inOut' }, 0);

            // Continuous calm sailing drift across the page margin
            otl.to(el, {
              keyframes: [
                { x: wp1X, y: wp1Y, duration: 3.4, ease: 'sine.inOut' },
                { x: wp2X, y: wp2Y, duration: 3.8, ease: 'sine.inOut' },
                { x: wp3X, y: wp3Y, duration: 3.6, ease: 'sine.inOut' },
                { x: endX, y: endY, duration: 3.2, ease: 'sine.inOut' },
              ],
              repeat: -1,
            });

            // Gentle hull rocking on imaginary paper ripples
            gsap.to(el, {
              rotation: 5.5,
              duration: 1.9,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              delay: origami.delay,
            });
          } else if (origami.kind === 'crane' || origami.kind === 'swan') {
            // Flying origami birds (crane & swan): swoop in from above/side with banked wings -> soft landing
            const fromRight = origami.landX > 50;
            const dir = fromRight ? -1 : 1;
            const startX = fromRight ? Math.min(endX + 135, w + 36) : Math.max(endX - 135, -36);
            const startY = Math.max(endY - 78, -24);

            gsap.set(el, {
              x: startX,
              y: startY,
              rotation: origami.restRotation - dir * 18,
              scale: 1.56,
              autoAlpha: 0,
            });
            if (bodyEl) gsap.set(bodyEl, { rotateX: 16, rotateY: dir * -22 });
            if (shadow) gsap.set(shadow, { x: 30, y: 36, scale: 1.24, opacity: 0.1 });

            const otl = gsap.timeline({ delay: origami.delay });
            otl.to(el, { autoAlpha: 1, duration: 0.26, ease: 'power1.out' }, 0);
            runRackFocus(otl, el, 2.05);

            otl
              .to(
                el,
                {
                  duration: 2.05,
                  ease: 'power2.out',
                  scale: 1,
                  motionPath: {
                    path: [
                      { x: startX, y: startY },
                      { x: startX + (endX - startX) * 0.42, y: endY - 48 },
                      { x: startX + (endX - startX) * 0.78, y: endY + 12 },
                      { x: endX, y: endY },
                    ],
                    curviness: 1.5,
                    autoRotate: 0,
                  },
                },
                0,
              )
              .to(el, { rotation: origami.restRotation, duration: 0.45, ease: 'power2.out' }, 1.65);

            if (bodyEl) {
              otl.to(
                bodyEl,
                {
                  keyframes: [
                    { rotateX: 10, rotateY: dir * 14, duration: 0.85, ease: 'sine.inOut' },
                    { rotateX: 5, rotateY: dir * -8, duration: 0.7, ease: 'sine.inOut' },
                    { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power2.out' },
                  ],
                },
                0,
              );
            }

            if (shadow) {
              otl.to(
                shadow,
                { x: 2, y: 4, scale: 0.96, opacity: 0.34, duration: 2.05, ease: 'power2.out' },
                0,
              );
            }

            // Subtle resting breath/bob after touchdown
            otl.to(el, {
              y: endY - 2.5,
              rotation: origami.restRotation + dir * 2,
              duration: 2.4,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
          } else if (origami.kind === 'plane') {
            // Paper airplane: crisp banked dive-glide from ~5cm above -> skims onto page and slides to a stop
            const fromRight = origami.landX > 50;
            const dir = fromRight ? -1 : 1;
            const startX = fromRight ? Math.min(endX + 140, w + 40) : Math.max(endX - 140, -40);
            const startY = endY - 56;
            const touchX = endX - dir * 18;

            gsap.set(el, {
              x: startX,
              y: startY,
              rotation: origami.restRotation - dir * 14,
              scale: 1.58,
              autoAlpha: 0,
            });
            if (bodyEl) gsap.set(bodyEl, { rotateX: 14, rotateY: dir * -24 });
            if (shadow) gsap.set(shadow, { x: 30, y: 36, scale: 1.24, opacity: 0.1 });

            const otl = gsap.timeline({ delay: origami.delay });
            otl.to(el, { autoAlpha: 1, duration: 0.22, ease: 'power1.out' }, 0);
            runRackFocus(otl, el, 1.55);

            otl
              .to(
                el,
                {
                  duration: 1.55,
                  ease: 'power2.out',
                  scale: 1,
                  motionPath: {
                    path: [
                      { x: startX, y: startY },
                      { x: startX + (touchX - startX) * 0.5, y: endY - 38 },
                      { x: touchX, y: endY + 4 },
                    ],
                    curviness: 1.35,
                    autoRotate: 0,
                  },
                },
                0,
              )
              // Smooth paper-surface slide to final resting spot
              .to(
                el,
                {
                  x: endX,
                  y: endY,
                  rotation: origami.restRotation,
                  duration: 0.42,
                  ease: 'power3.out',
                },
                1.55,
              );

            if (bodyEl) {
              otl.to(
                bodyEl,
                {
                  keyframes: [
                    { rotateX: 8, rotateY: dir * 12, duration: 0.85, ease: 'sine.inOut' },
                    { rotateX: 0, rotateY: 0, duration: 0.7, ease: 'power2.out' },
                  ],
                },
                0,
              );
            }

            if (shadow) {
              otl.to(
                shadow,
                { x: 2, y: 4, scale: 0.96, opacity: 0.34, duration: 1.55, ease: 'power2.out' },
                0,
              );
            }
          } else {
            // Folded Origami Heart: soft drifting tumble from ~5cm above -> gentle paper heartbeat settle
            const dir = origami.landX > 50 ? -1 : 1;
            gsap.set(el, {
              x: endX - dir * 28,
              y: endY - 22,
              rotation: origami.restRotation - dir * 24,
              scale: 1.55,
              autoAlpha: 0,
            });
            if (bodyEl) gsap.set(bodyEl, { rotateX: 20, rotateY: dir * -16 });
            if (shadow) gsap.set(shadow, { x: 28, y: 34, scale: 1.24, opacity: 0.1 });

            const otl = gsap.timeline({ delay: origami.delay });
            otl.to(el, { autoAlpha: 1, duration: 0.28, ease: 'power1.out' }, 0);
            runRackFocus(otl, el, 2.0);

            otl.to(
              el,
              {
                keyframes: [
                  {
                    x: endX + dir * 18,
                    y: endY - 11,
                    rotation: origami.restRotation + dir * 12,
                    scale: 1.32,
                    duration: 0.7,
                    ease: 'power1.inOut',
                  },
                  {
                    x: endX - dir * 8,
                    y: endY - 4,
                    rotation: origami.restRotation - dir * 6,
                    scale: 1.11,
                    duration: 0.66,
                    ease: 'power1.inOut',
                  },
                  {
                    x: endX,
                    y: endY,
                    rotation: origami.restRotation,
                    scale: 1,
                    duration: 0.64,
                    ease: 'power2.out',
                  },
                ],
              },
              0,
            );

            if (bodyEl) {
              otl.to(
                bodyEl,
                {
                  keyframes: [
                    { rotateX: 12, rotateY: dir * 12, duration: 0.7, ease: 'sine.inOut' },
                    { rotateX: 5, rotateY: dir * -6, duration: 0.66, ease: 'sine.inOut' },
                    { rotateX: 0, rotateY: 0, duration: 0.64, ease: 'power2.out' },
                  ],
                },
                0,
              );
            }

            if (shadow) {
              otl.to(
                shadow,
                { x: 2, y: 4, scale: 0.96, opacity: 0.34, duration: 2.0, ease: 'power2.out' },
                0,
              );
            }

            // Subtle folded-paper double heartbeat once settled
            otl.to(el, {
              keyframes: [
                { scale: 1.06, duration: 0.22, ease: 'power1.out' },
                { scale: 1, duration: 0.2, ease: 'power1.in' },
                { scale: 1.04, duration: 0.18, ease: 'power1.out' },
                { scale: 1, duration: 0.3, ease: 'power2.out' },
              ],
              repeat: -1,
              repeatDelay: 2.6,
            });
          }
        }
      }
    }, stage);

    return () => {
      ctx.revert();
    };
  }, [scene, isOpeningCover]);

  if (isOpeningCover) return null;

  return (
    <div
      ref={stageRef}
      className={`pointer-events-none absolute inset-0 z-[35] overflow-visible transition-opacity duration-150 ease-out ${
        isPageFlipping ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      {/* Layer 1 (Bottom): Diverse Real-Life Botanical Leaves — z-10 */}
      {scene.leaves.map((leaf) => (
        <div
          key={leaf.id}
          data-paper-leaf={leaf.id}
          className="absolute top-0 left-0 z-[10] -translate-x-1/2 -translate-y-1/2 will-change-transform"
          style={{ ...INITIAL_HIDDEN_STYLE, perspective: '420px' }}
        >
          <div
            data-leaf-shadow="true"
            className="pointer-events-none absolute inset-0 rounded-full will-change-transform"
            style={SOFT_SHADOW_STYLE}
          />
          <div data-leaf-body="true" className="relative will-change-transform">
            <div data-sharp-layer="true" className="relative">
              <PaperLeafSvg species={leaf.species} className="h-11 w-11 sm:h-13 sm:w-13" />
            </div>
            <div
              data-blur-layer="true"
              className="pointer-events-none absolute inset-0"
              style={STATIC_BLUR_STYLE}
            >
              <PaperLeafSvg species={leaf.species} className="h-11 w-11 sm:h-13 sm:w-13" />
            </div>
          </div>
        </div>
      ))}

      {/* Layer 2: Signature Layered Cut-Paper Peacock Feather (Page 1, ch7-2, Closing Vow when sealed) — z-15 */}
      {scene.feathers.map((feather) => (
        <div
          key={feather.id}
          data-paper-feather={feather.id}
          className="absolute top-0 left-0 z-[15] -translate-x-1/2 -translate-y-1/2 will-change-transform"
          style={{ ...INITIAL_HIDDEN_STYLE, perspective: '540px' }}
        >
          <div
            data-feather-shadow="true"
            className="pointer-events-none absolute inset-x-1 inset-y-2 rounded-[50%] will-change-transform"
            style={SOFT_SHADOW_STYLE}
          />
          <div data-feather-body="true" className="relative will-change-transform">
            <div data-sharp-layer="true" className="relative">
              <PaperPeacockFeatherSvg className="h-36 w-24 sm:h-44 sm:w-28" />
            </div>
            <div
              data-blur-layer="true"
              className="pointer-events-none absolute inset-0"
              style={STATIC_BLUR_STYLE}
            >
              <PaperPeacockFeatherSvg className="h-36 w-24 sm:h-44 sm:w-28" />
            </div>
          </div>
        </div>
      ))}

      {/* Layer 3: Full Multi-Layered Botanical Paper Flowers — z-20 */}
      {scene.flowers.map((flower) => (
        <div
          key={flower.id}
          data-paper-flower={flower.id}
          className="absolute top-0 left-0 z-[20] -translate-x-1/2 -translate-y-1/2 will-change-transform"
          style={{ ...INITIAL_HIDDEN_STYLE, perspective: '420px' }}
        >
          <div
            data-flower-shadow="true"
            className="pointer-events-none absolute inset-0 rounded-full will-change-transform"
            style={SOFT_SHADOW_STYLE}
          />
          <div data-flower-body="true" className="relative will-change-transform">
            <div data-sharp-layer="true" className="relative">
              <PaperFlowerSvg
                species={flower.species}
                palette={flower.palette}
                className="h-11 w-11 sm:h-13 sm:w-13"
              />
            </div>
            <div
              data-blur-layer="true"
              className="pointer-events-none absolute inset-0"
              style={STATIC_BLUR_STYLE}
            >
              <PaperFlowerSvg
                species={flower.species}
                palette={flower.palette}
                className="h-11 w-11 sm:h-13 sm:w-13"
              />
            </div>
          </div>
        </div>
      ))}

      {/* Layer 4: Curated Folded Cotton-Paper Origami Keepsakes (Swan, Crane, Boat, Heart, Plane) — z-30 */}
      {scene.origami && (
        <div
          key={scene.origami.id}
          data-paper-origami={scene.origami.id}
          className="absolute top-0 left-0 z-[30] -translate-x-1/2 -translate-y-1/2 will-change-transform"
          style={{ ...INITIAL_HIDDEN_STYLE, perspective: '420px' }}
        >
          <div
            data-origami-shadow="true"
            className="pointer-events-none absolute inset-0 rounded-full will-change-transform"
            style={SOFT_SHADOW_STYLE}
          />
          <div data-origami-body="true" className="relative will-change-transform">
            <div data-sharp-layer="true" className="relative">
              <PaperOrigamiSvg kind={scene.origami.kind} className="h-11 w-13 sm:h-13 sm:w-15" />
            </div>
            <div
              data-blur-layer="true"
              className="pointer-events-none absolute inset-0"
              style={STATIC_BLUR_STYLE}
            >
              <PaperOrigamiSvg kind={scene.origami.kind} className="h-11 w-13 sm:h-13 sm:w-15" />
            </div>
          </div>
        </div>
      )}

      {/* Layer 5 (Top-Most): Detailed Veined 3D Paper Butterflies — z-40 */}
      {scene.butterflies.map((bf) => (
        <div
          key={bf.id}
          data-paper-bf={bf.id}
          className="absolute top-0 left-0 z-[40] -translate-x-1/2 -translate-y-1/2 will-change-transform"
          style={{ ...INITIAL_HIDDEN_STYLE, perspective: '420px' }}
        >
          <div
            data-bf-shadow="true"
            className="pointer-events-none absolute inset-0 rounded-full will-change-transform"
            style={SOFT_SHADOW_STYLE}
          />
          <div className="relative h-12 w-15 sm:h-14 sm:w-17">
            <div
              data-sharp-layer="true"
              className="relative flex h-full w-full items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div
                data-wing="left"
                className="h-full w-1/2 origin-right will-change-transform"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <PaperButterflyWingSvg palette={bf.palette} side="left" />
              </div>
              <div
                data-wing="right"
                className="h-full w-1/2 origin-left will-change-transform"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <PaperButterflyWingSvg palette={bf.palette} side="right" />
              </div>
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <PaperButterflyBodySvg color={bf.palette.bodyColor} />
              </div>
            </div>

            <div
              data-blur-layer="true"
              className="pointer-events-none absolute inset-0 flex h-full w-full items-center justify-center"
              style={{ ...STATIC_BLUR_STYLE, transformStyle: 'preserve-3d' }}
            >
              <div
                data-wing="left"
                className="h-full w-1/2 origin-right will-change-transform"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <PaperButterflyWingSvg palette={bf.palette} side="left" />
              </div>
              <div
                data-wing="right"
                className="h-full w-1/2 origin-left will-change-transform"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <PaperButterflyWingSvg palette={bf.palette} side="right" />
              </div>
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <PaperButterflyBodySvg color={bf.palette.bodyColor} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
