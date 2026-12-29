'use client';

import { useId } from 'react';

/**
 * Botanical-grade layered paper-craft SVG artwork designed to clearly stand apart
 * from the diary's hand-drawn ink doodles:
 * 1. PaperPeacockFeatherSvg — Ultra-detailed Morpankh with 48 individual iridescent barb strands,
 *    wispy stem flue filaments, 5-ring metallic ocellus eye, and curved ivory-gold rachis.
 * 2. PaperButterflyWingSvg & PaperButterflyBodySvg — Real-life swallowtail-monarch wings with
 *    anatomical venation cells, scalloped rims, marginal pearls, and 8 watercolor palettes.
 * 3. PaperFlowerSvg — 4 full multi-layered botanical paper flowers (rose, lotus, cosmos, marigold)
 *    across 8 distinct color palettes.
 * 4. PaperLeafSvg — 4 authentic botanical leaf species (Canadian maple, ginkgo, serrated birch,
 *    sacred peepal) with true branching veins, serrations, and curved petioles.
 * 5. PaperOrigamiPlaneSvg — Folded cotton-paper origami heart-plane with realistic crease shading.
 */

export interface ButterflyPalette {
  name: string;
  outerTop: string;
  outerBottom: string;
  innerCutout: string;
  accentRim: string;
  dotColor: string;
  bodyColor: string;
}

export const BUTTERFLY_PALETTES: readonly ButterflyPalette[] = [
  {
    name: 'crimson-cream',
    outerTop: '#9f2336',
    outerBottom: '#d45a69',
    innerCutout: '#faeedb',
    accentRim: '#54101c',
    dotColor: '#fff9ef',
    bodyColor: '#361914',
  },
  {
    name: 'marigold-saffron',
    outerTop: '#c97614',
    outerBottom: '#f2b84b',
    innerCutout: '#fff5d8',
    accentRim: '#6e3a06',
    dotColor: '#fffaf0',
    bodyColor: '#3b220e',
  },
  {
    name: 'peacock-gold',
    outerTop: '#0d686d',
    outerBottom: '#2ca6a0',
    innerCutout: '#f7e5b4',
    accentRim: '#083a40',
    dotColor: '#fff8e1',
    bodyColor: '#192a2c',
  },
  {
    name: 'rose-blush',
    outerTop: '#b54564',
    outerBottom: '#ea99ac',
    innerCutout: '#fff1f4',
    accentRim: '#661e34',
    dotColor: '#ffffff',
    bodyColor: '#3f1b25',
  },
  {
    name: 'indigo-sky',
    outerTop: '#264473',
    outerBottom: '#628ac0',
    innerCutout: '#eef5fd',
    accentRim: '#142645',
    dotColor: '#f8e6b8',
    bodyColor: '#182336',
  },
  {
    name: 'lavender-pearl',
    outerTop: '#674687',
    outerBottom: '#ae8fcc',
    innerCutout: '#f8f2fd',
    accentRim: '#3a2252',
    dotColor: '#fff8ec',
    bodyColor: '#2a1c3b',
  },
  {
    name: 'coral-peach',
    outerTop: '#c44d38',
    outerBottom: '#f2987c',
    innerCutout: '#fff2e6',
    accentRim: '#752618',
    dotColor: '#fffaf2',
    bodyColor: '#3d1c15',
  },
  {
    name: 'sage-cream',
    outerTop: '#486e53',
    outerBottom: '#8db594',
    innerCutout: '#f7f3e4',
    accentRim: '#26402e',
    dotColor: '#fff9eb',
    bodyColor: '#213025',
  },
] as const;

export interface FlowerPalette {
  name: string;
  outer: string;
  mid: string;
  inner: string;
  highlight: string;
  center: string;
  stamen: string;
}

