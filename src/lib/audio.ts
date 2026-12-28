'use client';

/**
 * Lightweight audio manager for:
 * 1. Looping romantic background music from `/assets/music.mp3` (with gentle fade-in).
 * 2. Authentic page-turn sound from `/assets/page.mp3` (preloaded 3-voice pool with Web Audio fallback).
 * 3. Soft warm chime for the "Press & Hold to Seal Our Promise" stamp.
 */

let bgAudio: HTMLAudioElement | null = null;
let pageTurnPool: HTMLAudioElement[] = [];
let pageTurnCursor = 0;
let audioCtx: AudioContext | null = null;
let fadeTimer: number | null = null;
let mutedState = false;

const TARGET_MUSIC_VOLUME = 0.34;
const PAGE_TURN_VOLUME = 0.58;
const PAGE_TURN_POOL_SIZE = 3;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getBgAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!bgAudio) {
    bgAudio = new Audio('/assets/music.mp3');
    bgAudio.loop = true;
    bgAudio.preload = 'auto';
    bgAudio.volume = 0;
  }
  return bgAudio;
}

function ensurePageTurnPool(): HTMLAudioElement[] {
  if (typeof window === 'undefined') return [];
  if (pageTurnPool.length === 0) {
    pageTurnPool = Array.from({ length: PAGE_TURN_POOL_SIZE }, () => {
      const el = new Audio('/assets/page.mp3');
      el.preload = 'auto';
      el.volume = PAGE_TURN_VOLUME;
      return el;
    });
  }
  return pageTurnPool;
}

export function preloadPageTurnAudio(): void {
  const pool = ensurePageTurnPool();
  for (const el of pool) {
    if (el.readyState === 0) {
      el.load();
    }
  }
}

function fadeAudioVolume(audio: HTMLAudioElement, toVolume: number, durationMs = 900) {
  if (fadeTimer !== null) {
    window.clearInterval(fadeTimer);
    fadeTimer = null;
  }
  const fromVolume = audio.volume;
  const steps = 18;
  const stepMs = Math.max(16, Math.round(durationMs / steps));
  let step = 0;

  fadeTimer = window.setInterval(() => {
    step += 1;
    const progress = Math.min(1, step / steps);
    audio.volume = Math.max(0, Math.min(1, fromVolume + (toVolume - fromVolume) * progress));
    if (progress >= 1 && fadeTimer !== null) {
      window.clearInterval(fadeTimer);
      fadeTimer = null;
      if (toVolume === 0) {
        audio.pause();
      }
    }
  }, stepMs);
}

export function startBackgroundMusic(): void {
  if (mutedState) return;
  const audio = getBgAudio();
  if (!audio) return;

  if (!audio.paused && audio.volume >= TARGET_MUSIC_VOLUME - 0.02) return;

  audio.muted = false;
  audio
    .play()
    .then(() => {
      fadeAudioVolume(audio, TARGET_MUSIC_VOLUME, 1100);
    })
    .catch(() => {
      // Gracefully ignore if /assets/music.mp3 isn't added yet or autoplay is blocked
    });
}

export function setAudioMuted(muted: boolean): void {
  mutedState = muted;
  const audio = getBgAudio();
  if (!audio) return;

  if (muted) {
    fadeAudioVolume(audio, 0, 260);
    for (const el of pageTurnPool) {
      el.pause();
      el.currentTime = 0;
    }
  } else {
    audio.muted = false;
    audio
      .play()
      .then(() => {
        fadeAudioVolume(audio, TARGET_MUSIC_VOLUME, 600);
      })
      .catch(() => {});
  }
}

/**
 * Fallback synthesized cotton-paper rustle if `/assets/page.mp3` cannot play.
 */
function playSynthesizedRustleFallback(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = 0.21;
  const sampleCount = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < sampleCount; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + white * 0.029;
    b1 = 0.985 * b1 + white * 0.032;
    b2 = 0.95 * b2 + white * 0.048;
    const t = i / sampleCount;
    const env = Math.sin(Math.PI * t) ** 1.45;
    data[i] = (b0 + b1 + b2 + white * 0.14) * env;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.setValueAtTime(920, now);
  bandpass.frequency.exponentialRampToValueAtTime(2150, now + 0.085);
  bandpass.frequency.exponentialRampToValueAtTime(740, now + duration);
  bandpass.Q.value = 1.1;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.045);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  source.connect(bandpass);
  bandpass.connect(gain);
  gain.connect(ctx.destination);

  source.start(now);
  source.stop(now + duration + 0.02);
}

/**
 * Plays `/assets/page.mp3` whenever a diary page turns (round-robin pool for snappy rapid flips).
 */
export function playPageTurnRustle(): void {
  if (mutedState) return;
  const pool = ensurePageTurnPool();
  if (pool.length === 0) {
    playSynthesizedRustleFallback();
    return;
  }

  const audio = pool[pageTurnCursor % pool.length];
  pageTurnCursor += 1;

  try {
    audio.pause();
    audio.currentTime = 0;
    audio.volume = PAGE_TURN_VOLUME;
    audio.muted = false;
    const promise = audio.play();
    if (promise) {
      promise.catch(() => {
        playSynthesizedRustleFallback();
      });
    }
  } catch {
    playSynthesizedRustleFallback();
  }
}

/**
 * Soft warm chime played when she completes the "Press & Hold to Seal Our Promise" stamp.
 */
export function playSealChime(): void {
  if (mutedState) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // Warm C major arpeggio
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + idx * 0.075);

    gain.gain.setValueAtTime(0.0001, now + idx * 0.075);
    gain.gain.linearRampToValueAtTime(0.06, now + idx * 0.075 + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.075 + 0.72);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + idx * 0.075);
    osc.stop(now + idx * 0.075 + 0.75);
  });
}
