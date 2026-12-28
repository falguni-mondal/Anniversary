'use client';

import gsap from 'gsap';
import { Delete, Heart, Lock, Sparkles, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrapbookDoodle } from '@/components/diary/ScrapbookDoodles';

const SECRET_PIN = '2023';

const WRONG_PIN_MESSAGES = [
  'Think more 🥺',
  'You can do it 💭',
  "It's a very special day 😢",
  'When did our forever start? 🥹',
] as const;

const KEYPAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'BACK'] as const;

interface PinLockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlockSuccess: () => void;
}

export function PinLockModal({ isOpen, onClose, onUnlockSuccess }: PinLockModalProps) {
  const [pin, setPin] = useState('');
  const [status, setStatus] = useState<'idle' | 'checking' | 'wrong' | 'success'>('idle');
  const [wrongCount, setWrongCount] = useState(0);

  const cardRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isOpen) {
      clearTimers();
      setPin('');
      setStatus('idle');
    }
    return clearTimers;
  }, [isOpen, clearTimers]);

  const triggerWrongFeedback = useCallback(() => {
    setStatus('wrong');
    setWrongCount((prev) => prev + 1);

    // Real haptic vibration on mobile devices
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([70, 45, 95, 45, 70]);
    }

    // Crisp horizontal locker shake animation
    if (cardRef.current) {
      gsap.killTweensOf(cardRef.current);
      gsap.fromTo(
        cardRef.current,
        { x: 0 },
        {
          keyframes: [
            { x: -12, duration: 0.055 },
            { x: 12, duration: 0.055 },
            { x: -9, duration: 0.055 },
            { x: 9, duration: 0.055 },
            { x: -5, duration: 0.05 },
            { x: 0, duration: 0.06 },
          ],
          ease: 'power2.inOut',
        },
      );
    }

    timerRef.current = setTimeout(() => {
      setPin('');
      setStatus('idle');
    }, 1150);
  }, []);

  const verifyPin = useCallback(
    (candidate: string) => {
      setStatus('checking');
      clearTimers();

      // Cute fake loading moment (pure client-side, zero API calls)
      timerRef.current = setTimeout(() => {
        if (candidate === SECRET_PIN) {
          setStatus('success');
          if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
            navigator.vibrate([40, 30, 80]);
          }
          timerRef.current = setTimeout(() => {
            onUnlockSuccess();
          }, 680);
        } else {
          triggerWrongFeedback();
        }
      }, 640);
    },
    [clearTimers, onUnlockSuccess, triggerWrongFeedback],
  );

  const handleDigit = useCallback(
    (digit: string) => {
      if (status === 'checking' || status === 'success') return;
      if (status === 'wrong') {
        clearTimers();
        setStatus('idle');
      }
      setPin((prev) => {
        const base = status === 'wrong' ? '' : prev;
        if (base.length >= 4) return base;
        const next = `${base}${digit}`;
        if (next.length === 4) {
          verifyPin(next);
        }
        return next;
      });
    },
    [status, clearTimers, verifyPin],
  );

  const handleBackspace = useCallback(() => {
    if (status === 'checking' || status === 'success') return;
    setStatus('idle');
    setPin((prev) => prev.slice(0, -1));
  }, [status]);

  const handleClear = useCallback(() => {
    if (status === 'checking' || status === 'success') return;
    setStatus('idle');
    setPin('');
  }, [status]);

  // Support physical keyboard input
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (/^\d$/.test(event.key)) {
        handleDigit(event.key);
      } else if (event.key === 'Backspace') {
        handleBackspace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, handleDigit, handleBackspace]);

  if (!isOpen) return null;

  const wrongMessage =
    WRONG_PIN_MESSAGES[(Math.max(1, wrongCount) - 1) % WRONG_PIN_MESSAGES.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enter our secret anniversary code"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Dimmed romantic backdrop */}
      <button
        type="button"
        aria-label="Close passcode lockscreen"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-[#150c08]/78 backdrop-blur-sm"
      />

      {/* Handcrafted Scrapbook Pin Locker Card */}
      <div
        ref={cardRef}
        className="paper-grain relative z-10 w-full max-w-[360px] rounded-[16px] border-2 border-[#d8c3a5] px-5 pt-5 pb-6 shadow-[0_28px_70px_rgba(0,0,0,0.68)]"
      >
        {/* Scattered hand-drawn doodles around the lockscreen */}
        <ScrapbookDoodle
          kind="hearts"
          className="pointer-events-none absolute top-3 left-3 h-8 w-8 -rotate-12 opacity-75"
        />
        <ScrapbookDoodle
          kind="sparkle"
          className="pointer-events-none absolute top-11 right-4 h-7 w-7 rotate-12 opacity-75"
        />
        <ScrapbookDoodle
          kind="stars"
          className="pointer-events-none absolute bottom-3 left-3 h-7 w-7 opacity-60"
        />

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-parchment/85 text-ink-muted transition-colors hover:bg-wax hover:text-parchment"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Cute cartoon couple with golden padlock */}
        <div className="flex flex-col items-center text-center">
          <div className="relative h-28 w-28 sm:h-32 sm:w-32">
            <img
              src="/assets/lock-couple.webp"
              alt="Cartoon couple holding a golden padlock"
              className="h-full w-full object-contain drop-shadow-[0_6px_12px_rgba(45,28,18,0.18)]"
              draggable={false}
            />
          </div>

          <h2 className="mt-1 font-script text-3xl font-semibold text-wax">Secret Passcode</h2>
          <p className="font-handwriting text-base text-ink-muted">Our special year ♥</p>
        </div>

        {/* 4 PIN Dots / Slots */}
        <div className="mt-4 flex items-center justify-center gap-3.5">
          {[0, 1, 2, 3].map((slot) => {
            const filled = slot < pin.length;
            return (
              <div
                key={slot}
                className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 transition-all duration-150 ${
                  status === 'wrong'
                    ? 'border-[#b92d3e] bg-[#fdecef] text-[#b92d3e]'
                    : status === 'success'
                      ? 'border-[#5d825f] bg-[#edf6ee] text-[#436846]'
                      : filled
                        ? 'border-wax bg-[#fffaf2] text-wax shadow-xs'
                        : 'border-[#d6c2a5] bg-[#fffdf8]/70 text-ink-muted'
                }`}
              >
                {filled ? (
                  <Heart
                    className={`h-5 w-5 fill-current transition-transform duration-150 ${
                      status === 'success' ? 'scale-110' : 'scale-100'
                    }`}
                  />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-ink/20" />
                )}
              </div>
            );
          })}
        </div>

        {/* Status Feedback Strip: Fake Cute Loading / Wrong Hint / Success */}
        <div className="mt-3 flex min-h-[34px] items-center justify-center text-center">
          {status === 'checking' ? (
            <div className="inline-flex items-center gap-2 font-handwriting text-lg text-wax">
              <span className="inline-flex items-center gap-1 text-wax">
                <Heart className="animate-heart-bounce-1 h-3.5 w-3.5 fill-wax" />
                <Heart className="animate-heart-bounce-2 h-3.5 w-3.5 fill-gold" />
                <Heart className="animate-heart-bounce-3 h-3.5 w-3.5 fill-wax" />
              </span>
              <span>Unlocking our secret...</span>
            </div>
          ) : status === 'wrong' ? (
            <p className="font-handwriting text-xl font-semibold text-[#b92d3e]">{wrongMessage}</p>
          ) : status === 'success' ? (
            <p className="inline-flex items-center gap-1.5 font-handwriting text-xl font-semibold text-[#3f6b43]">
              <Sparkles className="h-4 w-4 text-gold" />
              <span>Yay! Opening your letter ♥</span>
            </p>
          ) : (
            <p className="inline-flex items-center gap-1 font-handwriting text-base text-ink-muted/85">
              <Lock className="h-3.5 w-3.5 text-gold" />
              <span>Enter 4 digits</span>
            </p>
          )}
        </div>

        {/* Tactile Numeric Keypad */}
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {KEYPAD_KEYS.map((key) => {
            if (key === 'C') {
              return (
                <button
                  key={key}
                  type="button"
                  onClick={handleClear}
                  disabled={status === 'checking' || status === 'success'}
                  className="flex h-12 cursor-pointer items-center justify-center rounded-xl border border-[#d8c6ab] bg-[#f2e6d3]/85 font-handwriting text-lg font-semibold text-ink-muted transition-all hover:bg-[#ead9be] active:scale-95 disabled:opacity-50"
                >
                  Clear
                </button>
              );
            }
            if (key === 'BACK') {
              return (
                <button
                  key={key}
                  type="button"
                  onClick={handleBackspace}
                  aria-label="Backspace"
                  disabled={status === 'checking' || status === 'success'}
                  className="flex h-12 cursor-pointer items-center justify-center rounded-xl border border-[#d8c6ab] bg-[#f2e6d3]/85 text-ink-muted transition-all hover:bg-[#ead9be] active:scale-95 disabled:opacity-50"
                >
                  <Delete className="h-5 w-5" />
                </button>
              );
            }
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleDigit(key)}
                disabled={status === 'checking' || status === 'success'}
                className="flex h-12 cursor-pointer items-center justify-center rounded-xl border border-[#dccab0] bg-[#fffaf2] font-handwriting text-2xl font-bold text-ink shadow-[0_2px_0_#d8c4a6] transition-all hover:border-wax/45 hover:bg-[#fffdf9] active:translate-y-[1px] active:scale-95 disabled:opacity-50"
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
