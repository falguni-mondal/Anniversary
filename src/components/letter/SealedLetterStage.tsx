'use client';

import gsap from 'gsap';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CurvedTapArrow, ScrapbookDoodle } from '@/components/diary/ScrapbookDoodles';
import { PinLockModal } from '@/components/letter/PinLockModal';
import { STORY_MANIFEST } from '@/config/story.manifest';
import { startBackgroundMusic } from '@/lib/audio';
import { useStoryStore } from '@/store/story-store';

interface SealedLetterStageProps {
  onEnterDiary: () => void;
}

export function SealedLetterStage({ onEnterDiary }: SealedLetterStageProps) {
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const isMuted = useStoryStore((s) => s.isMuted);
  const toggleMuted = useStoryStore((s) => s.toggleMuted);

  // Preload & decode all cartoons and real photos while she unlocks & reads the letter
  useEffect(() => {
    const cache: HTMLImageElement[] = [];
    for (const page of STORY_MANIFEST.pages) {
      for (const photo of page.photos) {
        const c = new window.Image();
        c.src = photo.cartoonSrc;
        c.decode?.().catch(() => {});
        cache.push(c);

        if (photo.realSrc) {
          const r = new window.Image();
          r.src = photo.realSrc;
          r.decode?.().catch(() => {});
          cache.push(r);
        }
      }
    }
    return () => {
      cache.length = 0;
    };
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const envelopeSectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const envelopeShellRef = useRef<HTMLDivElement>(null);
  const topFlapRef = useRef<HTMLDivElement>(null);
  const sealButtonRef = useRef<HTMLButtonElement>(null);
  const tapCueRef = useRef<HTMLDivElement>(null);
  const letterSheetRef = useRef<HTMLDivElement>(null);
  const openedLetterRef = useRef<HTMLElement>(null);

  // Keep the real reading sheet mounted & hidden until the envelope opens continuously into it
  useEffect(() => {
    if (openedLetterRef.current && !isLetterOpen && !isOpening) {
      gsap.set(openedLetterRef.current, {
        autoAlpha: 0,
        scale: 0.62,
        y: 36,
      });
    }
  }, [isLetterOpen, isOpening]);

  const runEnvelopeOpeningAnimation = () => {
    setIsPinModalOpen(false);
    setIsOpening(true);
    startBackgroundMusic();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      if (envelopeSectionRef.current) {
        gsap.set(envelopeSectionRef.current, { autoAlpha: 0 });
      }
      if (openedLetterRef.current) {
        gsap.set(openedLetterRef.current, { autoAlpha: 1, scale: 1, y: 0 });
      }
      setIsLetterOpen(true);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setIsLetterOpen(true);
      },
    });

    tl.to(tapCueRef.current, {
      opacity: 0,
      y: 8,
      duration: 0.22,
      ease: 'power2.out',
    })
      .to(
        sealButtonRef.current,
        {
          scale: 1.12,
          duration: 0.16,
          ease: 'power2.out',
        },
        '<',
      )
      .to(sealButtonRef.current, {
        scale: 0.56,
        opacity: 0,
        rotation: -14,
        duration: 0.34,
        ease: 'back.in(1.4)',
      })
      .to(
        topFlapRef.current,
        {
          rotateX: -175,
          duration: 0.74,
          ease: 'power3.inOut',
        },
        '-=0.12',
      )
      .set(topFlapRef.current, { zIndex: 5 })
      .to(
        letterSheetRef.current,
        {
          yPercent: -68,
          scale: 1.04,
          duration: 0.64,
          ease: 'power2.out',
        },
        '-=0.16',
      )
      .to(
        headingRef.current,
        {
          opacity: 0,
          y: -18,
          duration: 0.38,
          ease: 'power2.inOut',
        },
        '<0.06',
      )
      .to(
        envelopeShellRef.current,
        {
          y: 115,
          scale: 0.9,
          autoAlpha: 0,
          duration: 0.6,
          ease: 'power2.inOut',
        },
        '-=0.22',
      )
      .fromTo(
        openedLetterRef.current,
        {
          autoAlpha: 0,
          scale: 0.68,
          y: 28,
        },
        {
          autoAlpha: 1,
          scale: 1,
          y: 0,
          duration: 0.72,
          ease: 'power3.out',
        },
        '-=0.48',
      )
      .set(envelopeSectionRef.current, { autoAlpha: 0 });
  };

  const handleSealTap = () => {
    if (isOpening || isLetterOpen) return;
    startBackgroundMusic();
    setIsPinModalOpen(true);
  };

  const { envelope, letter } = STORY_MANIFEST;

  return (
    <main
      ref={containerRef}
      className="desk-backdrop relative flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,243,232,0.06)_0%,transparent_65%)]"
      />

      {/* Discreet Music On/Off Toggle — respects mobile URL bar & safe-area top */}
      <button
        type="button"
        onClick={toggleMuted}
        aria-label={isMuted ? 'Unmute music and sounds' : 'Mute music and sounds'}
        className="fixed top-[max(0.5rem,env(safe-area-inset-top))] right-3 z-40 inline-flex items-center gap-1.5 rounded-full border border-[#c89d58]/35 bg-[#2d1e17]/78 px-2.5 py-1 font-serif text-[11px] uppercase tracking-[0.16em] text-[#f3e3c9] backdrop-blur-sm transition hover:bg-[#3d291f] cursor-pointer sm:top-5 sm:right-5 sm:px-3 sm:py-1.5"
      >
        {isMuted ? (
          <VolumeX className="h-3.5 w-3.5 text-[#c89d58]/70" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-[#c89d58]" />
        )}
        <span className="hidden sm:inline">{isMuted ? 'Muted' : 'Music'}</span>
      </button>

      {/* Sealed Envelope Layer — stays mounted during continuous transition into the letter */}
      <section
        ref={envelopeSectionRef}
        aria-hidden={isLetterOpen}
        className={`relative z-10 flex w-full max-w-[440px] flex-col items-center ${
          isLetterOpen ? 'pointer-events-none' : ''
        }`}
      >
        <div ref={headingRef} className="mb-5 text-center sm:mb-7">
          <h1 className="font-script text-4xl font-semibold tracking-wide text-parchment drop-shadow-[0_3px_14px_rgba(0,0,0,0.48)] sm:text-6xl">
            {envelope.heading}
          </h1>
        </div>

        <div
          ref={envelopeShellRef}
          className="envelope-stage relative w-full max-w-[360px] sm:max-w-[395px]"
        >
          <div className="relative mx-auto aspect-[1.48/1] w-full rounded-[6px] bg-[#e9dcc7] shadow-[0_28px_64px_rgba(0,0,0,0.62),0_4px_12px_rgba(0,0,0,0.38)]">
            <div className="absolute inset-0 overflow-hidden rounded-[6px] bg-[#dfd0b8]">
              <div className="h-full w-full opacity-35 [background-image:radial-gradient(#9b7d60_0.75px,transparent_0.75px)] [background-size:12px_12px]" />
            </div>

            <div
              ref={letterSheetRef}
              aria-hidden="true"
              className="paper-grain absolute inset-x-4 top-3 bottom-3 z-10 rounded-[4px] border border-[#dfcfb6] p-4 shadow-md"
            >
              <p className="font-script text-xl text-wax">{letter.salutation}</p>
              <div className="mt-2 space-y-2 opacity-40">
                <div className="h-1.5 w-4/5 rounded-full bg-ink/40" />
                <div className="h-1.5 w-11/12 rounded-full bg-ink/35" />
                <div className="h-1.5 w-3/4 rounded-full bg-ink/30" />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="paper-grain pointer-events-none absolute inset-0 z-20 rounded-[6px]"
              style={{
                clipPath: 'polygon(0 0, 50% 54%, 0 100%)',
                filter: 'brightness(0.96)',
              }}
            />
            <div
              aria-hidden="true"
              className="paper-grain pointer-events-none absolute inset-0 z-20 rounded-[6px]"
              style={{
                clipPath: 'polygon(100% 0, 50% 54%, 100% 100%)',
                filter: 'brightness(0.93)',
              }}
            />

            <div
              aria-hidden="true"
              className="paper-grain pointer-events-none absolute inset-0 z-20 rounded-[6px] border-b border-[#d5c3a8]"
              style={{
                clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
                boxShadow: 'inset 0 6px 14px rgba(72,49,33,0.12)',
              }}
            />

            <div className="pointer-events-none absolute right-4 bottom-3 z-20 text-right">
              <p className="font-handwriting text-base text-ink-muted">For my Khepi ♥</p>
            </div>

            <div
              ref={topFlapRef}
              className="envelope-flap-3d pointer-events-none absolute inset-x-0 top-0 z-30 h-[62%] w-full"
            >
              <div
                className="paper-grain h-full w-full rounded-t-[6px]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  filter: 'drop-shadow(0 8px 10px rgba(45,28,18,0.24))',
                }}
              />
            </div>

            <button
              ref={sealButtonRef}
              type="button"
              onClick={handleSealTap}
              disabled={isOpening}
              aria-label="Tap on seal to unlock your anniversary letter"
              className="animate-seal-glow absolute top-[55%] left-1/2 z-40 h-[104px] w-[104px] cursor-pointer rounded-full bg-transparent p-0 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-[124px] sm:w-[124px]"
            >
              <img
                src="/assets/wax-seal.png"
                alt="Crimson wax seal stamped Anniversary Estd. 2023"
                className="pointer-events-none h-full w-full object-contain"
                draggable={false}
              />
            </button>
          </div>

          <div
            ref={tapCueRef}
            className="mt-5 flex items-center justify-center gap-2 text-parchment/90 sm:mt-7"
          >
            <CurvedTapArrow className="h-6 w-6 text-gold sm:h-7 sm:w-7" />
            <span className="font-handwriting text-xl tracking-wide text-parchment sm:text-2xl">
              {envelope.tapGuidance}
            </span>
          </div>
        </div>
      </section>

      {/* Opened Handwritten Anniversary Letter — continuously unfolds out of the envelope, fits 100% on 1 mobile screen */}
      <div
        className={`fixed inset-0 z-20 flex items-center justify-center px-3 pt-12 pb-3 sm:px-6 sm:py-6 ${
          isLetterOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <article
          ref={openedLetterRef}
          aria-hidden={!isLetterOpen}
          style={{ opacity: 0, visibility: 'hidden' }}
          className="paper-grain relative flex max-h-[calc(100dvh-4rem)] w-full max-w-[496px] flex-col justify-between overflow-y-auto rounded-[6px] border border-[#dfd0b8] px-4 py-4 shadow-[0_28px_70px_rgba(0,0,0,0.58)] will-change-transform sm:max-h-[92dvh] sm:px-8 sm:py-6"
        >
          <div>
            <div className="mb-2 flex items-center justify-between border-b border-ink/10 pb-1.5 sm:mb-3 sm:pb-2">
              <span className="font-handwriting text-sm text-ink-muted sm:text-base">
                {letter.dateLine}
              </span>
              <ScrapbookDoodle kind="loveletter" className="h-7 w-7 sm:h-8 sm:w-8" />
            </div>

            <h2 className="font-script text-[28px] leading-tight font-semibold text-wax sm:text-4xl">
              {letter.salutation}
            </h2>

            <div className="mt-2.5 space-y-2 font-handwriting text-[16px] leading-[1.35] text-ink sm:mt-3 sm:space-y-2.5 sm:text-[19.5px] sm:leading-[1.42]">
              {letter.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div>
            {/* Emotional Closing & Signature */}
            <div className="mt-3 border-t border-ink/10 pt-2.5 text-right sm:mt-4 sm:pt-3">
              <p className="font-script text-2xl leading-tight font-semibold text-wax sm:text-3xl">
                {letter.closingWish}
              </p>
              <p className="mt-0.5 font-handwriting text-xl font-semibold text-ink sm:text-2xl">
                {letter.signature} ♥
              </p>
            </div>

            {/* Let's Go Button -> Plays Diary Cover Opening Animation */}
            <div className="mt-3 flex justify-center sm:mt-4">
              <button
                type="button"
                onClick={onEnterDiary}
                tabIndex={isLetterOpen ? 0 : -1}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-wax px-7 py-2.5 font-handwriting text-xl font-semibold tracking-wide text-parchment shadow-[0_10px_24px_rgba(143,34,50,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-wax-deep active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold sm:px-7 sm:py-2.5 sm:text-xl"
              >
                <span>{letter.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 sm:h-4.5 sm:w-4.5" />
              </button>
            </div>
          </div>
        </article>
      </div>

      <PinLockModal
        isOpen={isPinModalOpen}
        onClose={() => setIsPinModalOpen(false)}
        onUnlockSuccess={runEnvelopeOpeningAnimation}
      />
    </main>
  );
}
