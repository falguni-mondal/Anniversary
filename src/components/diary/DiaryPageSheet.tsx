'use client';

import type { CSSProperties, KeyboardEvent, PointerEvent, SyntheticEvent } from 'react';
import { forwardRef, memo, useCallback, useEffect, useRef, useState } from 'react';
import { ScrapbookDoodle } from '@/components/diary/ScrapbookDoodles';
import { ScrapbookPhotoCard } from '@/components/diary/ScrapbookPhotoCard';
import type { DiaryPageContent, DoodleKind, ScrapbookPhoto } from '@/config/story.manifest';
import { playSealChime } from '@/lib/audio';
import { useStoryStore } from '@/store/story-store';

interface DiaryPageSheetProps {
  page: DiaryPageContent;
  isReal: boolean;
  isSinglePage?: boolean;
  onInspectPhoto: (photo: ScrapbookPhoto) => void;
}

// 22 rich romantic journal doodle slots — ALL positioned strictly BELOW the heading zone (top >= 15%)
const DOODLE_SLOTS = [
  // Left edge cascade (below header)
  { pos: 'top-[15%] left-2 -rotate-12', size: 'h-9 w-9' },
  { pos: 'top-[25%] left-1.5 rotate-8', size: 'h-8 w-8' },
  { pos: 'top-[36%] left-2 -rotate-6', size: 'h-9 w-9' },
  { pos: 'top-[47%] left-1.5 rotate-12', size: 'h-10 w-10' },
  { pos: 'top-[58%] left-2 -rotate-10', size: 'h-8 w-8' },
  { pos: 'top-[69%] left-1.5 rotate-6', size: 'h-9 w-9' },
  { pos: 'top-[80%] left-2.5 -rotate-8', size: 'h-9 w-9' },
  { pos: 'bottom-3 left-6 rotate-10', size: 'h-8 w-8' },
  // Right edge cascade (below header)
  { pos: 'top-[15%] right-2 rotate-12', size: 'h-9 w-9' },
  { pos: 'top-[26%] right-1.5 -rotate-8', size: 'h-8 w-8' },
  { pos: 'top-[37%] right-2 rotate-6', size: 'h-9 w-9' },
  { pos: 'top-[48%] right-1.5 -rotate-12', size: 'h-10 w-10' },
  { pos: 'top-[59%] right-2 rotate-10', size: 'h-8 w-8' },
  { pos: 'top-[70%] right-1.5 -rotate-6', size: 'h-9 w-9' },
  { pos: 'top-[81%] right-2.5 rotate-8', size: 'h-9 w-9' },
  { pos: 'bottom-3 right-8 -rotate-10', size: 'h-8 w-8' },
  // Inner open whitespace & bottom strip accents (strictly below header)
  { pos: 'top-[20%] left-[22%] rotate-6', size: 'h-7 w-7' },
  { pos: 'top-[20%] right-[22%] -rotate-6', size: 'h-7 w-7' },
  { pos: 'top-[51%] left-[16%] -rotate-8', size: 'h-7 w-7' },
  { pos: 'top-[51%] right-[16%] rotate-8', size: 'h-7 w-7' },
  { pos: 'bottom-3 left-[32%] -rotate-6', size: 'h-7 w-7' },
  { pos: 'bottom-3 right-[32%] rotate-6', size: 'h-7 w-7' },
];

// Perimeter-only doodle slots for the Closing Vow page so nothing overlaps headings, seal, or sign-off
const CLOSING_VOW_DOODLE_SLOTS = [
  { pos: 'top-4 left-3 -rotate-12', size: 'h-7 w-7 sm:h-8 sm:w-8' },
  { pos: 'top-4 right-3 rotate-12', size: 'h-7 w-7 sm:h-8 sm:w-8' },
  { pos: 'top-[32%] left-2 rotate-6', size: 'h-7 w-7 sm:h-8 sm:w-8' },
  { pos: 'top-[32%] right-2 -rotate-6', size: 'h-7 w-7 sm:h-8 sm:w-8' },
  { pos: 'top-[62%] left-2 -rotate-8', size: 'h-7 w-7 sm:h-8 sm:w-8' },
  { pos: 'top-[62%] right-2 rotate-8', size: 'h-7 w-7 sm:h-8 sm:w-8' },
  { pos: 'bottom-4 left-3 rotate-10', size: 'h-7 w-7 sm:h-8 sm:w-8' },
  { pos: 'bottom-4 right-3 -rotate-10', size: 'h-7 w-7 sm:h-8 sm:w-8' },
];

