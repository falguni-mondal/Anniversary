'use client';

/**
 * 14 large, contour-cut black-and-white vinyl "nerd" stickers arranged around the perimeter of the leather diary cover.
 * Uses a shared SVG feMorphology dilate filter to generate a genuine thick matte-white vinyl die-cut border
 * hugging the exact silhouette of every sticker, plus realistic peel drop shadows on the leather.
 */
export function CoverNerdStickers() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
      {/* Shared SVG filter: crisp matte-white die-cut vinyl rim + realistic leather contact shadow */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="vinyl-sticker-cut" x="-25%" y="-25%" width="150%" height="150%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="3.8" result="expanded" />
            <feFlood floodColor="#f9f8f4" result="vinylWhite" />
            <feComposite in="vinylWhite" in2="expanded" operator="in" result="whiteBorder" />
            <feDropShadow
              in="whiteBorder"
              dx="0.8"
              dy="3"
              stdDeviation="2.6"
              floodColor="#0c0603"
              floodOpacity="0.72"
              result="vinylWithShadow"
            />
            <feMerge>
              <feMergeNode in="vinylWithShadow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* 1. Top-left: Chunky Nerd Glasses */}
      <div className="absolute top-3 left-4 -rotate-12 sm:top-4 sm:left-6">
        <svg
          viewBox="0 0 84 44"
          className="h-11 w-20 sm:h-13 sm:w-24"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            <circle cx="24" cy="22" r="13" fill="#ffffff" stroke="#141414" strokeWidth="4.4" />
            <circle cx="60" cy="22" r="13" fill="#ffffff" stroke="#141414" strokeWidth="4.4" />
            <path
              d="M37 21 C40 17.5 44 17.5 47 21"
              stroke="#141414"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <path
              d="M8 19 L11 20 M73 20 L76 19"
              stroke="#141414"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Crisp monochrome lens reflections & tiny ink heart */}
            <path
              d="M17 16 L22 12 M53 16 L58 12"
              stroke="#9ca3af"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M60 27.5 C57.2 25.2 56.2 23.3 57.5 22 C58.5 21 59.5 21.8 60 22.8 C60.5 21.8 61.5 21 62.5 22 C63.8 23.3 62.8 25.2 60 27.5 Z"
              fill="#141414"
            />
          </g>
        </svg>
      </div>

      {/* 2. Top-center-left: "NERD ♥" Speech Bubble Sticker */}
      <div className="absolute top-2.5 left-[29%] rotate-4 sm:top-3.5 sm:left-[30%]">
        <svg
          viewBox="0 0 92 42"
          className="h-10 w-22 sm:h-12 sm:w-26"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            <path
              d="M12 8 H80 C83.5 8 86 10.5 86 14 V26 C86 29.5 83.5 32 80 32 H34 L24 38 L26 32 H12 C8.5 32 6 29.5 6 26 V14 C6 10.5 8.5 8 12 8 Z"
              fill="#171717"
              stroke="#171717"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <text
              x="14"
              y="24.5"
              fill="#ffffff"
              fontFamily="sans-serif"
              fontWeight="900"
              fontSize="13.5"
              letterSpacing="0.9"
            >
              NERD
            </text>
            <path
              d="M71 25 C67.2 22 65.8 19.6 67.5 17.8 C68.8 16.5 70.2 17.4 71 18.8 C71.8 17.4 73.2 16.5 74.5 17.8 C76.2 19.6 74.8 22 71 25 Z"
              fill="#ffffff"
            />
          </g>
        </svg>
      </div>

      {/* 3. Top-center-right: Retro Ink Rocket Ship */}
      <div className="absolute top-2 right-[24%] rotate-12 sm:top-3 sm:right-[25%]">
        <svg
          viewBox="0 0 64 64"
          className="h-13 w-13 sm:h-15 sm:w-15"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            {/* Exhaust flame */}
            <path
              d="M26 46 L32 58 L38 46 Z"
              fill="#d4d4d4"
              stroke="#141414"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M29.5 46 L32 52.5 L34.5 46 Z" fill="#141414" />
            {/* Fins */}
            <path
              d="M22 34 L12 44 L22 44 Z"
              fill="#1c1c1c"
              stroke="#141414"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M42 34 L52 44 L42 44 Z"
              fill="#1c1c1c"
              stroke="#141414"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Body */}
            <path
              d="M32 8 C41 15 43 27 42 44 H22 C21 27 23 15 32 8 Z"
              fill="#ffffff"
              stroke="#141414"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Nose cone */}
            <path
              d="M26.5 17 H37.5 C36 13 34 10 32 8 C30 10 28 13 26.5 17 Z"
              fill="#1c1c1c"
              stroke="#141414"
              strokeWidth="2"
            />
            {/* Porthole */}
            <circle cx="32" cy="28" r="5.5" fill="#e5e5e5" stroke="#141414" strokeWidth="2.2" />
            <circle cx="30.5" cy="26.5" r="1.5" fill="#ffffff" />
          </g>
        </svg>
      </div>

      {/* 4. Top-right corner: Code Terminal Window < ♥ /> */}
      <div className="absolute top-3 right-2.5 rotate-10 sm:top-4 sm:right-3.5">
        <svg
          viewBox="0 0 78 60"
          className="h-13 w-17 sm:h-15 sm:w-20"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            <rect
              x="6"
              y="7"
              width="66"
              height="46"
              rx="8"
              fill="#141414"
              stroke="#141414"
              strokeWidth="2.4"
            />
            <path d="M6 19 H72" stroke="#525252" strokeWidth="2" />
            <circle cx="15" cy="13" r="2.3" fill="#ffffff" />
            <circle cx="23" cy="13" r="2.3" fill="#a3a3a3" />
            <circle cx="31" cy="13" r="2.3" fill="#666666" />
            {/* Code brackets */}
            <path
              d="M24 29 L16 36 L24 43"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M54 29 L62 36 L54 43"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Center heart */}
            <path
              d="M39 43 C34.5 39.5 33 36.8 35 34.5 C36.5 32.8 38.2 33.9 39 35.4 C39.8 33.9 41.5 32.8 43 34.5 C45 36.8 43.5 39.5 39 43 Z"
              fill="#ffffff"
            />
          </g>
        </svg>
      </div>

      {/* 5. Upper-left edge: Stack of 3 Monochrome Books */}
      <div className="absolute top-[20%] left-3.5 rotate-8 sm:top-[21%] sm:left-5">
        <svg
          viewBox="0 0 72 64"
          className="h-14 w-16 sm:h-16 sm:w-18"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            {/* Bottom charcoal book */}
            <rect
              x="8"
              y="40"
              width="54"
              height="14"
              rx="3"
              fill="#262626"
              stroke="#141414"
              strokeWidth="2.3"
            />
            <path
              d="M16 40 V54 M52 44 H58 M52 49 H58"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Middle white book */}
            <rect
              x="12"
              y="26"
              width="52"
              height="14"
              rx="3"
              fill="#ffffff"
              stroke="#141414"
              strokeWidth="2.3"
            />
            <path
              d="M20 26 V40 M26 33 H48"
              stroke="#141414"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            {/* Top tilted gray-ink book */}
            <g transform="rotate(-6 36 19)">
              <rect
                x="10"
                y="12"
                width="50"
                height="13"
                rx="3"
                fill="#d4d4d4"
                stroke="#141414"
                strokeWidth="2.3"
              />
              <path d="M18 12 V25" stroke="#141414" strokeWidth="2" />
              {/* Ribbon bookmark */}
              <path
                d="M46 25 V33 L49 30 L52 33 V25 Z"
                fill="#141414"
                stroke="#141414"
                strokeWidth="1.5"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* 6. Upper-right edge: Steaming Coffee / Chai Cup */}
      <div className="absolute top-[20%] right-2 -rotate-10 sm:top-[21%] sm:right-3">
        <svg
          viewBox="0 0 64 72"
          className="h-15 w-14 sm:h-17 sm:w-16"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            {/* Steam */}
            <path
              d="M24 16 C22 12 26 10 24 6 M34 15 C32 11 36 9 34 5 M42 17 C40 13 44 11 42 7"
              stroke="#141414"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            {/* Cup body */}
            <path
              d="M15 26 H49 L44 62 H20 Z"
              fill="#ffffff"
              stroke="#141414"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Lid */}
            <path
              d="M11 26 H53 L50 20 H14 Z"
              fill="#1c1c1c"
              stroke="#141414"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Sleeve */}
            <path
              d="M17 36 H47 L45.5 51 H18.5 Z"
              fill="#e5e5e5"
              stroke="#141414"
              strokeWidth="2.1"
            />
            {/* Heart on sleeve */}
            <path
              d="M32 48.2 C28.5 45.6 27.3 43.4 28.8 41.8 C30 40.5 31.3 41.4 32 42.6 C32.7 41.4 34 40.5 35.2 41.8 C36.7 43.4 35.5 45.6 32 48.2 Z"
              fill="#141414"
            />
          </g>
        </svg>
      </div>

      {/* 7. Mid-left edge: Ink "AHA!" Lightbulb */}
      <div className="absolute top-[42%] left-3 -rotate-12 sm:top-[42%] sm:left-4">
        <svg
          viewBox="0 0 64 70"
          className="h-14 w-13 sm:h-16 sm:w-15"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            {/* Rays */}
            <path
              d="M32 5 V10 M11 16 L15 19 M53 16 L49 19 M8 31 H13 M51 31 H56"
              stroke="#141414"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Bulb */}
            <path
              d="M32 14 C22 14 16 21 16 30 C16 36 19.5 40 22.5 44 C23.8 45.8 24 47.5 24 49 H40 C40 47.5 40.2 45.8 41.5 44 C44.5 40 48 36 48 30 C48 21 42 14 32 14 Z"
              fill="#ffffff"
              stroke="#141414"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Filament */}
            <path
              d="M27 34 L30 29 L34 34 L37 29 M32 34 V49"
              stroke="#141414"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Screw base */}
            <rect
              x="24"
              y="49"
              width="16"
              height="10"
              rx="3"
              fill="#262626"
              stroke="#141414"
              strokeWidth="2.3"
            />
            <path
              d="M25 53.5 H39 M27 62 H37"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      {/* 8. Mid-right edge: Mini Open Laptop with Heart */}
      <div className="absolute top-[43%] right-1.5 rotate-12 sm:top-[43%] sm:right-2.5">
        <svg
          viewBox="0 0 76 58"
          className="h-13 w-17 sm:h-15 sm:w-20"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            <rect
              x="14"
              y="9"
              width="48"
              height="31"
              rx="4"
              fill="#1c1c1c"
              stroke="#141414"
              strokeWidth="2.6"
            />
            <rect x="19" y="14" width="38" height="21" rx="2" fill="#ffffff" />
            {/* Base */}
            <path
              d="M6 40 H70 L65 49 H11 Z"
              fill="#d4d4d4"
              stroke="#141414"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M28 44.5 H48" stroke="#141414" strokeWidth="2.2" strokeLinecap="round" />
            {/* Heart on screen */}
            <path
              d="M38 30.5 C34 27.5 32.5 25 34.3 23 C35.6 21.5 37.2 22.5 38 23.8 C38.8 22.5 40.4 21.5 41.7 23 C43.5 25 42 27.5 38 30.5 Z"
              fill="#141414"
            />
          </g>
        </svg>
      </div>

      {/* 9. Lower-left edge: Crossed Pencil & Ruler */}
      <div className="absolute top-[63%] left-3.5 rotate-6 sm:top-[62%] sm:left-5">
        <svg
          viewBox="0 0 68 68"
          className="h-14 w-14 sm:h-16 sm:w-16"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            {/* Ruler */}
            <g transform="rotate(-42 34 34)">
              <rect
                x="26"
                y="8"
                width="16"
                height="52"
                rx="3"
                fill="#ffffff"
                stroke="#141414"
                strokeWidth="2.3"
              />
              <path
                d="M26 16 H32 M26 23 H30 M26 30 H32 M26 37 H30 M26 44 H32 M26 51 H30"
                stroke="#141414"
                strokeWidth="2"
              />
            </g>
            {/* Pencil */}
            <g transform="rotate(42 34 34)">
              <rect
                x="28"
                y="12"
                width="12"
                height="36"
                fill="#262626"
                stroke="#141414"
                strokeWidth="2.3"
              />
              <rect
                x="28"
                y="8"
                width="12"
                height="7"
                rx="2"
                fill="#d4d4d4"
                stroke="#141414"
                strokeWidth="2.2"
              />
              <path
                d="M28 48 L34 60 L40 48 Z"
                fill="#ffffff"
                stroke="#141414"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path d="M32 55 L34 60 L36 55 Z" fill="#141414" />
            </g>
          </g>
        </svg>
      </div>

      {/* 10. Lower-right edge: Chunky Retro Headphones */}
      <div className="absolute top-[63%] right-2 -rotate-8 sm:top-[62%] sm:right-3">
        <svg
          viewBox="0 0 68 64"
          className="h-14 w-15 sm:h-16 sm:w-17"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            <path
              d="M14 38 V31 C14 19 23 11 34 11 C45 11 54 19 54 31 V38"
              stroke="#141414"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M14 38 V31 C14 19 23 11 34 11 C45 11 54 19 54 31 V38"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <rect
              x="8"
              y="33"
              width="12"
              height="21"
              rx="6"
              fill="#1c1c1c"
              stroke="#141414"
              strokeWidth="2.5"
            />
            <rect
              x="48"
              y="33"
              width="12"
              height="21"
              rx="6"
              fill="#1c1c1c"
              stroke="#141414"
              strokeWidth="2.5"
            />
            {/* Musical note */}
            <path
              d="M31 46 V30 L41 27 V42"
              stroke="#141414"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="28" cy="46.5" r="3.5" fill="#141414" />
            <circle cx="38" cy="42.5" r="3.5" fill="#141414" />
          </g>
        </svg>
      </div>

      {/* 11. Bottom-left corner: Curled White Sticky Note π + ∞ */}
      <div className="absolute bottom-3 left-4 rotate-6 sm:bottom-4 sm:left-6">
        <svg
          viewBox="0 0 66 66"
          className="h-14 w-14 sm:h-16 sm:w-16"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            <path
              d="M10 10 H56 V44 L44 56 H10 Z"
              fill="#ffffff"
              stroke="#141414"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M44 56 V44 H56 Z"
              fill="#d4d4d4"
              stroke="#141414"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Pi + Infinity */}
            <path
              d="M17 22 H31 M21 22 V35 M27 22 V34 C27 35 28 36 29.5 35.5"
              stroke="#141414"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M35 29 C35 25.5 39 24.8 41.2 27.8 L42.5 30.2 C44.7 33.2 48.8 32.5 48.8 29 C48.8 25.5 44.7 24.8 42.5 27.8 L41.2 30.2 C39 33.2 35 32.5 35 29 Z"
              stroke="#141414"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path d="M18 44 H36" stroke="#737373" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* 12. Bottom-center-left: Atom Science Orbit with Ink Heart Nucleus */}
      <div className="absolute bottom-2.5 left-[29%] -rotate-10 sm:bottom-3.5 sm:left-[30%]">
        <svg
          viewBox="0 0 64 64"
          className="h-13 w-13 sm:h-15 sm:w-15"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            <ellipse
              cx="32"
              cy="32"
              rx="24"
              ry="10"
              transform="rotate(30 32 32)"
              fill="#ffffff"
              fillOpacity="0.82"
              stroke="#141414"
              strokeWidth="2.6"
            />
            <ellipse
              cx="32"
              cy="32"
              rx="24"
              ry="10"
              transform="rotate(-30 32 32)"
              fill="#ffffff"
              fillOpacity="0.65"
              stroke="#141414"
              strokeWidth="2.6"
            />
            <ellipse
              cx="32"
              cy="32"
              rx="24"
              ry="10"
              transform="rotate(90 32 32)"
              stroke="#525252"
              strokeWidth="2.2"
            />
            <circle cx="51" cy="22" r="3.4" fill="#141414" />
            <circle cx="14" cy="42" r="3.4" fill="#ffffff" stroke="#141414" strokeWidth="2" />
            {/* Heart nucleus */}
            <path
              d="M32 38 C27.8 34.8 26.4 32 28.2 30 C29.5 28.5 31 29.5 32 31 C33 29.5 34.5 28.5 35.8 30 C37.6 32 36.2 34.8 32 38 Z"
              fill="#141414"
            />
          </g>
        </svg>
      </div>

      {/* 13. Bottom-center-right: Retro Monochrome Cassette Mixtape */}
      <div className="absolute bottom-3 right-[24%] rotate-8 sm:bottom-4 sm:right-[25%]">
        <svg
          viewBox="0 0 78 52"
          className="h-11 w-17 sm:h-13 sm:w-20"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            <rect
              x="6"
              y="7"
              width="66"
              height="38"
              rx="6"
              fill="#1c1c1c"
              stroke="#141414"
              strokeWidth="2.5"
            />
            <rect
              x="12"
              y="13"
              width="54"
              height="20"
              rx="3"
              fill="#ffffff"
              stroke="#141414"
              strokeWidth="1.8"
            />
            <circle cx="26" cy="23" r="4.5" fill="#141414" />
            <circle cx="52" cy="23" r="4.5" fill="#141414" />
            <rect x="33" y="20" width="12" height="6" rx="1.5" fill="#a3a3a3" />
            <path
              d="M22 45 L26 37 H52 L56 45 Z"
              fill="#404040"
              stroke="#141414"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      {/* 14. Bottom-right corner: Monochrome Ringed Planet (Saturn) */}
      <div className="absolute bottom-3 right-2.5 -rotate-12 sm:bottom-4 sm:right-3.5">
        <svg
          viewBox="0 0 76 62"
          className="h-13 w-16 sm:h-15 sm:w-19"
          fill="none"
          aria-hidden="true"
        >
          <g filter="url(#vinyl-sticker-cut)">
            {/* Back ring */}
            <ellipse
              cx="38"
              cy="31"
              rx="31"
              ry="10"
              transform="rotate(-18 38 31)"
              stroke="#141414"
              strokeWidth="4.6"
            />
            {/* Planet body */}
            <circle cx="38" cy="31" r="17" fill="#ffffff" stroke="#141414" strokeWidth="2.6" />
            <path
              d="M23 26 C30 29 45 26 53 23"
              stroke="#141414"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M23 36 C31 39 45 37 53 33"
              stroke="#737373"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Front ring overlap */}
            <path
              d="M11 40 C24 44 54 34 66 22"
              stroke="#141414"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M12 40 C24 43.5 53 34 65 22.5"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Little star */}
            <path
              d="M62 12 L63.5 15.5 L67 17 L63.5 18.5 L62 22 L60.5 18.5 L57 17 L60.5 15.5 Z"
              fill="#141414"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