export const FLOWER_PALETTES: readonly FlowerPalette[] = [
  {
    name: 'crimson-rose',
    outer: '#8c1d30',
    mid: '#be344b',
    inner: '#e36b7d',
    highlight: '#ffd9df',
    center: '#5e111f',
    stamen: '#f4c75c',
  },
  {
    name: 'blush-peony',
    outer: '#c96b82',
    mid: '#e698aa',
    inner: '#f8c9d4',
    highlight: '#fff4f7',
    center: '#a6445d',
    stamen: '#f7d174',
  },
  {
    name: 'marigold-gold',
    outer: '#c25e0c',
    mid: '#e88b1e',
    inner: '#f9bc46',
    highlight: '#fff0bd',
    center: '#8c3b04',
    stamen: '#ffe58f',
  },
  {
    name: 'lavender-bloom',
    outer: '#5d4282',
    mid: '#8b6db5',
    inner: '#bfa6e0',
    highlight: '#f3ebff',
    center: '#3e295c',
    stamen: '#f5d26e',
  },
  {
    name: 'coral-hibiscus',
    outer: '#b83c2a',
    mid: '#e26852',
    inner: '#f6a28e',
    highlight: '#ffe6de',
    center: '#7c1e12',
    stamen: '#ffd466',
  },
  {
    name: 'ivory-shiuli',
    outer: '#dfd5c3',
    mid: '#f4eee1',
    inner: '#fffcf6',
    highlight: '#ffffff',
    center: '#d85c22',
    stamen: '#f29f38',
  },
  {
    name: 'peach-camellia',
    outer: '#c86a4c',
    mid: '#e89578',
    inner: '#fac4ae',
    highlight: '#fff1ea',
    center: '#943e25',
    stamen: '#f7cf6a',
  },
  {
    name: 'royal-orchid',
    outer: '#7d2864',
    mid: '#b04c92',
    inner: '#de8cc5',
    highlight: '#fce8f6',
    center: '#4f143e',
    stamen: '#f5ce62',
  },
] as const;

export type PaperFlowerSpecies = 'rose' | 'lotus' | 'cosmos' | 'marigold';
export type PaperLeafSpecies = 'maple' | 'ginkgo' | 'birch' | 'peepal';

/**
 * Handcrafted Layered Cut-Paper Peacock Feather (Morpankh).
 * Rendered from a transparent matte 250gsm cardstock cutout WebP asset
 * with visible craft-paper fibers, center-fold crease, and scissor-cut barbs.
 */
export function PaperPeacockFeatherSvg({ className = 'h-38 w-24' }: { className?: string }) {
  return (
    <img
      src="/assets/peacock-feather-paper.webp"
      alt=""
      width={360}
      height={659}
      loading="eager"
      decoding="sync"
      draggable={false}
      aria-hidden="true"
      className={`${className} object-contain select-none pointer-events-none`}
    />
  );
}

/**
 * Detailed Real-Life Botanical Paper Butterfly Wing (Left or Right half for true 3D hinge).
 * Features authentic forewing/hindwing venation cells, scalloped border rim, and marginal pearls.
 */
export function PaperButterflyWingSvg({
  palette,
  side,
}: {
  palette: ButterflyPalette;
  side: 'left' | 'right';
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `${uid}-${side}`;

  return (
    <svg
      viewBox="0 0 60 84"
      fill="none"
      className="h-full w-full overflow-visible"
      style={side === 'right' ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="6" x2="58" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.outerTop} />
          <stop offset="58%" stopColor={palette.outerBottom} />
          <stop offset="100%" stopColor={palette.outerTop} />
        </linearGradient>
      </defs>

      {/* Upper Forewing — sculpted real swallowtail-monarch silhouette */}
      <path
        d="M58 39 C47 16 25 3 10 8 C2 11 2 24 8 34 C14 43 29 47 58 45 Z"
        fill={`url(#${gradId})`}
        stroke={palette.accentRim}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />

      {/* Lower Hindwing — delicate scalloped edge + graceful swallowtail tip */}
      <path
        d="M58 45 C36 45 19 52 15 63 C12 71 21 77 31 73 C35 79 39 81 42 75 C49 71 55 61 58 45 Z"
        fill={`url(#${gradId})`}
        stroke={palette.accentRim}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Translucent sunlit inner paper-cutout windows */}
      <path
        d="M51 39 C42 24 27 14 16 17 C11 19 11 27 16 33 C22 39 34 42 51 41 Z"
        fill={palette.innerCutout}
        fillOpacity="0.86"
      />
      <path
        d="M52 48 C37 49 26 54 24 62 C23 67 29 70 37 66 C44 63 49 56 52 48 Z"
        fill={palette.innerCutout}
        fillOpacity="0.82"
      />

      {/* Authentic anatomical butterfly wing-vein network */}
      <g stroke={palette.accentRim} strokeLinecap="round" strokeOpacity="0.62">
        <path d="M56 39 C43 28 29 19 12 13" strokeWidth="1.05" />
        <path d="M56 41 C41 34 25 29 9 25" strokeWidth="0.95" />
        <path d="M56 43 C42 40 27 38 14 36" strokeWidth="0.85" />
        <path d="M36 27 C33 32 32 37 35 41" strokeWidth="0.75" />
        <path d="M55 47 C41 51 28 56 18 63" strokeWidth="0.95" />
        <path d="M55 49 C45 57 38 65 34 72" strokeWidth="0.85" />
        <path d="M56 50 C51 59 46 66 42 74" strokeWidth="0.75" />
      </g>

      {/* Delicate pearlescent marginal wing spots */}
      <circle cx="11" cy="14" r="1.9" fill={palette.dotColor} fillOpacity="0.94" />
      <circle cx="8" cy="21" r="1.5" fill={palette.dotColor} fillOpacity="0.88" />
      <circle cx="9.5" cy="28" r="1.35" fill={palette.dotColor} fillOpacity="0.84" />
      <circle cx="20" cy="66" r="1.65" fill={palette.dotColor} fillOpacity="0.88" />
      <circle cx="28" cy="70" r="1.45" fill={palette.dotColor} fillOpacity="0.84" />
      <circle cx="38" cy="73" r="1.25" fill={palette.dotColor} fillOpacity="0.82" />
    </svg>
  );
}