const EXTRA_ROMANTIC_DOODLES: DoodleKind[] = [
  'lovebirds',
  'heartballoon',
  'cupidheart',
  'wingedheart',
  'loveletter',
  'lovecoffee',
  'heartlock',
  'lovecupcake',
  'heartbanner',
  'lovechat',
  'lovepotion',
  'hearttrail',
  'ringbox',
  'hearts',
  'butterfly',
  'flower',
  'sparkle',
  'stars',
  'ribbon',
  'music',
  'lovecalendar',
];

const HOLD_DURATION_MS = 1800;
const SEAL_RING_RADIUS = 49;
const SEAL_RING_CIRCUMFERENCE = 2 * Math.PI * SEAL_RING_RADIUS;

const BURST_HEARTS = [
  { id: 'h1', x: -56, y: -74, r: -18, d: 0, color: '#a31f34', size: 15 },
  { id: 'h2', x: -32, y: -96, r: 14, d: 70, color: '#c89d58', size: 13 },
  { id: 'h3', x: -8, y: -108, r: -8, d: 130, color: '#c42847', size: 16 },
  { id: 'h4', x: 24, y: -98, r: 16, d: 40, color: '#d4a359', size: 13 },
  { id: 'h5', x: 52, y: -78, r: 22, d: 110, color: '#8f2232', size: 15 },
  { id: 'h6', x: -66, y: -44, r: -24, d: 160, color: '#e35d75', size: 12 },
  { id: 'h7', x: 64, y: -46, r: 20, d: 180, color: '#e35d75', size: 12 },
  { id: 'h8', x: -18, y: -78, r: -12, d: 210, color: '#c89d58', size: 11 },
  { id: 'h9', x: 18, y: -82, r: 10, d: 230, color: '#a31f34', size: 12 },
  { id: 'h10', x: 0, y: -92, r: 4, d: 260, color: '#d4a359', size: 14 },
] as const;

