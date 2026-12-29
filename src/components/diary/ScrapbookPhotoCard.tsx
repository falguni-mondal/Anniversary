'use client';

import gsap from 'gsap';
import { Maximize2, RotateCw } from 'lucide-react';
import { memo, useEffect, useRef, useState } from 'react';
import { HandDrawnArrow } from '@/components/diary/ScrapbookDoodles';
import type { InkTone, ScrapbookPhoto, TapeTone } from '@/config/story.manifest';

interface ScrapbookPhotoCardProps {
  photo: ScrapbookPhoto;
  isReal: boolean;
  density: 1 | 2 | 3;
  layoutVariant?: 'single' | 'row-pair' | 'stack-pair' | 'grid-top' | 'grid-bottom';
  isMobile?: boolean;
  onInspect: (photo: ScrapbookPhoto) => void;
}

const TAPE_STYLES: Record<TapeTone, string> = {
  rose: 'bg-[#d98a92]/80',
  gold: 'bg-[#d8b46d]/80',
  sage: 'bg-[#94ad92]/80',
  cream: 'bg-[#e6d5b8]/85',
};

const INK_STYLES: Record<InkTone, { hex: string; textClass: string; ringClass: string }> = {
  crimson: {
    hex: '#b81d3a',
    textClass: 'text-[#b81d3a]',
    ringClass: 'ring-[#b81d3a]/20',
  },
  royal: {
    hex: '#1d4ed8',
    textClass: 'text-[#1d4ed8]',
    ringClass: 'ring-[#1d4ed8]/20',
  },
  teal: {
    hex: '#0f766e',
    textClass: 'text-[#0f766e]',
    ringClass: 'ring-[#0f766e]/20',
  },
  plum: {
    hex: '#7e22ce',
    textClass: 'text-[#7e22ce]',
    ringClass: 'ring-[#7e22ce]/20',
  },
  amber: {
    hex: '#c2410c',
    textClass: 'text-[#c2410c]',
    ringClass: 'ring-[#c2410c]/20',
  },
};

function getInnerBounds(
  density: 1 | 2 | 3,
  layoutVariant: ScrapbookPhotoCardProps['layoutVariant'],
  isMobile: boolean,
): { maxW: number; maxH: number } {
  if (density === 1 || layoutVariant === 'single') {
    return isMobile ? { maxW: 296, maxH: 410 } : { maxW: 312, maxH: 382 };
  }
  if (density === 2) {
    if (layoutVariant === 'row-pair') {
      return isMobile ? { maxW: 158, maxH: 328 } : { maxW: 172, maxH: 312 };
    }
    return isMobile ? { maxW: 266, maxH: 198 } : { maxW: 274, maxH: 186 };
  }
  if (layoutVariant === 'grid-bottom') {
    return isMobile ? { maxW: 224, maxH: 162 } : { maxW: 232, maxH: 152 };
  }
  return isMobile ? { maxW: 154, maxH: 162 } : { maxW: 166, maxH: 152 };
}

