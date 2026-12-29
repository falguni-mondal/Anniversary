'use client';

import gsap from 'gsap';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CurvedTapArrow, ScrapbookDoodle } from '@/components/diary/ScrapbookDoodles';
import { PinLockModal } from '@/components/letter/PinLockModal';
import { STORY_MANIFEST } from '@/config/story.manifest';
import { preloadPageTurnAudio, startBackgroundMusic } from '@/lib/audio';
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

  // Preload & decode all cartoons, real photos, and page-turn audio while she unlocks & reads the letter
  useEffect(() => {
    preloadPageTurnAudio();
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
          {/* Realistic 300gsm handmade cotton-rag envelope resting on walnut desk */}
          <div className="envelope-paper relative mx-auto aspect-[1.48/1] w-full rounded-[5px] shadow-[0_2px_5px_rgba(0,0,0,0.68),0_18px_36px_rgba(0,0,0,0.58),0_42px_84px_rgba(0,0,0,0.66)] ring-1 ring-[#fff8ec]/35">
            {/* Inner pocket lining with vintage weave & recessed interior shadow */}
            <div className="absolute inset-0 overflow-hidden rounded-[5px] bg-[#d6c2a5]">
              <div
                className="h-full w-full opacity-40"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, rgba(114,82,56,0.16) 0px, rgba(114,82,56,0.16) 1px, transparent 1px, transparent 9px), repeating-linear-gradient(-45deg, rgba(114,82,56,0.14) 0px, rgba(114,82,56,0.14) 1px, transparent 1px, transparent 9px)',
                }}
              />
              <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#3d2516]/32 via-[#3d2516]/10 to-transparent" />
            </div>

            {/* Folded inner letter tucked inside the pocket */}
            <div
              ref={letterSheetRef}
              aria-hidden="true"
              className="paper-grain absolute inset-x-4 top-3 bottom-3 z-10 rounded-[3px] border border-[#d6c3a6] p-4 shadow-[0_4px_14px_rgba(38,22,12,0.28)]"
            >
              <p className="font-script text-xl text-wax">{letter.salutation}</p>
              <div className="mt-2 space-y-2 opacity-40">
                <div className="h-1.5 w-4/5 rounded-full bg-ink/40" />
                <div className="h-1.5 w-11/12 rounded-full bg-ink/35" />
                <div className="h-1.5 w-3/4 rounded-full bg-ink/30" />
              </div>
            </div>

            {/* Left side flap — catches warm top-left candlelight */}
            <div
              aria-hidden="true"
              className="envelope-paper pointer-events-none absolute inset-0 z-20 rounded-[5px]"
              style={{
                clipPath: 'polygon(0 0, 50% 54%, 0 100%)',
                boxShadow: 'inset 2px 0 6px rgba(255,250,240,0.45)',
              }}
            >
              <div className="h-full w-full bg-gradient-to-br from-[#fffaf0]/32 via-transparent to-[#6b4b32]/16" />
            </div>

            {/* Right side flap — softly shaded away from key light */}
            <div
              aria-hidden="true"
              className="envelope-paper pointer-events-none absolute inset-0 z-20 rounded-[5px]"
              style={{
                clipPath: 'polygon(100% 0, 50% 54%, 100% 100%)',
                filter: 'brightness(0.94)',
              }}
            >
              <div className="h-full w-full bg-gradient-to-bl from-[#5c3e28]/14 via-transparent to-[#3a2315]/22" />
            </div>

            {/* Bottom pocket flap with cast seam shadow & paper thickness bevel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 drop-shadow-[0_-3px_6px_rgba(44,24,12,0.2)]"
            >
              <div
                className="envelope-paper h-full w-full rounded-b-[5px]"
                style={{
                  clipPath: 'polygon(0 100%, 46.5% 49.5%, 50% 47.5%, 53.5% 49.5%, 100% 100%)',
                  boxShadow: 'inset 0 -3px 10px rgba(62,39,23,0.18)',
                }}
              >
                <div className="h-full w-full bg-gradient-to-t from-[#6a4a31]/16 via-transparent to-[#fffaf0]/30" />
              </div>
            </div>

            {/* Subtle physical paper-fold crease lines & edge highlights */}
            <svg
              viewBox="0 0 395 267"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
              preserveAspectRatio="none"
            >
              <path
                d="M1 266 L184 132 Q197.5 123 211 132 L394 266"
                stroke="#fffaf0"
                strokeOpacity="0.62"
                strokeWidth="1.2"
              />
              <path
                d="M1 267 L184 133 Q197.5 124 211 133 L394 267"
                stroke="#6b4b32"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <path
                d="M1 1 L197.5 144 M394 1 L197.5 144"
                stroke="#5c3d26"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
            </svg>

            {/* Handwritten address note on the bottom-right corner */}
            <div className="pointer-events-none absolute right-4 bottom-3 z-20 text-right">
              <p className="font-handwriting text-base text-[#523929]/90 drop-shadow-[0_1px_0_rgba(255,250,242,0.7)]">
                For my Khepi ♥
              </p>
            </div>

            {/* Top closing flap — exact same 3D hinge for zero-glitch opening, upgraded with rounded apex & deep paper shadow */}
            <div
              ref={topFlapRef}
              className="envelope-flap-3d pointer-events-none absolute inset-x-0 top-0 z-30 h-[62%] w-full drop-shadow-[0_11px_12px_rgba(32,16,8,0.34)] drop-shadow-[0_3px_4px_rgba(32,16,8,0.22)]"
            >
              <div
                className="envelope-paper relative h-full w-full rounded-t-[5px]"
                style={{
                  clipPath:
                    'polygon(0 0, 100% 0, 55% 94.5%, 52.2% 98.5%, 50% 99.6%, 47.8% 98.5%, 45% 94.5%)',
                }}
              >
                {/* Candlelight directional shading across top flap plane */}
                <div className="h-full w-full bg-gradient-to-b from-[#fffdf8]/50 via-transparent to-[#7c593c]/18" />
                {/* Crisp top-edge fold highlight */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#fffdf8]/40 via-[#fffdf8]/80 to-[#fffdf8]/35" />
                {/* Subtle blind-debossed diagonal border inside flap */}
                <svg
                  viewBox="0 0 395 166"
                  fill="none"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M14 5 L197.5 154 L381 5"
                    stroke="#8a684a"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                  <path
                    d="M14 6 L197.5 155 L381 6"
                    stroke="#fffaf0"
                    strokeOpacity="0.55"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            </div>

            {/* Grounded crimson wax seal button */}
            <button
              ref={sealButtonRef}
              type="button"
              onClick={handleSealTap}
              disabled={isOpening}
              aria-label="Tap on seal to unlock your anniversary letter"
              className="animate-seal-glow absolute top-[56%] left-1/2 z-40 h-[104px] w-[104px] cursor-pointer rounded-full bg-transparent p-0 transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-[124px] sm:w-[124px]"
            >
              {/* Soft melted-wax contact shadow against cotton paper */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-full bg-[#240b0e]/35 blur-[6px] translate-y-1.5"
              />
              <img
                src="/assets/wax-seal.webp"
                alt="Crimson wax seal stamped Anniversary Estd. 2023"
                className="pointer-events-none relative h-full w-full object-contain"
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