function ClosingVowSection({
  pageNumber,
  isSinglePage,
}: {
  pageNumber: number;
  isSinglePage: boolean;
}) {
  const isPromiseSealed = useStoryStore((s) => s.isPromiseSealed);
  const sealPromise = useStoryStore((s) => s.sealPromise);
  const currentPageIndex = useStoryStore((s) => s.currentPageIndex);
  const isPageFlipping = useStoryStore((s) => s.isPageFlipping);

  // Immediately hide the wax seal when flipping away so it never ghosts onto the previous page
  const isOnClosingVow = isSinglePage
    ? currentPageIndex === pageNumber - 1
    : currentPageIndex >= pageNumber - 2;
  const showSeal = isOnClosingVow && !isPageFlipping;
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const holdingRef = useRef(false);

  const stopHold = useCallback((resetProgress: boolean) => {
    holdingRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsHolding(false);
    if (resetProgress) {
      setProgress(0);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const beginHold = useCallback(() => {
    if (isPromiseSealed || holdingRef.current) return;
    holdingRef.current = true;
    setIsHolding(true);
    startTimeRef.current = performance.now();

    const tick = (now: number) => {
      if (!holdingRef.current) return;
      const elapsed = now - startTimeRef.current;
      const next = Math.min(100, (elapsed / HOLD_DURATION_MS) * 100);
      setProgress(next);

      if (next >= 100) {
        holdingRef.current = false;
        rafRef.current = null;
        setIsHolding(false);
        setShowBurst(true);
        sealPromise();
        playSealChime();
        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          try {
            navigator.vibrate([24, 30, 48]);
          } catch {
            // Ignore unsupported haptics
          }
        }
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [isPromiseSealed, sealPromise]);

  const swallowFlipEvent = useCallback((e: SyntheticEvent) => {
    e.stopPropagation();
  }, []);

  const handlePointerDown = useCallback(
    (e: PointerEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      e.preventDefault();
      beginHold();
    },
    [beginHold],
  );

  const handlePointerEnd = useCallback(
    (e: PointerEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      if (!isPromiseSealed) {
        stopHold(true);
      }
    },
    [isPromiseSealed, stopHold],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.stopPropagation();
        e.preventDefault();
        if (!e.repeat) {
          beginHold();
        }
      }
    },
    [beginHold],
  );

  const handleKeyUp = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.stopPropagation();
        if (!isPromiseSealed) {
          stopHold(true);
        }
      }
    },
    [isPromiseSealed, stopHold],
  );

  const effectiveProgress = isPromiseSealed ? 100 : progress;
  const strokeOffset = SEAL_RING_CIRCUMFERENCE * (1 - effectiveProgress / 100);

  return (
    <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-10 py-6 text-center sm:px-12">
      <p className="font-serif text-[11px] uppercase tracking-[0.26em] text-[#8f2232]">
        Estd. 01 · 01 · 2023
      </p>
      <h2 className="mt-1.5 font-script text-[34px] leading-tight text-[#5a1a24] sm:text-[42px]">
        Happy Anniversary
      </h2>
      <p className="mt-2 max-w-[250px] font-handwriting text-[20px] leading-snug text-[#462f22] sm:max-w-[270px] sm:text-2xl">
        From our first meet at ISKCON to forever — my favorite place will always be right next to
        you.
      </p>

      {/* Interactive Press & Hold Wax Seal */}
      <div
        className={`relative mt-4 flex flex-col items-center transition-opacity duration-100 ease-out ${
          showSeal ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {showBurst && (
          <div className="pointer-events-none absolute top-1/2 left-1/2 z-20" aria-hidden="true">
            {BURST_HEARTS.map((h) => (
              <svg
                key={h.id}
                viewBox="0 0 24 24"
                width={h.size}
                height={h.size}
                className="animate-promise-heart absolute top-0 left-0"
                style={
                  {
                    '--hx': `${h.x}px`,
                    '--hy': `${h.y}px`,
                    '--hr': `${h.r}deg`,
                    '--hd': `${h.d}ms`,
                  } as CSSProperties
                }
                aria-hidden="true"
              >
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill={h.color}
                />
              </svg>
            ))}
          </div>
        )}

        <button
          type="button"
          data-no-swipe="true"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onMouseDown={swallowFlipEvent}
          onTouchStart={swallowFlipEvent}
          onClick={swallowFlipEvent}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          aria-label={
            isPromiseSealed
              ? 'Our promise is sealed forever'
              : 'Press and hold the wax seal to seal our promise'
          }
          className={`group relative flex h-28 w-28 touch-none select-none items-center justify-center rounded-full transition-transform duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c89d58] ${
            isPromiseSealed
              ? 'cursor-default'
              : isHolding
                ? 'cursor-grabbing scale-[0.94]'
                : 'cursor-pointer hover:scale-[1.03]'
          }`}
        >
          {/* Golden circular progress ring */}
          <svg
            viewBox="0 0 112 112"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="56"
              cy="56"
              r={SEAL_RING_RADIUS}
              fill="none"
              stroke={isPromiseSealed ? 'rgba(200, 157, 88, 0.35)' : 'rgba(143, 34, 50, 0.22)'}
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
            <circle
              cx="56"
              cy="56"
              r={SEAL_RING_RADIUS}
              fill="none"
              stroke={isPromiseSealed ? '#c89d58' : '#a31f34'}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={SEAL_RING_CIRCUMFERENCE}
              strokeDashoffset={strokeOffset}
              style={{
                transition: isHolding ? 'none' : 'stroke-dashoffset 220ms ease-out',
              }}
            />
          </svg>

          <img
            src="/assets/wax-seal.webp"
            alt="Anniversary wax seal"
            loading="eager"
            decoding="sync"
            draggable={false}
            className={`h-[86px] w-[86px] object-contain transition-all duration-300 ${
              isPromiseSealed
                ? 'drop-shadow-[0_0_16px_rgba(200,157,88,0.75)]'
                : 'drop-shadow-[0_8px_14px_rgba(42,14,16,0.34)]'
            }`}
          />
        </button>

        {isPromiseSealed ? (
          <div className="mt-2.5 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c89d58]/65 bg-[#fff8ea]/90 px-3 py-0.5 font-serif text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a1b2b] shadow-sm">
              ✦ Promise Sealed Forever ✦
            </span>
            <p className="mt-2 max-w-[265px] font-handwriting text-[18px] leading-snug text-[#5a1a24]">
              You just sealed our forever, Khepi — no matter how hard the road gets, my hand is
              never letting go of yours. ♥
            </p>
          </div>
        ) : (
          <p className="mt-2 rounded-full border border-[#b99a74]/50 bg-[#fbf5e9]/85 px-3 py-0.5 font-serif text-[10px] uppercase tracking-[0.16em] text-[#6d4e39]">
            {isHolding ? 'Hold steady… sealing our forever' : 'Press & hold to seal our promise'}
          </p>
        )}
      </div>

      <p className="mt-3 font-script text-[28px] text-[#8f2232]">Love you Khepi ♥</p>
    </div>
  );
}

const DiaryPageSheetBase = forwardRef<HTMLDivElement, DiaryPageSheetProps>(function DiaryPageSheet(
  { page, isReal, isSinglePage = false, onInspectPhoto },
  ref,
) {
  const isLeftPage = page.pageNumber % 2 === 1;
  const density = Math.min(Math.max(page.photos.length, 1), 3) as 1 | 2 | 3;

  const edgeClass = isSinglePage
    ? 'diary-page-single'
    : isLeftPage
      ? 'diary-page-left'
      : 'diary-page-right';

  // Use perimeter-only slots on the Closing Vow page so doodles never overlap the center vow or sign-off
  const activeDoodleSlots = page.isClosingVowPage ? CLOSING_VOW_DOODLE_SLOTS : DOODLE_SLOTS;
  const pageDoodles: DoodleKind[] = activeDoodleSlots.map((_, idx) => {
    if (idx < page.doodles.length) return page.doodles[idx];
    return EXTRA_ROMANTIC_DOODLES[(page.pageNumber * 5 + idx) % EXTRA_ROMANTIC_DOODLES.length];
  });

  return (
    <div
      ref={ref}
      className={`diary-sheet relative h-full w-full overflow-hidden text-[#302119] select-none ${edgeClass}`}
    >
      {/* Hand-drawn dashed stitch journal border */}
      <div
        className="pointer-events-none absolute inset-2.5 rounded-[4px] border-[1.5px] border-dashed border-[#6b4c38]/42"
        aria-hidden="true"
      />

      {/* Delicate hand-drawn journal background marks — skipped on Closing Vow page for crisp text clarity */}
      {!page.isClosingVowPage && (
        <svg
          viewBox="0 0 360 500"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
          aria-hidden="true"
        >
          {/* Dashed heart-loop trails */}
          <path
            d="M44 92C78 126 36 174 68 218C92 252 54 304 84 362C102 396 64 434 94 466"
            stroke="#8f2232"
            strokeWidth="1.3"
            strokeDasharray="4 4"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M316 96C282 138 326 194 294 246C270 284 314 344 282 406C266 436 296 458 272 474"
            stroke="#6b4c38"
            strokeWidth="1.2"
            strokeDasharray="3 4"
            strokeLinecap="round"
            opacity="0.45"
          />
          {/* Scattered tiny journal '+' marks below heading */}
          <path
            d="M26 104H34M30 100V108"
            stroke="#8f2232"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M326 112H334M330 108V116"
            stroke="#6b4c38"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M28 212H36M32 208V216"
            stroke="#c2410c"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M324 226H332M328 222V230"
            stroke="#8f2232"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M26 322H34M30 318V326"
            stroke="#1d4ed8"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M324 334H332M328 330V338"
            stroke="#0f766e"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M32 442H40M36 438V446"
            stroke="#6b4c38"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M316 446H324M320 442V450"
            stroke="#8f2232"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Scattered tiny 'o' rings below heading */}
          <circle cx="58" cy="118" r="3" stroke="#8f2232" strokeWidth="1.3" />
          <circle cx="302" cy="126" r="3" stroke="#c89d58" strokeWidth="1.3" />
          <circle cx="332" cy="186" r="3" stroke="#8f2232" strokeWidth="1.3" />
          <circle cx="28" cy="276" r="3" stroke="#c89d58" strokeWidth="1.3" />
          <circle cx="330" cy="378" r="3" stroke="#7e22ce" strokeWidth="1.3" />
          <circle cx="28" cy="392" r="3" stroke="#8f2232" strokeWidth="1.3" />
          <circle cx="180" cy="476" r="3" stroke="#8f2232" strokeWidth="1.3" />
          <circle cx="132" cy="470" r="2.6" stroke="#c89d58" strokeWidth="1.3" />
          <circle cx="230" cy="470" r="2.6" stroke="#0f766e" strokeWidth="1.3" />
          {/* Tiny solid crimson & rose hearts tucked in whitespace below heading */}
          <path
            d="M24 152C21 149.5 20 147.5 21.5 146C22.6 145 23.7 145.8 24 146.8C24.3 145.8 25.4 145 26.5 146C28 147.5 27 149.5 24 152Z"
            fill="#e35d75"
          />
          <path
            d="M336 154C333 151.5 332 149.5 333.5 148C334.6 147 335.7 147.8 336 148.8C336.3 147.8 337.4 147 338.5 148C340 149.5 339 151.5 336 154Z"
            fill="#c42847"
          />
          <path
            d="M26 258C23 255.5 22 253.5 23.5 252C24.6 251 25.7 251.8 26 252.8C26.3 251.8 27.4 251 28.5 252C30 253.5 29 255.5 26 258Z"
            fill="#c42847"
          />
          <path
            d="M334 294C331 291.5 330 289.5 331.5 288C332.6 287 333.7 287.8 334 288.8C334.3 287.8 335.4 287 336.5 288C338 289.5 337 291.5 334 294Z"
            fill="#e35d75"
          />
          <path
            d="M88 474C85 471.5 84 469.5 85.5 468C86.6 467 87.7 467.8 88 468.8C88.3 467.8 89.4 467 90.5 468C92 469.5 91 471.5 88 474Z"
            fill="#c42847"
          />
          <path
            d="M276 474C273 471.5 272 469.5 273.5 468C274.6 467 275.7 467.8 276 468.8C276.3 467.8 277.4 467 278.5 468C280 469.5 279 471.5 276 474Z"
            fill="#c42847"
          />
          <path
            d="M180 264C177 261.5 176 259.5 177.5 258C178.6 257 179.7 257.8 180 258.8C180.3 257.8 181.4 257 182.5 258C184 259.5 183 261.5 180 264Z"
            fill="#e35d75"
          />
        </svg>
      )}

      {/* Romantic hand-drawn doodles framing the page */}
      {pageDoodles.map((kind, idx) => {
        const slot = activeDoodleSlots[idx];
        return (
          <div
            key={`${page.pageNumber}-${kind}-${idx}`}
            className={`pointer-events-none absolute z-[1] ${page.isClosingVowPage ? 'opacity-75' : 'opacity-85'} ${slot.pos}`}
            aria-hidden="true"
          >
            <ScrapbookDoodle kind={kind} className={slot.size} />
          </div>
        );
      })}

      {/* Closing Vow Page */}
      {page.isClosingVowPage ? (
        <ClosingVowSection pageNumber={page.pageNumber} isSinglePage={isSinglePage} />
      ) : (
        <div className="relative z-10 flex h-full w-full flex-col overflow-hidden px-5 pt-4 pb-6">
          {/* Clean heading zone — completely free of overlapping doodles */}
          {page.isChapterStart ? (
            <header className="mb-1.5 flex shrink-0 items-baseline justify-between gap-2 border-b border-[#b99a74]/45 pb-1">
              <div className="flex items-baseline gap-1.5 min-w-0">
                <span className="shrink-0 font-serif text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8f2232]">
                  Ch {page.chapterNumber}
                </span>
                <h2 className="truncate font-script text-[22px] leading-none text-[#3d251b]">
                  {page.chapterTitle}
                </h2>
              </div>
              {page.scribble && (
                <span className="shrink-0 font-handwriting text-[13px] font-semibold text-[#9a2240] -rotate-2">
                  {page.scribble}
                </span>
              )}
            </header>
          ) : page.scribble ? (
            <div className="mb-1 flex shrink-0 justify-end pr-2">
              <span className="font-handwriting text-[14px] font-semibold text-[#9a2240] rotate-1">
                {page.scribble}
              </span>
            </div>
          ) : (
            <div className="h-1 shrink-0" />
          )}

          {density === 1 && (
            <div className="flex min-h-0 flex-1 items-center justify-center py-2">
              {page.photos[0] && (
                <ScrapbookPhotoCard
                  photo={page.photos[0]}
                  isReal={isReal}
                  density={1}
                  layoutVariant="single"
                  isMobile={isSinglePage}
                  onInspect={onInspectPhoto}
                />
              )}
            </div>
          )}

          {density === 2 &&
            (page.photos.every((ph) => ph.aspect === 'portrait') ? (
              <div className="flex min-h-0 flex-1 flex-row items-center justify-center gap-3 py-1">
                {page.photos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    className={`flex min-h-0 min-w-0 flex-1 items-center justify-center ${
                      idx === 0 ? '-translate-y-2.5' : 'translate-y-2.5'
                    }`}
                  >
                    <ScrapbookPhotoCard
                      photo={photo}
                      isReal={isReal}
                      density={2}
                      layoutVariant="row-pair"
                      isMobile={isSinglePage}
                      onInspect={onInspectPhoto}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex min-h-0 flex-1 flex-col items-center justify-evenly gap-1.5 py-1">
                {page.photos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    className={`flex min-h-0 flex-1 w-full items-center justify-center ${
                      idx === 0 ? '-translate-x-1.5' : 'translate-x-1.5'
                    }`}
                  >
                    <ScrapbookPhotoCard
                      photo={photo}
                      isReal={isReal}
                      density={2}
                      layoutVariant="stack-pair"
                      isMobile={isSinglePage}
                      onInspect={onInspectPhoto}
                    />
                  </div>
                ))}
              </div>
            ))}

          {density === 3 && (
            <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 items-center justify-items-center gap-x-2 gap-y-1.5 py-1">
              {page.photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  className={`flex h-full min-h-0 w-full items-center justify-center ${
                    idx === 2 ? 'col-span-2 max-w-[74%]' : ''
                  }`}
                >
                  <ScrapbookPhotoCard
                    photo={photo}
                    isReal={isReal}
                    density={3}
                    layoutVariant={idx === 2 ? 'grid-bottom' : 'grid-top'}
                    isMobile={isSinglePage}
                    onInspect={onInspectPhoto}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <span
        className={`pointer-events-none absolute bottom-1.5 z-10 font-serif text-[10px] tracking-[0.2em] text-[#7d634d]/85 ${
          isSinglePage ? 'right-4' : isLeftPage ? 'left-4' : 'right-4'
        }`}
      >
        {page.pageNumber}
      </span>
    </div>
  );
});

export const DiaryPageSheet = memo(DiaryPageSheetBase);