export function PaperButterflyBodySvg({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 84" fill="none" className="h-full w-auto" aria-hidden="true">
      {/* Delicate curved clubbed antennae */}
      <path d="M11 26 C8 16 4 11 2 9" stroke={color} strokeWidth="1.05" strokeLinecap="round" />
      <circle cx="2" cy="9" r="1.25" fill={color} />
      <path d="M13 26 C16 16 20 11 22 9" stroke={color} strokeWidth="1.05" strokeLinecap="round" />
      <circle cx="22" cy="9" r="1.25" fill={color} />
      {/* Head, velvety thorax, and tapered segmented abdomen */}
      <circle cx="12" cy="29" r="2.6" fill={color} />
      <ellipse cx="12" cy="39" rx="3.1" ry="7.8" fill={color} />
      <ellipse cx="12" cy="54" rx="2.1" ry="11.5" fill={color} fillOpacity="0.92" />
      <path
        d="M12 34 L12 60"
        stroke="#ffffff"
        strokeWidth="0.6"
        strokeLinecap="round"
        strokeOpacity="0.32"
      />
    </svg>
  );
}

/**
 * Full, Multi-Layered Botanical Paper Flower (4 species x 8 color palettes).
 */
export function PaperFlowerSvg({
  species,
  palette,
  className = 'h-12 w-12',
}: {
  species: PaperFlowerSpecies;
  palette: FlowerPalette;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');

  if (species === 'lotus') {
    const outerAngles = [0, 45, 90, 135, 180, 225, 270, 315];
    const innerAngles = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];

    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-lo`} cx="50%" cy="68%" r="65%">
            <stop offset="0%" stopColor={palette.outer} />
            <stop offset="58%" stopColor={palette.mid} />
            <stop offset="100%" stopColor={palette.highlight} />
          </radialGradient>
          <radialGradient id={`${uid}-li`} cx="50%" cy="72%" r="65%">
            <stop offset="0%" stopColor={palette.mid} />
            <stop offset="62%" stopColor={palette.inner} />
            <stop offset="100%" stopColor={palette.highlight} />
          </radialGradient>
        </defs>
        {outerAngles.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 40 40)`}>
            <path
              d="M40 6 C48 16 51 28 40 40 C29 28 32 16 40 6 Z"
              fill={`url(#${uid}-lo)`}
              stroke={palette.center}
              strokeWidth="0.6"
              strokeOpacity="0.45"
            />
            <path
              d="M40 12 L40 36"
              stroke={palette.highlight}
              strokeWidth="0.65"
              strokeOpacity="0.55"
            />
          </g>
        ))}
        {innerAngles.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 40 40)`}>
            <path
              d="M40 14 C46 22 48 31 40 40 C32 31 34 22 40 14 Z"
              fill={`url(#${uid}-li)`}
              stroke={palette.outer}
              strokeWidth="0.55"
              strokeOpacity="0.4"
            />
          </g>
        ))}
        <circle cx="40" cy="40" r="7.5" fill={palette.center} />
        <circle cx="40" cy="40" r="5" fill={palette.stamen} />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <circle
            key={deg}
            cx={40 + Math.cos((deg * Math.PI) / 180) * 6.5}
            cy={40 + Math.sin((deg * Math.PI) / 180) * 6.5}
            r="1.15"
            fill={palette.highlight}
          />
        ))}
      </svg>
    );
  }

  if (species === 'cosmos') {
    const angles = [0, 45, 90, 135, 180, 225, 270, 315];
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient
            id={`${uid}-cp`}
            x1="40"
            y1="6"
            x2="40"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={palette.highlight} />
            <stop offset="38%" stopColor={palette.inner} />
            <stop offset="85%" stopColor={palette.mid} />
            <stop offset="100%" stopColor={palette.outer} />
          </linearGradient>
        </defs>
        {angles.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 40 40)`}>
            {/* Delicately notched real cosmos / shiuli petal */}
            <path
              d="M40 38 C32 29 29 16 34 9 C36.5 11.5 38.5 11.5 40 8 C41.5 11.5 43.5 11.5 46 9 C51 16 48 29 40 38 Z"
              fill={`url(#${uid}-cp)`}
              stroke={palette.outer}
              strokeWidth="0.6"
              strokeOpacity="0.45"
            />
            <path
              d="M38 14 L39.5 35"
              stroke={palette.outer}
              strokeWidth="0.45"
              strokeOpacity="0.32"
            />
            <path
              d="M42 14 L40.5 35"
              stroke={palette.outer}
              strokeWidth="0.45"
              strokeOpacity="0.32"
            />
          </g>
        ))}
        <circle cx="40" cy="40" r="8.2" fill={palette.center} />
        <circle cx="40" cy="40" r="5.6" fill={palette.stamen} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <circle
            key={deg}
            cx={40 + Math.cos((deg * Math.PI) / 180) * 4.1}
            cy={40 + Math.sin((deg * Math.PI) / 180) * 4.1}
            r="0.95"
            fill={palette.center}
            fillOpacity="0.65"
          />
        ))}
      </svg>
    );
  }

  if (species === 'marigold') {
    const outer = Array.from({ length: 12 }, (_, i) => i * 30);
    const inner = Array.from({ length: 8 }, (_, i) => i * 45 + 15);
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-mg`} cx="50%" cy="50%" r="52%">
            <stop offset="0%" stopColor={palette.center} />
            <stop offset="45%" stopColor={palette.outer} />
            <stop offset="82%" stopColor={palette.mid} />
            <stop offset="100%" stopColor={palette.inner} />
          </radialGradient>
        </defs>
        {outer.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 40 40)`}>
            <path
              d="M40 39 C33 27 32 13 36 8 C38.5 10.5 41.5 10.5 44 8 C48 13 47 27 40 39 Z"
              fill={`url(#${uid}-mg)`}
              stroke={palette.center}
              strokeWidth="0.6"
              strokeOpacity="0.4"
            />
          </g>
        ))}
        {inner.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 40 40)`}>
            <path
              d="M40 39 C34 29 34 19 37.5 15 C39.2 17 40.8 17 42.5 15 C46 19 46 29 40 39 Z"
              fill={palette.inner}
              stroke={palette.outer}
              strokeWidth="0.6"
              strokeOpacity="0.55"
            />
          </g>
        ))}
        <circle cx="40" cy="40" r="9" fill={palette.mid} />
        <circle cx="40" cy="40" r="5.5" fill={palette.stamen} />
        <circle cx="40" cy="40" r="2.4" fill={palette.highlight} />
      </svg>
    );
  }

  // Default: Multi-layered sculpted Rose / Peony
  const outerPetals = [0, 60, 120, 180, 240, 300];
  const midPetals = [30, 102, 174, 246, 318];
  const innerPetals = [15, 105, 195, 285];

  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-ro`} cx="50%" cy="62%" r="60%">
          <stop offset="0%" stopColor={palette.outer} />
          <stop offset="68%" stopColor={palette.mid} />
          <stop offset="100%" stopColor={palette.inner} />
        </radialGradient>
        <radialGradient id={`${uid}-rm`} cx="50%" cy="65%" r="58%">
          <stop offset="0%" stopColor={palette.mid} />
          <stop offset="72%" stopColor={palette.inner} />
          <stop offset="100%" stopColor={palette.highlight} />
        </radialGradient>
      </defs>

      {/* Subtle emerald sepal tips peeking behind the rose bloom */}
      {[20, 140, 260].map((deg) => (
        <path
          key={deg}
          d="M40 40 L36 6 L40 12 L44 6 Z"
          fill="#3f6e49"
          fillOpacity="0.82"
          transform={`rotate(${deg} 40 40)`}
        />
      ))}

      {/* Outer cupped ruffled rose petals */}
      {outerPetals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 40 40)`}>
          <path
            d="M40 40 C26 35 22 17 31 11 C36 8 44 8 49 11 C58 17 54 35 40 40 Z"
            fill={`url(#${uid}-ro)`}
            stroke={palette.center}
            strokeWidth="0.65"
            strokeOpacity="0.45"
          />
          <path
            d="M31 14 C36 11 44 11 49 14"
            stroke={palette.highlight}
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
        </g>
      ))}

      {/* Mid overlapping petals */}
      {midPetals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 40 40)`}>
          <path
            d="M40 40 C29 36 27 22 34 18 C38 16 42 16 46 18 C53 22 51 36 40 40 Z"
            fill={`url(#${uid}-rm)`}
            stroke={palette.outer}
            strokeWidth="0.65"
            strokeOpacity="0.5"
          />
        </g>
      ))}

      {/* Inner curled whorl */}
      {innerPetals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 40 40)`}>
          <path
            d="M40 40 C33 37 32 27 37 25 C40 24 43 24 45 27 C48 31 46 37 40 40 Z"
            fill={palette.inner}
            stroke={palette.center}
            strokeWidth="0.65"
            strokeOpacity="0.55"
          />
        </g>
      ))}

      {/* Deep rose bud center + golden pollen dots */}
      <circle cx="40" cy="40" r="6.5" fill={palette.center} />
      <path
        d="M37 38 C39 35.5 43 36 43 39.5 C43 42.5 39.5 43.5 37.5 41.5"
        stroke={palette.highlight}
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />
      <circle cx="40" cy="40" r="2.2" fill={palette.stamen} />
    </svg>
  );
}

/**
 * Detailed Real-Life Botanical Paper Leaves (Canadian Maple, Ginkgo, Serrated Birch, Sacred Peepal)
 * with realistic serrations, lobes, curved petioles, and branching vein networks.
 */
export function PaperLeafSvg({
  species,
  className = 'h-12 w-12',
}: {
  species: PaperLeafSpecies;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');

  if (species === 'maple') {
    // Authentic 5-lobed serrated Canadian Maple leaf (🍁)
    return (
      <svg viewBox="0 0 90 96" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient
            id={`${uid}-mp`}
            x1="14"
            y1="8"
            x2="76"
            y2="76"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#d93b26" />
            <stop offset="45%" stopColor="#c94f1c" />
            <stop offset="82%" stopColor="#e28b26" />
            <stop offset="100%" stopColor="#942316" />
          </linearGradient>
        </defs>
        {/* Curved woody stem (petiole) */}
        <path
          d="M45 64 C45 75 44 84 41 93"
          stroke="#6b2814"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* 5-lobed serrated Canadian Maple blade */}
        <path
          d="M45 65
             L30 67 L33 61 L14 58 L20 52 L11 43 L22 43 L21 36 L34 45
             L29 24 L36 27 L45 7
             L54 27 L61 24 L56 45
             L69 36 L68 43 L79 43 L70 52 L76 58 L57 61 L60 67 Z"
          fill={`url(#${uid}-mp)`}
          stroke="#751c12"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        {/* Palmate 5-way branching vein network */}
        <g stroke="#ffe0a8" strokeLinecap="round" strokeOpacity="0.62">
          <path d="M45 65 L45 14" strokeWidth="1.2" />
          <path d="M45 34 L34 26" strokeWidth="0.7" />
          <path d="M45 34 L56 26" strokeWidth="0.7" />
          <path d="M45 64 L16 44" strokeWidth="1.05" />
          <path d="M32 55 L22 54" strokeWidth="0.65" />
          <path d="M45 64 L74 44" strokeWidth="1.05" />
          <path d="M58 55 L68 54" strokeWidth="0.65" />
          <path d="M45 64 L22 60" strokeWidth="0.85" />
          <path d="M45 64 L68 60" strokeWidth="0.85" />
        </g>
      </svg>
    );
  }

  if (species === 'ginkgo') {
    // Authentic bilobed Golden Ginkgo fan leaf with radiating dichotomous veins
    return (
      <svg viewBox="0 0 88 92" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient
            id={`${uid}-gk`}
            x1="14"
            y1="12"
            x2="72"
            y2="70"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#f2c449" />
            <stop offset="55%" stopColor="#d89d26" />
            <stop offset="100%" stopColor="#8a7426" />
          </linearGradient>
        </defs>
        <path
          d="M44 64 C44 74 42 82 39 89"
          stroke="#755a1c"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M44 65
             C30 56 12 46 11 30
             C10 20 18 13 27 14
             C33 15 39 19 42 29
             L44 38 L46 29
             C49 19 55 15 61 14
             C70 13 78 20 77 30
             C76 46 58 56 44 65 Z"
          fill={`url(#${uid}-gk)`}
          stroke="#825f16"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        {/* Fine radiating fan veins */}
        <g stroke="#fff3c4" strokeWidth="0.7" strokeLinecap="round" strokeOpacity="0.65">
          <path d="M44 63 Q31 46 17 28" />
          <path d="M44 63 Q34 42 24 19" />
          <path d="M44 63 Q38 40 33 18" />
          <path d="M44 63 Q41 44 40 28" />
          <path d="M44 63 Q47 44 48 28" />
          <path d="M44 63 Q50 40 55 18" />
          <path d="M44 63 Q54 42 64 19" />
          <path d="M44 63 Q57 46 71 28" />
        </g>
      </svg>
    );
  }

  if (species === 'peepal') {
    // Sacred Indian Peepal heart-leaf with elongated drip-tip & pinnate venation
    return (
      <svg viewBox="0 0 84 96" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient
            id={`${uid}-pp`}
            x1="18"
            y1="12"
            x2="66"
            y2="80"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#6a9e52" />
            <stop offset="52%" stopColor="#467a3f" />
            <stop offset="100%" stopColor="#2c542c" />
          </linearGradient>
        </defs>
        <path d="M42 22 C42 14 43 8 46 4" stroke="#466335" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M42 22
             C32 14 14 21 15 39
             C16 56 32 69 39 78
             C41 82 42 88 42 93
             C42 88 43 82 45 78
             C52 69 68 56 69 39
             C70 21 52 14 42 22 Z"
          fill={`url(#${uid}-pp)`}
          stroke="#254225"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <g stroke="#d8efc2" strokeLinecap="round" strokeOpacity="0.62">
          <path d="M42 23 L42 87" strokeWidth="1.25" />
          <path d="M42 32 Q31 28 21 33" strokeWidth="0.75" />
          <path d="M42 32 Q53 28 63 33" strokeWidth="0.75" />
          <path d="M42 43 Q30 40 20 46" strokeWidth="0.75" />
          <path d="M42 43 Q54 40 64 46" strokeWidth="0.75" />
          <path d="M42 55 Q33 53 26 58" strokeWidth="0.7" />
          <path d="M42 55 Q51 53 58 58" strokeWidth="0.7" />
          <path d="M42 66 Q36 65 32 69" strokeWidth="0.65" />
          <path d="M42 66 Q48 65 52 69" strokeWidth="0.65" />
        </g>
      </svg>
    );
  }

  // Default: Serrated Birch / Rose Leaf with finely toothed edge & feathered veins
  return (
    <svg viewBox="0 0 80 94" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient
          id={`${uid}-br`}
          x1="16"
          y1="10"
          x2="64"
          y2="82"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#769e58" />
          <stop offset="50%" stopColor="#4c7a44" />
          <stop offset="100%" stopColor="#2e5430" />
        </linearGradient>
      </defs>
      <path
        d="M40 74 C40 81 38 87 35 91"
        stroke="#3c542d"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M40 7
           L46 17 L50 15 L53 26 L58 26 L58 37 L63 39 L60 50 L63 53 L56 63 L57 67 L40 75
           L23 67 L24 63 L17 53 L20 50 L17 39 L22 37 L22 26 L27 26 L30 15 L34 17 Z"
        fill={`url(#${uid}-br)`}
        stroke="#244225"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <g stroke="#dcf0c8" strokeLinecap="round" strokeOpacity="0.64">
        <path d="M40 12 L40 74" strokeWidth="1.25" />
        <path d="M40 24 L29 19" strokeWidth="0.7" />
        <path d="M40 24 L51 19" strokeWidth="0.7" />
        <path d="M40 35 L24 29" strokeWidth="0.75" />
        <path d="M40 35 L56 29" strokeWidth="0.75" />
        <path d="M40 47 L21 41" strokeWidth="0.75" />
        <path d="M40 47 L59 41" strokeWidth="0.75" />
        <path d="M40 59 L24 54" strokeWidth="0.7" />
        <path d="M40 59 L56 54" strokeWidth="0.7" />
      </g>
    </svg>
  );
}