function FlippableNoteCard({
  photo,
  fitW,
  onInspect,
}: {
  photo: ScrapbookPhoto;
  fitW: number;
  onInspect: (photo: ScrapbookPhoto) => void;
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isCardFlipping, setIsCardFlipping] = useState(false);
  const [flipAngle, setFlipAngle] = useState(0);
  const [animateFlip, setAnimateFlip] = useState(false);
  const flipTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleToggleFlip = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }

    const nextFlipped = !isFlipped;
    const startAngle = isCardFlipping ? flipAngle : isFlipped ? 180 : 0;
    const endAngle = nextFlipped ? 180 : 0;

    setIsFlipped(nextFlipped);
    setIsCardFlipping(true);
    setAnimateFlip(false);
    setFlipAngle(startAngle);

    // Advance to target angle on next paint so CSS transitions cleanly once with zero double-flip
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = window.requestAnimationFrame(() => {
        setAnimateFlip(true);
        setFlipAngle(endAngle);
        rafRef.current = null;
      });
    });

    flipTimerRef.current = window.setTimeout(() => {
      setAnimateFlip(false);
      setIsCardFlipping(false);
      flipTimerRef.current = null;
    }, 760);
  };

  return (
    <div
      style={{
        width: `min(100%, ${fitW + 8}px)`,
        perspective: isCardFlipping ? '1200px' : undefined,
      }}
      className="relative block shrink"
    >
      {/* Dedicated Enlarge button — opens full lightbox without flipping */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onInspect(photo);
        }}
        aria-label={`Enlarge photo: ${photo.caption}`}
        className="absolute top-2.5 right-2.5 z-30 inline-flex items-center gap-1 rounded-full border border-[#e6c98e]/70 bg-[#2d1e17]/88 px-2 py-1 font-serif text-[9px] font-semibold uppercase tracking-[0.12em] text-[#fcf4e6] shadow-md transition hover:bg-[#8f2232] cursor-pointer"
      >
        <Maximize2 className="h-2.5 w-2.5 text-[#f0cf88]" />
        Enlarge
      </button>

      {/* 3D Flip Card Button — uses preserve-3d ONLY during active 700ms card flip so page turns stay silky-smooth */}
      <button
        type="button"
        onClick={handleToggleFlip}
        aria-pressed={isFlipped}
        aria-label={
          isFlipped
            ? 'Flip card back to illustration'
            : `Flip card to read promise: ${photo.caption}`
        }
        className="group relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f2232] cursor-pointer"
      >
        <div
          className="relative w-full"
          style={
            isCardFlipping
              ? {
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${flipAngle}deg)`,
                  transition: animateFlip
                    ? 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'none',
                }
              : undefined
          }
        >
          {/* Front Face: Newlywed Illustration + Click Guidance */}
          {(isCardFlipping || !isFlipped) && (
            <div
              className="relative w-full overflow-hidden bg-[#fdfaf3] p-1 pb-2 shadow-[0_6px_16px_rgba(45,27,16,0.24)] ring-1 ring-[#d8c3a5]/85"
              style={
                isCardFlipping
                  ? { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }
                  : undefined
              }
            >
              <div
                className="relative w-full overflow-hidden bg-[#efe4d2]"
                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              >
                <img
                  src={photo.cartoonSrc}
                  alt={photo.alt}
                  loading="eager"
                  decoding="sync"
                  draggable={false}
                  className="h-full w-full object-cover select-none transition-transform duration-300 group-hover:scale-[1.02]"
                />

                {/* Subtle click/tap guidance pill */}
                <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[#e6c98e]/70 bg-[#2d1e17]/88 px-2.5 py-1 font-serif text-[9.5px] font-medium tracking-[0.06em] text-[#fcf4e6] shadow-md">
                  <RotateCw className="h-2.5 w-2.5 text-[#f0cf88]" />
                  {photo.flipHint ?? 'Tap photo to flip & read'}
                </span>
              </div>
            </div>
          )}

          {/* Back Face: Heartfelt Promise Note */}
          {(isCardFlipping || isFlipped) && (
            <div
              className={`paper-grain flex flex-col justify-between overflow-hidden bg-[#fdf8ed] p-3.5 shadow-[0_8px_20px_rgba(45,27,16,0.28)] ring-1 ring-[#c89d58]/70 sm:p-4 ${
                isCardFlipping ? 'absolute inset-0' : 'relative w-full'
              }`}
              style={
                isCardFlipping
                  ? {
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }
                  : { aspectRatio: `${photo.width} / ${photo.height}` }
              }
            >
              <div className="pointer-events-none absolute inset-2 rounded-[3px] border border-dashed border-[#c89d58]/55" />

              <div className="relative z-10 flex flex-col items-center pt-1 text-center">
                <span className="font-serif text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8f2232]">
                  Our Promise ♥
                </span>
                <div className="mt-1 h-px w-12 bg-[#c89d58]/60" />
              </div>

              <div className="relative z-10 my-auto flex flex-col gap-2 px-1 text-center">
                {(photo.flipNote ?? '').split('\n\n').map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="font-handwriting text-[13.5px] font-medium leading-[1.28] text-[#3d251b] sm:text-[14.5px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="relative z-10 flex items-center justify-center gap-1 pb-0.5 font-serif text-[9px] uppercase tracking-[0.16em] text-[#8f2232]/80">
                <RotateCw className="h-2.5 w-2.5" />
                Tap to flip back
              </div>
            </div>
          )}
        </div>
      </button>
    </div>
  );
}

function ScrapbookPhotoCardBase({
  photo,
  isReal,
  density,
  layoutVariant,
  isMobile = false,
  onInspect,
}: ScrapbookPhotoCardProps) {
  const realLayerRef = useRef<HTMLDivElement>(null);
  const shimmerRef = useRef<HTMLDivElement>(null);
  const initialIsRealRef = useRef(isReal);
  const hasMountedRef = useRef(false);

  const hasReal = Boolean(photo.realSrc);
  const isFlippableNote = Boolean(photo.flipNote);

  useEffect(() => {
    if (!hasReal) return;
    const realEl = realLayerRef.current;
    const shimmerEl = shimmerRef.current;
    if (!realEl || !shimmerEl) return;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      gsap.set(realEl, {
        clipPath: isReal ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)',
      });
      gsap.set(shimmerEl, { xPercent: -130, opacity: 0 });
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      gsap.set(realEl, {
        clipPath: isReal ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)',
      });
      gsap.set(shimmerEl, { opacity: 0 });
      return;
    }

    const tl = gsap.timeline();
    tl.fromTo(
      realEl,
      { clipPath: isReal ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 0%)' },
      {
        clipPath: isReal ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)',
        duration: 0.78,
        ease: 'power2.inOut',
      },
    );

    if (isReal) {
      tl.fromTo(
        shimmerEl,
        { xPercent: -130, opacity: 0.95 },
        { xPercent: 140, opacity: 0, duration: 0.82, ease: 'power2.out' },
        '<0.06',
      );
    }

    return () => {
      tl.kill();
    };
  }, [isReal, hasReal]);

  // Fit the exact natural aspect ratio inside the slot bounds so BOTH cartoon and real
  // display 100% faithfully with zero cropping mismatch and zero page overflow.
  const { maxW, maxH } = getInnerBounds(density, layoutVariant, isMobile);
  const ratio = photo.width / photo.height;
  const fitW = Math.max(68, Math.min(maxW, Math.round(maxH * ratio)));

  const arrowDir = photo.arrowDir ?? 'up-left';
  const ink = INK_STYLES[photo.inkTone] ?? INK_STYLES.crimson;

  return (
    <figure
      className="relative flex max-h-full max-w-full flex-col items-center justify-center select-none"
      style={{ transform: `rotate(${photo.tiltDeg}deg)` }}
    >
      {/* Translucent washi tape strip */}
      <span
        className={`washi-tape -top-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none ${TAPE_STYLES[photo.tapeTone]}`}
        style={{
          transform: `translateX(-50%) rotate(${photo.tiltDeg > 0 ? -4 : 4}deg)`,
        }}
        aria-hidden="true"
      />

      {isFlippableNote ? (
        <FlippableNoteCard photo={photo} fitW={fitW} onInspect={onInspect} />
      ) : (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onInspect(photo);
          }}
          style={{ width: `min(100%, ${fitW + 8}px)` }}
          className="group relative block shrink overflow-hidden bg-[#fdfaf3] p-1 pb-2 shadow-[0_6px_16px_rgba(45,27,16,0.24)] ring-1 ring-[#d8c3a5]/85 transition-transform duration-300 hover:scale-[1.025] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f2232] cursor-pointer"
          aria-label={`Open photo: ${photo.caption}`}
        >
          <div
            className="relative w-full overflow-hidden bg-[#efe4d2]"
            style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
          >
            <img
              src={photo.cartoonSrc}
              alt={photo.alt}
              loading="eager"
              decoding="sync"
              draggable={false}
              className="h-full w-full object-cover select-none"
            />

            {hasReal && photo.realSrc && (
              <>
                <div
                  ref={realLayerRef}
                  className="absolute inset-0 overflow-hidden will-change-[clip-path]"
                  style={{
                    clipPath: initialIsRealRef.current
                      ? 'inset(0% 0% 0% 0%)'
                      : 'inset(0% 100% 0% 0%)',
                  }}
                >
                  <img
                    src={photo.realSrc}
                    alt={photo.alt}
                    loading="eager"
                    decoding="sync"
                    draggable={false}
                    className="h-full w-full object-cover select-none"
                  />
                </div>

                <div
                  ref={shimmerRef}
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#f6df9d]/70 to-transparent opacity-0"
                  aria-hidden="true"
                />

                {isReal && (
                  <span className="pointer-events-none absolute bottom-1 right-1 rounded-full bg-[#302119]/78 px-1.5 py-0.5 font-serif text-[8px] uppercase tracking-[0.14em] text-[#f9f2e6]">
                    real
                  </span>
                )}
              </>
            )}
          </div>
        </button>
      )}

      {/* Vibrant colored handwritten arrow-linked scrapbook note */}
      <figcaption
        className={`mt-1 flex shrink-0 items-center gap-0.5 max-w-[96%] ${
          arrowDir === 'up-right' ? 'flex-row-reverse' : ''
        }`}
      >
        <HandDrawnArrow
          direction={arrowDir}
          color={ink.hex}
          className={density === 3 ? 'h-3.5 w-3.5 shrink-0' : 'h-4 w-4 shrink-0'}
        />
        <span
          className={`rounded-sm bg-[#fdf8ef]/90 px-1.5 py-0.5 font-handwriting font-semibold shadow-[0_1px_2px_rgba(45,27,16,0.12)] ring-1 ${ink.textClass} ${ink.ringClass} ${
            density === 3 ? 'text-[12px] leading-none' : 'text-[14px] leading-[1.08]'
          }`}
        >
          {photo.caption}
        </span>
      </figcaption>
    </figure>
  );
}

export const ScrapbookPhotoCard = memo(ScrapbookPhotoCardBase);
