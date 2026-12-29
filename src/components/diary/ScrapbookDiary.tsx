'use client';

import HTMLFlipBook, {
  type BookSnapshot,
  type FlipBookHandle,
  type FlipbookEventMap,
} from '@gullabs/react-flipbook';
import gsap from 'gsap';
import { ArrowLeft, ChevronLeft, ChevronRight, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import type { MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CoverNerdStickers } from '@/components/diary/CoverNerdStickers';
import { DiaryPageSheet } from '@/components/diary/DiaryPageSheet';
import { DiaryPaperCreatures } from '@/components/diary/DiaryPaperCreatures';
import { buildMobileLayout, type ScrapbookPhoto, STORY_MANIFEST } from '@/config/story.manifest';
import { playPageTurnRustle, preloadPageTurnAudio } from '@/lib/audio';
import { useStoryStore } from '@/store/story-store';

interface ScrapbookDiaryProps {
  onBackToLetter?: () => void;
}

export function ScrapbookDiary({ onBackToLetter }: ScrapbookDiaryProps) {
  const flipBookRef = useRef<FlipBookHandle>(null);
  const closedBookRef = useRef<HTMLDivElement>(null);
  const frontCoverRef = useRef<HTMLDivElement>(null);
  const openBookRef = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [viewportReady, setViewportReady] = useState(false);
  const [isOpeningCover, setIsOpeningCover] = useState(true);
  const [inspectedPhoto, setInspectedPhoto] = useState<ScrapbookPhoto | null>(null);
  const [lightboxShowReal, setLightboxShowReal] = useState(false);

  const currentPageIndex = useStoryStore((s) => s.currentPageIndex);
  const isRealMode = useStoryStore((s) => s.isRealMode);
  const isMuted = useStoryStore((s) => s.isMuted);
  const isPromiseSealed = useStoryStore((s) => s.isPromiseSealed);
  const isPageFlipping = useStoryStore((s) => s.isPageFlipping);
  const setCurrentPageIndex = useStoryStore((s) => s.setCurrentPageIndex);
  const setIsPageFlipping = useStoryStore((s) => s.setPageFlipping);
  const toggleRealMode = useStoryStore((s) => s.toggleRealMode);
  const toggleMuted = useStoryStore((s) => s.toggleMuted);

  // Keep refs so callbacks never change identity (prevents flipbook DOM re-sync flicker)
  const isRealModeRef = useRef(isRealMode);
  isRealModeRef.current = isRealMode;
  const lastPageRef = useRef(currentPageIndex);
  const lastRustleAtRef = useRef(0);
  const flipStateRef = useRef<string>('read');
  const touchStartRef = useRef<{
    x: number;
    y: number;
    time: number;
    nativeFolded: boolean;
  } | null>(null);
  const suppressClickUntilRef = useRef(0);
  const lastSwipeFlipAtRef = useRef(0);

  const mobileLayout = useMemo(() => buildMobileLayout(), []);
  const pages = isMobile ? mobileLayout.pages : STORY_MANIFEST.pages;
  const chapters = isMobile ? mobileLayout.chapters : STORY_MANIFEST.chapters;
  const totalPages = pages.length;

  const safePageIndex = Math.min(currentPageIndex, totalPages - 1);
  const activePage = pages[safePageIndex] ?? pages[0];
  const activeChapterIndex = activePage.chapterIndex;
  const activeChapter = chapters[activeChapterIndex] ?? chapters[0];

  const visiblePages = useMemo(() => {
    if (isMobile) {
      return activePage ? [activePage] : [];
    }
    const spreadStart = safePageIndex % 2 === 0 ? safePageIndex : safePageIndex - 1;
    const left = pages[spreadStart];
    const right = pages[spreadStart + 1];
    return [left, right].filter((p): p is (typeof pages)[number] => Boolean(p));
  }, [isMobile, activePage, safePageIndex, pages]);

  // Detect mobile (< 768px) for 1-page-at-a-time full-screen view vs 2-page PC spread
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => {
      setIsMobile(mq.matches);
      setViewportReady(true);
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Eagerly preload & decode all cartoons and real photos into GPU cache
  useEffect(() => {
    const preloaded: HTMLImageElement[] = [];
    for (const page of STORY_MANIFEST.pages) {
      for (const photo of page.photos) {
        const c = new window.Image();
        c.src = photo.cartoonSrc;
        c.decode?.().catch(() => {});
        preloaded.push(c);

        if (photo.realSrc) {
          const r = new window.Image();
          r.src = photo.realSrc;
          r.decode?.().catch(() => {});
          preloaded.push(r);
        }
      }
    }
    const seal = new window.Image();
    seal.src = '/assets/wax-seal.webp';
    seal.decode?.().catch(() => {});
    preloaded.push(seal);

    const lockCouple = new window.Image();
    lockCouple.src = '/assets/lock-couple.webp';
    lockCouple.decode?.().catch(() => {});
    preloaded.push(lockCouple);

    preloadPageTurnAudio();

    return () => {
      preloaded.length = 0;
    };
  }, []);

  // Realistic closed-book -> hinged front cover swing -> pages revealed ONLY as cover opens
  useEffect(() => {
    if (!viewportReady) return;
    const closedEl = closedBookRef.current;
    const coverEl = frontCoverRef.current;
    const openEl = openBookRef.current;
    if (!closedEl || !coverEl || !openEl) {
      setIsOpeningCover(false);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      gsap.set(openEl, { autoAlpha: 1, scale: 1 });
      setIsOpeningCover(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => setIsOpeningCover(false),
    });

    gsap.set(openEl, { autoAlpha: 0, scale: 0.98 });
    gsap.set(closedEl, {
      xPercent: 0,
      scale: 0.92,
      autoAlpha: 0,
    });
    gsap.set(coverEl, { rotateY: 0 });

    tl.to(closedEl, {
      autoAlpha: 1,
      scale: 1,
      duration: 0.45,
      ease: 'power2.out',
    })
      .to(
        closedEl,
        {
          xPercent: isMobile ? 0 : 50,
          duration: 0.5,
          ease: 'power2.inOut',
        },
        '+=0.65',
      )
      .to(
        coverEl,
        {
          rotateY: -176,
          duration: 1.05,
          ease: 'power3.inOut',
        },
        '-=0.12',
      )
      .to(
        openEl,
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.42,
          ease: 'power2.out',
        },
        '-=0.45',
      )
      .to(
        closedEl,
        {
          autoAlpha: 0,
          duration: 0.28,
          ease: 'power1.out',
        },
        '-=0.18',
      );

    return () => {
      tl.kill();
    };
  }, [viewportReady, isMobile]);

  const triggerPageTurnSound = useCallback(() => {
    const now = performance.now();
    if (now - lastRustleAtRef.current < 200) return;
    lastRustleAtRef.current = now;
    playPageTurnRustle();
  }, []);

  // Fire page.mp3 & vanish overlay elements immediately the moment an actual flip or drag begins
  const handleFlipStateChange = useCallback(
    (info: FlipbookEventMap['changeState']) => {
      flipStateRef.current = info.state;
      if (info.state === 'flipping' || info.state === 'user_fold') {
        setIsPageFlipping(true);
        if (touchStartRef.current) {
          touchStartRef.current.nativeFolded = true;
        }
        if (info.state === 'flipping') {
          triggerPageTurnSound();
        }
      } else if (info.state === 'read') {
        setIsPageFlipping(false);
      }
    },
    [setIsPageFlipping, triggerPageTurnSound],
  );

  const handlePageChange = useCallback(
    (snapshot: BookSnapshot) => {
      if (typeof snapshot.page === 'number') {
        if (snapshot.page !== lastPageRef.current) {
          lastPageRef.current = snapshot.page;
          // Fallback for instant / reduced-motion page turns that skip the 'flipping' state
          if (performance.now() - lastRustleAtRef.current > 900) {
            triggerPageTurnSound();
          }
        }
        flipStateRef.current = 'read';
        setCurrentPageIndex(snapshot.page);
        setIsPageFlipping(false);
      }
    },
    [setCurrentPageIndex, setIsPageFlipping, triggerPageTurnSound],
  );

  const handlePrev = useCallback(() => {
    setIsPageFlipping(true);
    flipBookRef.current?.flipPrev('bottom');
  }, [setIsPageFlipping]);

  const handleNext = useCallback(() => {
    setIsPageFlipping(true);
    flipBookRef.current?.flipNext('bottom');
  }, [setIsPageFlipping]);

  const handleJumpChapter = useCallback(
    (startPageIndex: number) => {
      if (startPageIndex !== lastPageRef.current) {
        setIsPageFlipping(true);
      }
      flipBookRef.current?.flipToPage(startPageIndex);
    },
    [setIsPageFlipping],
  );

  // Stable callback reference ([]) so pageElements NEVER recreate on page turn -> ZERO FLICKER!
  const handleInspectPhoto = useCallback((photo: ScrapbookPhoto) => {
    setLightboxShowReal(Boolean(photo.realSrc) && isRealModeRef.current);
    setInspectedPhoto(photo);
  }, []);

  // Keyboard navigation on PC
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (inspectedPhoto) {
        if (e.key === 'Escape') setInspectedPhoto(null);
        return;
      }
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, inspectedPhoto]);

  // Only updates when isRealMode or viewport mode changes — NEVER on page turn!
  // On desktop 2-page spreads, append a matching opaque cream-parchment closing endpaper when
  // page count is odd so the final spread is a complete 2-page pair (eliminates ch7-2 bleed on flip).
  const pageElements = useMemo(() => {
    const sheets = pages.map((page) => (
      <DiaryPageSheet
        key={`${isMobile ? 'm' : 'd'}-${page.pageNumber}`}
        page={page}
        isReal={isRealMode}
        isSinglePage={isMobile}
        onInspectPhoto={handleInspectPhoto}
      />
    ));

    if (!isMobile && pages.length % 2 === 1) {
      sheets.push(
        <div
          key="d-closing-endpaper"
          className="diary-sheet diary-page-right relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-10 text-center text-[#302119] select-none"
        >
          <div
            className="pointer-events-none absolute inset-2.5 rounded-[4px] border-[1.5px] border-dashed border-[#6b4c38]/42"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col items-center gap-3 opacity-85">
            <span className="font-serif text-[10px] uppercase tracking-[0.28em] text-[#8f2232]">
              Chapter VIII &amp; Beyond
            </span>
            <div className="h-px w-16 bg-[#c89d58]/60" />
            <p className="max-w-[230px] font-handwriting text-[22px] leading-snug text-[#4d3324]">
              Saved for all the mornings, trips &amp; lifetimes we haven&apos;t lived yet…
            </p>
            <span className="mt-1 font-script text-[26px] text-[#8f2232]">Always Yours ♥</span>
          </div>
        </div>,
      );
    }

    return sheets;
  }, [pages, isRealMode, isMobile, handleInspectPhoto]);

  const spreadLabel = useMemo(() => {
    if (isMobile) {
      return `${safePageIndex + 1} / ${totalPages}`;
    }
    const leftNum = safePageIndex + 1;
    const rightNum = Math.min(safePageIndex + 2, totalPages);
    return leftNum === rightNum
      ? `${leftNum} / ${totalPages}`
      : `${leftNum}–${rightNum} / ${totalPages}`;
  }, [safePageIndex, isMobile, totalPages]);

  const atStart = safePageIndex <= 0;
  const atEnd = isMobile ? safePageIndex >= totalPages - 1 : safePageIndex >= totalPages - 2;

  // Mobile horizontal swipe-to-turn (works seamlessly over photos, margins & edge zones without breaking taps or wax-seal hold)
  const handleBookTouchStart = useCallback(
    (e: ReactTouchEvent<HTMLDivElement>) => {
      if (!isMobile || inspectedPhoto || isOpeningCover) return;
      if (e.touches.length !== 1) {
        touchStartRef.current = null;
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-no-swipe="true"]')) {
        touchStartRef.current = null;
        return;
      }
      const touch = e.touches[0];
      touchStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        time: performance.now(),
        nativeFolded: false,
      };
    },
    [isMobile, inspectedPhoto, isOpeningCover],
  );

  const handleBookTouchMove = useCallback((e: ReactTouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.touches.length !== 1) return;
    if (flipStateRef.current === 'user_fold' || flipStateRef.current === 'flipping') {
      touchStartRef.current.nativeFolded = true;
    }
  }, []);

  const handleBookTouchEnd = useCallback(
    (e: ReactTouchEvent<HTMLDivElement>) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || !isMobile || inspectedPhoto || isOpeningCover) return;
      if (
        start.nativeFolded ||
        flipStateRef.current === 'user_fold' ||
        flipStateRef.current === 'flipping'
      ) {
        return;
      }
      const touch = e.changedTouches[0];
      if (!touch) return;

      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      const dt = performance.now() - start.time;
      if (Math.abs(dx) < 44 || Math.abs(dx) <= Math.abs(dy) * 1.35 || dt > 700) return;

      const now = performance.now();
      if (now - lastSwipeFlipAtRef.current < 450) return;

      if (dx < 0 && !atEnd) {
        lastSwipeFlipAtRef.current = now;
        suppressClickUntilRef.current = now + 400;
        handleNext();
      } else if (dx > 0 && !atStart) {
        lastSwipeFlipAtRef.current = now;
        suppressClickUntilRef.current = now + 400;
        handlePrev();
      }
    },
    [isMobile, inspectedPhoto, isOpeningCover, atEnd, atStart, handleNext, handlePrev],
  );

  const handleBookTouchCancel = useCallback(() => {
    touchStartRef.current = null;
  }, []);

  const handleBookClickCapture = useCallback((e: ReactMouseEvent<HTMLDivElement>) => {
    if (performance.now() < suppressClickUntilRef.current) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, []);

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between px-2 pt-[max(0.375rem,env(safe-area-inset-top))] pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-5 sm:py-4">
      {/* Compact Top Bar — tuned so mobile browser URL bar never crowds the diary */}
      <header className="z-20 flex w-full max-w-[980px] shrink-0 items-center justify-between gap-2">
        {onBackToLetter ? (
          <button
            type="button"
            onClick={onBackToLetter}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#c89d58]/35 bg-[#2d1e17]/75 px-2.5 py-1 font-serif text-[11px] uppercase tracking-[0.14em] text-[#f3e3c9] backdrop-blur-sm transition hover:bg-[#3d291f] cursor-pointer sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs sm:tracking-[0.16em]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#c89d58]" />
            Letter
          </button>
        ) : (
          <span className="w-14 shrink-0 sm:w-16" />
        )}

        <div className="flex min-w-0 flex-1 flex-col items-center text-center">
          <span className="font-serif text-[9px] uppercase tracking-[0.2em] text-[#d8b170] sm:text-[10px] sm:tracking-[0.26em]">
            Ch {activeChapter.chapterNumber} · {spreadLabel}
          </span>
          <h1 className="max-w-full truncate font-script text-[21px] leading-tight text-[#fbf1e2] sm:text-3xl sm:leading-none">
            {activeChapter.title}
          </h1>
        </div>

        <button
          type="button"
          onClick={toggleMuted}
          aria-label={isMuted ? 'Unmute music and sounds' : 'Mute music and sounds'}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#c89d58]/35 bg-[#2d1e17]/75 px-2.5 py-1 font-serif text-[11px] uppercase tracking-[0.14em] text-[#f3e3c9] backdrop-blur-sm transition hover:bg-[#3d291f] cursor-pointer sm:px-3 sm:py-1.5 sm:text-xs sm:tracking-[0.16em]"
        >
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5 text-[#c89d58]/70" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#c89d58]" />
          )}
          <span className="hidden sm:inline">{isMuted ? 'Muted' : 'Music'}</span>
        </button>
      </header>

      {/* Open Leather-Bound Scrapbook Diary — snug proportional leather frame on both PC and mobile */}
      <main className="diary-cover-stage relative my-1 flex w-full max-w-[1120px] flex-1 items-center justify-center sm:my-1.5">
        <div
          ref={openBookRef}
          style={{
            opacity: isOpeningCover ? 0 : 1,
            visibility: isOpeningCover ? 'hidden' : 'visible',
          }}
          className={`diary-leather relative rounded-2xl shadow-[0_32px_72px_rgba(0,0,0,0.72),0_0_0_1px_rgba(200,157,88,0.26)] ${
            isMobile ? 'w-[min(92vw,392px)] p-2' : 'w-full max-w-[1040px] px-7 py-6'
          }`}
        >
          <div
            className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-[#c89d58]/45 sm:inset-2.5"
            aria-hidden="true"
          />

          <span
            className="pointer-events-none absolute top-1.5 left-1.5 h-5 w-5 rounded-tl-xl border-t-2 border-l-2 border-[#d4af68]/85"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute top-1.5 right-1.5 h-5 w-5 rounded-tr-xl border-t-2 border-r-2 border-[#d4af68]/85"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-1.5 left-1.5 h-5 w-5 rounded-bl-xl border-b-2 border-l-2 border-[#d4af68]/85"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-1.5 right-1.5 h-5 w-5 rounded-br-xl border-b-2 border-r-2 border-[#d4af68]/85"
            aria-hidden="true"
          />

          <div className="relative flex items-stretch justify-center rounded-sm bg-[#2d1a11] p-1 shadow-inner">
            <div
              className="diary-stack-left hidden w-2.5 shrink-0 rounded-l-[2px] md:block"
              aria-hidden="true"
            />

            <div
              className="flipbook-no-flicker relative w-full overflow-hidden rounded-[2px] bg-[#f6ede0]"
              onTouchStart={handleBookTouchStart}
              onTouchMove={handleBookTouchMove}
              onTouchEnd={handleBookTouchEnd}
              onTouchCancel={handleBookTouchCancel}
              onClickCapture={handleBookClickCapture}
            >
              {viewportReady && (
                <HTMLFlipBook
                  key={isMobile ? 'mobile-single' : 'desktop-spread'}
                  ref={flipBookRef}
                  width={isMobile ? 360 : 460}
                  height={isMobile ? 510 : 600}
                  sizing="responsive"
                  minWidth={isMobile ? 260 : 300}
                  maxWidth={isMobile ? 380 : 480}
                  minHeight={isMobile ? 380 : 380}
                  maxHeight={isMobile ? 530 : 650}
                  usePortrait={isMobile}
                  hardCovers={false}
                  drawShadow={true}
                  maxShadowOpacity={0.48}
                  flippingTime={760}
                  foldCornerOnHover={true}
                  allowTouchScroll={false}
                  respectInteractiveContent={true}
                  respectReducedMotion={true}
                  pageBackground="#f6ede0"
                  controls="none"
                  initialPage={0}
                  onChangeState={handleFlipStateChange}
                  onPageChange={handlePageChange}
                >
                  {pageElements}
                </HTMLFlipBook>
              )}

              {/* Realistic center page divider / spine crease on PC 2-page spread */}
              {!isMobile && (
                <div
                  className="diary-spine-divider pointer-events-none absolute inset-y-0 left-1/2 z-30 w-10 -translate-x-1/2"
                  aria-hidden="true"
                >
                  <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#25130a]/55" />
                </div>
              )}

              {/* Mobile edge tap zones: left -> prev page, right -> next page */}
              {isMobile && !atStart && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous page"
                  className="absolute inset-y-0 left-0 z-20 w-[12%] bg-transparent focus:outline-none cursor-pointer"
                />
              )}
              {isMobile && !atEnd && (
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next page"
                  className="absolute inset-y-0 right-0 z-20 w-[12%] bg-transparent focus:outline-none cursor-pointer"
                />
              )}
            </div>

            <div
              className="diary-stack-right hidden w-2.5 shrink-0 rounded-r-[2px] md:block"
              aria-hidden="true"
            />

            {/* Layered Paper-Craft Flying Butterflies, Peacock Feather, Flowers, Leaves & Origami Plane */}
            <DiaryPaperCreatures
              visiblePages={visiblePages}
              isMobile={isMobile}
              isOpeningCover={isOpeningCover}
              isPageFlipping={isPageFlipping}
              isPromiseSealed={isPromiseSealed}
            />
          </div>

          <div
            className="pointer-events-none absolute -bottom-5 left-1/2 z-30 h-8 w-3.5 -translate-x-1/2 bg-gradient-to-b from-[#8f2232] to-[#5e1420] shadow-md"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)',
            }}
            aria-hidden="true"
          />
        </div>

        {/* Realistic 3D Closed Hardcover Diary Opening Animation */}
        {isOpeningCover && viewportReady && (
          <div
            ref={closedBookRef}
            className={`pointer-events-none absolute inset-y-0 z-40 flex items-center justify-center ${
              isMobile ? 'w-[min(92vw,392px)]' : 'w-1/2 max-w-[520px]'
            }`}
          >
            {/* Physical 3D hardcover volume: page block edges + cast desk shadow */}
            <div className="diary-sheet relative aspect-[46/60] w-full rounded-r-xl rounded-l-[4px] border-y-4 border-r-4 border-[#351b11] shadow-[0_6px_12px_rgba(0,0,0,0.72),0_28px_64px_rgba(0,0,0,0.78),6px_8px_0_-2px_#e4d3b8,8px_10px_0_-2px_#2f170e]">
              {/* Exposed right-edge stacked paper pages beneath cover overhang */}
              <div
                aria-hidden="true"
                className="diary-stack-right pointer-events-none absolute inset-y-1.5 -right-[6px] w-[6px] rounded-r-[2px] border-y border-r border-[#8a6d4f]/50 shadow-inner"
              />
              <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#1f0f08] via-[#4d2c1c] to-transparent" />

              <div ref={frontCoverRef} className="diary-hinge-cover absolute inset-0">
                <div className="diary-cover-face diary-leather absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-r-xl rounded-l-[4px] border border-[#c89d58]/40 shadow-[10px_16px_34px_rgba(0,0,0,0.68),inset_0_1px_1px_rgba(255,236,204,0.28)]">
                  {/* Warm overhead candlelight leather specular sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(255,234,202,0.14)_0%,rgba(255,234,202,0.03)_36%,transparent_54%,rgba(8,3,1,0.34)_100%)]"
                  />

                  {/* 3D Cylindrical Leather Bookbinder Spine + Hinge Groove + 5 Raised Spine Bands */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 z-20 w-6 sm:w-7"
                    style={{
                      background:
                        'linear-gradient(90deg, #160904 0%, #5b3422 26%, #391e12 58%, #130703 82%, rgba(255,222,176,0.16) 90%, transparent 100%)',
                    }}
                  >
                    {[14, 32, 50, 68, 86].map((pct) => (
                      <span
                        key={pct}
                        style={{ top: `${pct}%` }}
                        className="absolute inset-x-0 h-[5px] -translate-y-1/2 bg-gradient-to-b from-[#7a4b33]/75 via-[#2e170d]/85 to-[#0f0603]/90 shadow-[0_2px_3px_rgba(0,0,0,0.65)]"
                      />
                    ))}
                  </div>

                  {/* Blind-tooled recessed leather perimeter groove + saddle-stitch thread */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 left-7 rounded-r-lg rounded-l-[2px] border border-[#120703]/70 shadow-[inset_0_1px_2px_rgba(0,0,0,0.65),0_1px_0_rgba(255,226,184,0.14)] sm:inset-3.5 sm:left-8"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 left-8 rounded-r-md rounded-l-[1px] border border-dashed border-[#c89d58]/42 sm:inset-4.5 sm:left-9"
                  />

                  {/* Antiqued metallic brass corner guards with rivets (top-right & bottom-right) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 z-30 h-9 w-9 rounded-tr-xl bg-gradient-to-bl from-[#e6c37a] via-[#b88940] to-[#6e4c1d] shadow-[inset_1px_-1px_2px_rgba(255,244,214,0.65),-2px_2px_5px_rgba(0,0,0,0.6)]"
                    style={{
                      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 76% 100%, 76% 24%, 0 24%)',
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-0 z-30 h-9 w-9 rounded-br-xl bg-gradient-to-tl from-[#e6c37a] via-[#b88940] to-[#6e4c1d] shadow-[inset_1px_1px_2px_rgba(255,244,214,0.6),-2px_-2px_5px_rgba(0,0,0,0.6)]"
                    style={{
                      clipPath: 'polygon(76% 0, 100% 0, 100% 100%, 0 100%, 0 76%, 76% 76%)',
                    }}
                  />

                  {/* 14 crisp black-and-white die-cut vinyl nerd stickers */}
                  <CoverNerdStickers />

                  {/* Centerpiece couple emblem + hot-stamped gold foil title */}
                  <div className="relative z-20 flex flex-col items-center pl-3 text-center">
                    <img
                      src="/assets/lock-couple.webp"
                      alt="Cartoon couple holding a golden padlock"
                      className="mb-2.5 h-32 w-32 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.68)] sm:mb-3 sm:h-40 sm:w-40"
                    />
                    <p className="gold-foil-text font-script text-4xl sm:text-5xl">Our Story</p>
                    <p className="gold-foil-text mt-1.5 font-serif text-xs font-semibold uppercase tracking-[0.28em]">
                      Estd. 2023
                    </p>
                  </div>
                </div>

                <div className="diary-cover-back diary-endpaper absolute inset-0 rounded-l-xl rounded-r-sm border-4 border-[#351b11] shadow-inner" />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Minimal Bottom Controls: Prev | Real/Cartoon (Global) | Next + 7 Chapter Dots */}
      <footer className="z-20 flex w-full max-w-[960px] shrink-0 flex-col items-center gap-1.5 pt-1 sm:gap-2 sm:pt-2">
        <div className="flex items-center justify-center gap-2.5 sm:gap-4">
          <button
            type="button"
            onClick={handlePrev}
            disabled={atStart}
            className="inline-flex items-center gap-1 rounded-full border border-[#c89d58]/40 bg-[#2d1e17]/85 px-3.5 py-1.5 font-serif text-xs uppercase tracking-[0.16em] text-[#f5e7cf] transition hover:bg-[#3f2a20] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer sm:px-4 sm:py-2"
          >
            <ChevronLeft className="h-4 w-4 text-[#c89d58]" />
            Prev
          </button>

          <button
            type="button"
            onClick={toggleRealMode}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-serif text-xs font-semibold uppercase tracking-[0.18em] shadow-md transition cursor-pointer sm:px-5 sm:py-2 ${
              isRealMode
                ? 'border border-[#c89d58] bg-[#c89d58] text-[#2a1912] hover:bg-[#d8b170]'
                : 'border border-[#c89d58]/60 bg-[#8f2232] text-[#fcf3e6] hover:bg-[#a62a3d]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {isRealMode ? 'Cartoon' : 'Real'}
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={atEnd}
            className="inline-flex items-center gap-1 rounded-full border border-[#c89d58]/40 bg-[#2d1e17]/85 px-3.5 py-1.5 font-serif text-xs uppercase tracking-[0.16em] text-[#f5e7cf] transition hover:bg-[#3f2a20] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer sm:px-4 sm:py-2"
          >
            Next
            <ChevronRight className="h-4 w-4 text-[#c89d58]" />
          </button>
        </div>

        <nav aria-label="Chapters" className="flex items-center justify-center gap-2.5">
          {chapters.map((chapter, idx) => {
            const isActive = idx === activeChapterIndex;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => handleJumpChapter(chapter.startPageIndex)}
                title={`Ch ${chapter.chapterNumber}: ${chapter.title}`}
                aria-label={`Jump to Chapter ${chapter.chapterNumber}: ${chapter.title}`}
                className={`rounded-full transition-all cursor-pointer ${
                  isActive
                    ? 'h-2.5 w-7 bg-[#c89d58] shadow-[0_0_8px_rgba(200,157,88,0.6)]'
                    : 'h-2.5 w-2.5 bg-[#f2e2ca]/35 hover:bg-[#f2e2ca]/65'
                }`}
              />
            );
          })}
        </nav>
      </footer>

      {/* Photo Lightbox */}
      {inspectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={inspectedPhoto.caption}
        >
          <button
            type="button"
            aria-label="Close photo preview"
            onClick={() => setInspectedPhoto(null)}
            className="fixed inset-0 bg-[#180f0b]/88 backdrop-blur-sm cursor-default"
          />
          <div className="paper-grain relative z-10 flex max-h-[90vh] w-full max-w-md flex-col items-center rounded-lg p-3 shadow-2xl ring-1 ring-[#c89d58]/50">
            <button
              type="button"
              onClick={() => setInspectedPhoto(null)}
              aria-label="Close photo"
              className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#c89d58]/60 bg-[#2d1e17] text-[#f9f2e6] shadow-md hover:bg-[#8f2232] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="max-h-[68vh] w-full overflow-hidden rounded bg-[#efe4d2]">
              {!inspectedPhoto.realSrc && lightboxShowReal && inspectedPhoto.flipNote ? (
                <div className="paper-grain flex min-h-[280px] flex-col items-center justify-center p-6 text-center">
                  <span className="font-serif text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8f2232]">
                    Our Promise ♥
                  </span>
                  <div className="my-2 h-px w-14 bg-[#c89d58]/60" />
                  <div className="flex max-w-[340px] flex-col gap-3">
                    {inspectedPhoto.flipNote.split('\n\n').map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 24)}
                        className="font-handwriting text-xl leading-relaxed text-[#3d251b] sm:text-2xl"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ) : (
                <img
                  src={
                    lightboxShowReal && inspectedPhoto.realSrc
                      ? inspectedPhoto.realSrc
                      : inspectedPhoto.cartoonSrc
                  }
                  alt={inspectedPhoto.alt}
                  className="max-h-[68vh] w-full object-contain"
                />
              )}
            </div>

            <div className="mt-3 flex w-full items-center justify-between gap-3 px-1">
              <p className="font-handwriting text-xl font-semibold leading-tight text-[#8f2232]">
                {inspectedPhoto.caption}
              </p>
              {inspectedPhoto.realSrc ? (
                <button
                  type="button"
                  onClick={() => setLightboxShowReal((v) => !v)}
                  className="shrink-0 rounded-full border border-[#8f2232]/40 bg-[#8f2232] px-3.5 py-1 font-serif text-[11px] uppercase tracking-[0.16em] text-[#fdf6eb] hover:bg-[#a62a3d] cursor-pointer"
                >
                  {lightboxShowReal ? 'Cartoon' : 'Real'}
                </button>
              ) : inspectedPhoto.flipNote ? (
                <button
                  type="button"
                  onClick={() => setLightboxShowReal((v) => !v)}
                  className="shrink-0 rounded-full border border-[#8f2232]/40 bg-[#8f2232] px-3.5 py-1 font-serif text-[11px] uppercase tracking-[0.16em] text-[#fdf6eb] hover:bg-[#a62a3d] cursor-pointer"
                >
                  {lightboxShowReal ? 'Photo' : 'Read Note'}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
