'use client';

import HTMLFlipBook, { type BookSnapshot, type FlipBookHandle } from '@gullabs/react-flipbook';
import gsap from 'gsap';
import { ArrowLeft, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DiaryPageSheet } from '@/components/diary/DiaryPageSheet';
import { buildMobileLayout, type ScrapbookPhoto, STORY_MANIFEST } from '@/config/story.manifest';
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
  const setCurrentPageIndex = useStoryStore((s) => s.setCurrentPageIndex);
  const toggleRealMode = useStoryStore((s) => s.toggleRealMode);

  // Keep a ref so handleInspectPhoto never changes identity (prevents flipbook DOM re-sync flicker)
  const isRealModeRef = useRef(isRealMode);
  isRealModeRef.current = isRealMode;

  const mobileLayout = useMemo(() => buildMobileLayout(), []);
  const pages = isMobile ? mobileLayout.pages : STORY_MANIFEST.pages;
  const chapters = isMobile ? mobileLayout.chapters : STORY_MANIFEST.chapters;
  const totalPages = pages.length;

  const safePageIndex = Math.min(currentPageIndex, totalPages - 1);
  const activePage = pages[safePageIndex] ?? pages[0];
  const activeChapterIndex = activePage.chapterIndex;
  const activeChapter = chapters[activeChapterIndex] ?? chapters[0];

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

  // Eagerly preload & decode ALL 63 cartoons + ALL 63 real photos into GPU cache
  useEffect(() => {
    const preloaded: HTMLImageElement[] = [];
    for (const page of STORY_MANIFEST.pages) {
      for (const photo of page.photos) {
        const c = new window.Image();
        c.src = photo.cartoonSrc;
        c.decode?.().catch(() => {});
        preloaded.push(c);

        const r = new window.Image();
        r.src = photo.realSrc;
        r.decode?.().catch(() => {});
        preloaded.push(r);
      }
    }
    const seal = new window.Image();
    seal.src = '/assets/wax-seal.png';
    seal.decode?.().catch(() => {});
    preloaded.push(seal);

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
        '+=0.25',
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

  const handlePageChange = useCallback(
    (snapshot: BookSnapshot) => {
      if (typeof snapshot.page === 'number') {
        setCurrentPageIndex(snapshot.page);
      }
    },
    [setCurrentPageIndex],
  );

  const handlePrev = useCallback(() => {
    flipBookRef.current?.flipPrev('bottom');
  }, []);

  const handleNext = useCallback(() => {
    flipBookRef.current?.flipNext('bottom');
  }, []);

  const handleJumpChapter = useCallback((startPageIndex: number) => {
    flipBookRef.current?.flipToPage(startPageIndex);
  }, []);

  // Stable callback reference ([]) so pageElements NEVER recreate on page turn -> ZERO FLICKER!
  const handleInspectPhoto = useCallback((photo: ScrapbookPhoto) => {
    setLightboxShowReal(isRealModeRef.current);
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
  const pageElements = useMemo(
    () =>
      pages.map((page) => (
        <DiaryPageSheet
          key={`${isMobile ? 'm' : 'd'}-${page.pageNumber}`}
          page={page}
          isReal={isRealMode}
          isSinglePage={isMobile}
          onInspectPhoto={handleInspectPhoto}
        />
      )),
    [pages, isRealMode, isMobile, handleInspectPhoto],
  );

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

  return (
    <div className="relative flex min-h-[100svh] w-full flex-col items-center justify-between px-2 py-2.5 sm:px-5 sm:py-4">
      {/* Minimal Top Bar */}
      <header className="z-20 flex w-full max-w-[980px] items-center justify-between gap-2">
        {onBackToLetter ? (
          <button
            type="button"
            onClick={onBackToLetter}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#c89d58]/35 bg-[#2d1e17]/75 px-3 py-1.5 font-serif text-xs uppercase tracking-[0.16em] text-[#f3e3c9] backdrop-blur-sm transition hover:bg-[#3d291f] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#c89d58]" />
            Letter
          </button>
        ) : (
          <span className="w-16" />
        )}

        <div className="flex flex-col items-center text-center">
          <span className="font-serif text-[10px] uppercase tracking-[0.26em] text-[#d8b170]">
            Chapter {activeChapter.chapterNumber} · {spreadLabel}
          </span>
          <h1 className="font-script text-2xl leading-none text-[#fbf1e2] sm:text-3xl">
            {activeChapter.title}
          </h1>
        </div>

        <span className="w-16 text-right font-serif text-[10px] uppercase tracking-[0.2em] text-[#d8b170]/80">
          2023
        </span>
      </header>

      {/* Open Leather-Bound Scrapbook Diary */}
      <main className="diary-cover-stage relative my-1.5 flex w-full max-w-[1000px] flex-1 items-center justify-center">
        <div
          ref={openBookRef}
          style={{
            opacity: isOpeningCover ? 0 : 1,
            visibility: isOpeningCover ? 'hidden' : 'visible',
          }}
          className={`diary-leather relative w-full rounded-xl p-2 shadow-[0_28px_64px_rgba(0,0,0,0.68),0_0_0_1px_rgba(200,157,88,0.22)] sm:p-3.5 ${
            isMobile ? 'max-w-[440px]' : 'max-w-[960px]'
          }`}
        >
          <div
            className="pointer-events-none absolute inset-1.5 rounded-lg border border-dashed border-[#c89d58]/40"
            aria-hidden="true"
          />

          <span
            className="pointer-events-none absolute top-1 left-1 h-4 w-4 rounded-tl-lg border-t-2 border-l-2 border-[#d4af68]/80"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute top-1 right-1 h-4 w-4 rounded-tr-lg border-t-2 border-r-2 border-[#d4af68]/80"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-1 left-1 h-4 w-4 rounded-bl-lg border-b-2 border-l-2 border-[#d4af68]/80"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-1 right-1 h-4 w-4 rounded-br-lg border-b-2 border-r-2 border-[#d4af68]/80"
            aria-hidden="true"
          />

          <div className="relative flex items-stretch justify-center rounded-sm bg-[#2d1a11] p-0.5 shadow-inner">
            <div
              className="diary-stack-left hidden w-2.5 shrink-0 rounded-l-[2px] md:block"
              aria-hidden="true"
            />

            <div className="flipbook-no-flicker relative w-full overflow-hidden rounded-[2px] bg-[#f6ede0]">
              {viewportReady && (
                <HTMLFlipBook
                  key={isMobile ? 'mobile-single' : 'desktop-spread'}
                  ref={flipBookRef}
                  width={isMobile ? 420 : 460}
                  height={isMobile ? 640 : 600}
                  sizing="responsive"
                  minWidth={isMobile ? 280 : 300}
                  maxWidth={isMobile ? 440 : 480}
                  minHeight={isMobile ? 420 : 380}
                  maxHeight={isMobile ? 740 : 650}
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
              isMobile ? 'w-[94%] max-w-[440px]' : 'w-1/2 max-w-[480px]'
            }`}
          >
            <div className="diary-sheet relative aspect-[46/60] w-full rounded-r-xl rounded-l-sm border-y-4 border-r-4 border-[#462a1d] shadow-[0_24px_60px_rgba(0,0,0,0.68)]">
              <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#2c170e] via-[#5a3726] to-transparent" />

              <div ref={frontCoverRef} className="diary-hinge-cover absolute inset-0">
                <div className="diary-cover-face diary-leather absolute inset-0 flex flex-col items-center justify-center rounded-r-xl rounded-l-sm border border-[#c89d58]/50 shadow-[8px_12px_28px_rgba(0,0,0,0.55)]">
                  <div className="pointer-events-none absolute inset-3 rounded-lg border border-dashed border-[#c89d58]/55" />
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#26140c] via-[#5d3a27]/60 to-transparent" />
                  <img
                    src="/assets/wax-seal.png"
                    alt=""
                    className="mb-4 h-24 w-24 object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.55)]"
                  />
                  <p className="font-script text-4xl text-[#f4dfbc] sm:text-5xl">Our Story</p>
                  <p className="mt-2 font-serif text-xs uppercase tracking-[0.28em] text-[#d4af68]">
                    Estd. 2023
                  </p>
                </div>

                <div className="diary-cover-back diary-endpaper absolute inset-0 rounded-l-xl rounded-r-sm border-4 border-[#462a1d] shadow-inner" />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Minimal Bottom Controls: Prev | Real/Cartoon (Global) | Next + 7 Chapter Dots */}
      <footer className="z-20 flex w-full max-w-[960px] flex-col items-center gap-2 pt-2">
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handlePrev}
            disabled={atStart}
            className="inline-flex items-center gap-1 rounded-full border border-[#c89d58]/40 bg-[#2d1e17]/85 px-4 py-2 font-serif text-xs uppercase tracking-[0.16em] text-[#f5e7cf] transition hover:bg-[#3f2a20] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4 text-[#c89d58]" />
            Prev
          </button>

          <button
            type="button"
            onClick={toggleRealMode}
            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 font-serif text-xs font-semibold uppercase tracking-[0.18em] shadow-md transition cursor-pointer ${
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
            className="inline-flex items-center gap-1 rounded-full border border-[#c89d58]/40 bg-[#2d1e17]/85 px-4 py-2 font-serif text-xs uppercase tracking-[0.16em] text-[#f5e7cf] transition hover:bg-[#3f2a20] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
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
              <img
                src={lightboxShowReal ? inspectedPhoto.realSrc : inspectedPhoto.cartoonSrc}
                alt={inspectedPhoto.alt}
                className="max-h-[68vh] w-full object-contain"
              />
            </div>

            <div className="mt-3 flex w-full items-center justify-between gap-3 px-1">
              <p className="font-handwriting text-xl font-semibold leading-tight text-[#8f2232]">
                {inspectedPhoto.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxShowReal((v) => !v)}
                className="shrink-0 rounded-full border border-[#8f2232]/40 bg-[#8f2232] px-3.5 py-1 font-serif text-[11px] uppercase tracking-[0.16em] text-[#fdf6eb] hover:bg-[#a62a3d] cursor-pointer"
              >
                {lightboxShowReal ? 'Cartoon' : 'Real'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