export type PaperOrigamiKind = 'swan' | 'crane' | 'boat' | 'heart' | 'plane';

/**
 * Curated Folded Cotton-Paper Origami Keepsakes (Swan, Crane, Boat, Folded Heart, Heart-Plane)
 * with realistic mountain/valley crease shading and crisp geometric paper facets.
 */
export function PaperOrigamiSvg({
  kind,
  className = 'h-12 w-14',
}: {
  kind: PaperOrigamiKind;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');

  if (kind === 'swan') {
    // Graceful folded cotton-paper Origami Swan
    return (
      <svg viewBox="0 0 96 86" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient
            id={`${uid}-sw1`}
            x1="12"
            y1="14"
            x2="78"
            y2="74"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="100%" stopColor="#efe2ce" />
          </linearGradient>
          <linearGradient
            id={`${uid}-sw2`}
            x1="28"
            y1="26"
            x2="84"
            y2="72"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#e8d6bc" />
            <stop offset="100%" stopColor="#cbb290" />
          </linearGradient>
        </defs>
        {/* Back folded wing */}
        <path
          d="M38 56 L58 20 L74 52 Z"
          fill={`url(#${uid}-sw2)`}
          stroke="#8a7052"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        {/* Sculpted folded swan neck & head */}
        <path
          d="M30 62 L20 22 L28 16 L36 52 Z"
          fill={`url(#${uid}-sw1)`}
          stroke="#8a7052"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        {/* Crisp folded beak */}
        <path
          d="M20 22 L10 26 L23 26 Z"
          fill="#d98b54"
          stroke="#8a522a"
          strokeWidth="0.85"
          strokeLinejoin="round"
        />
        {/* Main faceted origami hull / chest */}
        <path
          d="M24 54 L68 50 L86 40 L74 68 L30 70 Z"
          fill={`url(#${uid}-sw1)`}
          stroke="#8a7052"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Front layered folded wing with crisp valley crease */}
        <path
          d="M34 58 L64 30 L76 58 L46 66 Z"
          fill="#fbf5ea"
          stroke="#8a7052"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        <path d="M46 66 L64 30" stroke="#b39773" strokeWidth="0.75" strokeOpacity="0.85" />
        {/* Lower hull shadow facet */}
        <path
          d="M30 70 L74 68 L66 58 L38 62 Z"
          fill={`url(#${uid}-sw2)`}
          stroke="#8a7052"
          strokeWidth="0.85"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (kind === 'crane') {
    // Traditional folded paper Orizuru (Origami Crane) in soft blush-ivory washi paper
    return (
      <svg viewBox="0 0 98 84" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient
            id={`${uid}-cr1`}
            x1="10"
            y1="8"
            x2="88"
            y2="68"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fff7f5" />
            <stop offset="100%" stopColor="#efd5d3" />
          </linearGradient>
          <linearGradient
            id={`${uid}-cr2`}
            x1="22"
            y1="22"
            x2="84"
            y2="72"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#e4bdbb" />
            <stop offset="100%" stopColor="#c49494" />
          </linearGradient>
        </defs>
        {/* Far outstretched wing */}
        <path
          d="M44 42 L74 10 L62 46 Z"
          fill={`url(#${uid}-cr2)`}
          stroke="#8c5f60"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        {/* Raised tail spike */}
        <path
          d="M54 50 L86 24 L64 56 Z"
          fill={`url(#${uid}-cr1)`}
          stroke="#8c5f60"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        {/* Slender neck & folded head */}
        <path
          d="M36 52 L18 22 L10 27 L21 29 L31 56 Z"
          fill={`url(#${uid}-cr1)`}
          stroke="#8c5f60"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        {/* Faceted diamond center body */}
        <path
          d="M31 56 L48 38 L66 54 L47 68 Z"
          fill={`url(#${uid}-cr2)`}
          stroke="#8c5f60"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        {/* Near outstretched wing with crisp crease line */}
        <path
          d="M35 54 L14 14 L54 44 L47 66 Z"
          fill={`url(#${uid}-cr1)`}
          stroke="#8c5f60"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path d="M14 14 L47 66" stroke="#b08081" strokeWidth="0.7" strokeOpacity="0.75" />
      </svg>
    );
  }

  if (kind === 'boat') {
    // Nostalgic Indian monsoon folded Paper Boat (Kagaz Ki Kashti)
    return (
      <svg viewBox="0 0 96 66" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient
            id={`${uid}-bt1`}
            x1="12"
            y1="8"
            x2="82"
            y2="56"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fdfbf6" />
            <stop offset="100%" stopColor="#e5edf4" />
          </linearGradient>
          <linearGradient
            id={`${uid}-bt2`}
            x1="16"
            y1="34"
            x2="84"
            y2="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#d5e2ec" />
            <stop offset="100%" stopColor="#b0c4d4" />
          </linearGradient>
        </defs>
        {/* Center triangular sail */}
        <path
          d="M48 8 L30 42 L66 42 Z"
          fill={`url(#${uid}-bt1)`}
          stroke="#6a7f91"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        <path d="M48 8 L48 42" stroke="#8ea3b5" strokeWidth="0.8" />
        {/* Left & right upturned bow/stern flaps */}
        <path
          d="M8 34 L34 42 L20 56 Z"
          fill={`url(#${uid}-bt2)`}
          stroke="#6a7f91"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        <path
          d="M88 34 L62 42 L76 56 Z"
          fill={`url(#${uid}-bt2)`}
          stroke="#6a7f91"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        {/* Front folded hull */}
        <path
          d="M8 34 L48 46 L88 34 L76 58 L20 58 Z"
          fill={`url(#${uid}-bt1)`}
          stroke="#6a7f91"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path d="M48 46 L48 58" stroke="#8ea3b5" strokeWidth="0.8" />
        <path d="M20 58 L48 52 L76 58" stroke="#9cb1c2" strokeWidth="0.7" strokeOpacity="0.8" />
      </svg>
    );
  }

  if (kind === 'heart') {
    // Geometric Folded Origami Paper Heart in rose-crimson washi paper
    return (
      <svg viewBox="0 0 80 76" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient
            id={`${uid}-ht1`}
            x1="10"
            y1="8"
            x2="70"
            y2="68"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#d95367" />
            <stop offset="100%" stopColor="#9c2235" />
          </linearGradient>
          <linearGradient
            id={`${uid}-ht2`}
            x1="40"
            y1="16"
            x2="72"
            y2="64"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#e87484" />
            <stop offset="100%" stopColor="#b83246" />
          </linearGradient>
        </defs>
        {/* Left folded facet */}
        <path
          d="M40 24 L25 10 L10 25 L40 68 Z"
          fill={`url(#${uid}-ht1)`}
          stroke="#6e1624"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        {/* Right folded facet */}
        <path
          d="M40 24 L55 10 L70 25 L40 68 Z"
          fill={`url(#${uid}-ht2)`}
          stroke="#6e1624"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        {/* Crisp origami upper corner crease highlights */}
        <path d="M25 10 L26 26 L10 25 Z" fill="#f59aa7" fillOpacity="0.55" />
        <path d="M55 10 L54 26 L70 25 Z" fill="#ffd2d8" fillOpacity="0.45" />
        <path d="M40 24 L40 68" stroke="#6e1624" strokeWidth="0.85" strokeOpacity="0.65" />
        <path d="M26 26 L40 44 L54 26" stroke="#ffe0e4" strokeWidth="0.7" strokeOpacity="0.55" />
      </svg>
    );
  }

  // Default: Folded cotton-paper Origami Heart-Plane
  return (
    <svg viewBox="0 0 88 56" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient
          id={`${uid}-pt`}
          x1="6"
          y1="6"
          x2="82"
          y2="26"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#fffdf8" />
          <stop offset="100%" stopColor="#efe2cc" />
        </linearGradient>
        <linearGradient
          id={`${uid}-pm`}
          x1="16"
          y1="22"
          x2="82"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#dcc7a7" />
          <stop offset="100%" stopColor="#c4a882" />
        </linearGradient>
      </defs>
      <path
        d="M84 14 L8 26 L31 35 L84 14 Z"
        fill={`url(#${uid}-pt)`}
        stroke="#8f7254"
        strokeWidth="1"
      />
      <path
        d="M84 14 L31 35 L40 50 L84 14 Z"
        fill={`url(#${uid}-pm)`}
        stroke="#7c6044"
        strokeWidth="1"
      />
      <path d="M84 14 L40 50 L54 39 L84 14 Z" fill="#f7ecda" stroke="#8f7254" strokeWidth="0.95" />
      <path d="M31 35 L40 50 L47 41 Z" fill="#b0916b" />
      <path
        d="M52 24 C51.2 22.8 49.4 23 49.4 24.4 C49.4 25.8 52 27.6 52 27.6 C52 27.6 54.6 25.8 54.6 24.4 C54.6 23 52.8 22.8 52 24 Z"
        fill="#a8263b"
        fillOpacity="0.88"
      />
    </svg>
  );
}
