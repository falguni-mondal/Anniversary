'use client';

import gsap from 'gsap';
import { memo, useEffect, useRef } from 'react';
import { HandDrawnArrow } from '@/components/diary/ScrapbookDoodles';
import type { InkTone, ScrapbookPhoto, TapeTone } from '@/config/story.manifest';

interface ScrapbookPhotoCardProps {
  photo: ScrapbookPhoto;
  isReal: boolean;
  density: 1 | 2 | 3;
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

function ScrapbookPhotoCardBase({
  photo,
  isReal,
  density,
  isMobile = false,
  onInspect,
}: ScrapbookPhotoCardProps) {
  const realLayerRef = useRef<HTMLDivElement>(null);
  const shimmerRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const realEl = realLayerRef.current;
    const shimmerEl = shimmerRef.current;
    if (!realEl || !shimmerEl) return;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      gsap.set(realEl, {
        clipPath: isReal ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)',
        opacity: isReal ? 1 : 0.99,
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
    tl.to(realEl, {
      clipPath: isReal ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)',
      duration: 0.72,
      ease: 'power2.inOut',
    });

    if (isReal) {
      tl.fromTo(
        shimmerEl,
        { xPercent: -130, opacity: 0.9 },
        { xPercent: 140, opacity: 0, duration: 0.78, ease: 'power2.out' },
        '<0.08',
      );
    }

    return () => {
      tl.kill();
    };
  }, [isReal]);

  // Strictly height-bounded Polaroid sizing so NO photo can ever overflow the diary page
  const frameSizeClass =
    density === 1
      ? photo.aspect === 'landscape'
        ? 'w-[84%] max-w-[310px] max-h-[260px] aspect-[4/3]'
        : 'h-full max-h-[345px] max-w-[82%] aspect-[4/5]'
      : density === 2
        ? isMobile
          ? photo.aspect === 'landscape'
            ? 'w-[78%] max-w-[230px] max-h-[175px] aspect-[4/3]'
            : 'h-full max-h-[195px] max-w-[72%] aspect-[4/5]'
          : photo.aspect === 'landscape'
            ? 'w-[78%] max-w-[235px] max-h-[168px] aspect-[4/3]'
            : 'h-full max-h-[186px] max-w-[70%] aspect-[4/5]'
        : photo.aspect === 'landscape'
          ? 'w-[92%] max-w-[162px] max-h-[124px] aspect-[4/3]'
          : 'h-full max-h-[154px] max-w-[92%] aspect-[4/5]';

  const arrowDir = photo.arrowDir ?? 'up-left';
  const ink = INK_STYLES[photo.inkTone] ?? INK_STYLES.crimson;

  return (
    <figure
      className="relative flex max-h-full w-full flex-col items-center justify-center select-none"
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

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onInspect(photo);
        }}
        className={`group relative block shrink overflow-hidden bg-[#fdfaf3] p-1 pb-2 shadow-[0_6px_16px_rgba(45,27,16,0.24)] ring-1 ring-[#d8c3a5]/85 transition-transform duration-300 hover:scale-[1.025] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f2232] cursor-pointer ${frameSizeClass}`}
        aria-label={`Open photo: ${photo.caption}`}
      >
        <div className="relative h-full w-full overflow-hidden bg-[#efe4d2]">
          <img
            src={photo.cartoonSrc}
            alt={photo.alt}
            loading="eager"
            decoding="sync"
            draggable={false}
            className="h-full w-full object-cover select-none"
          />

          <div
            ref={realLayerRef}
            className="absolute inset-0 overflow-hidden will-change-[clip-path]"
            style={{ clipPath: isReal ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)' }}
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
        </div>
      </button>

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
