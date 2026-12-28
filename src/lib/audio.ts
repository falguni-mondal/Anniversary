'use client';

/**
 * Low-latency audio manager for:
 * 1. Looping romantic background music from `/assets/music.mp3` (with gentle fade-in).
 * 2. Zero-latency `/assets/page.mp3` page-turn sound decoded into a Web Audio AudioBuffer
 *    with automatic leading-silence trimming (< 5ms trigger latency, zero HTMLAudio lag).
 * 3. Soft warm chime for the "Press & Hold to Seal Our Promise" stamp.
 */

let bgAudio: HTMLAudioElement | null = null;
let pageTurnBuffer: AudioBuffer | null = null;
let pageTurnTrimOffsetSec = 0;
let pageTurnRawBytesPromise: Promise<ArrayBuffer | null> | null = null;
let pageTurnDecodeInFlight = false;
let pageTurnFallbackPool: HTMLAudioElement[] = [];
let pageTurnFallbackCursor = 0;
let audioCtx: AudioContext | null = null;
let fadeTimer: number | null = null;
let mutedState = false;

const TARGET_MUSIC_VOLUME = 0.34;
const PAGE_TURN_VOLUME = 0.22;
const PAGE_TURN_POOL_SIZE = 3;
const SILENCE_THRESHOLD = 0.012;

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

function ensureFallbackPool(): HTMLAudioElement[] {
  if (typeof window === 'undefined') return [];
  if (pageTurnFallbackPool.length === 0) {
    pageTurnFallbackPool = Array.from({ length: PAGE_TURN_POOL_SIZE }, () => {
      const el = new Audio('/assets/page.mp3');
      el.preload = 'auto';
      el.volume = PAGE_TURN_VOLUME;
      return el;
    });
  }
  return pageTurnFallbackPool;
}

/**
 * Finds the exact start of audible sound inside an AudioBuffer so any leading
 * silence baked into the MP3 file is skipped automatically.
 */
function detectLeadingSilenceOffset(buffer: AudioBuffer): number {
  const sampleRate = buffer.sampleRate;
  const channelCount = buffer.numberOfChannels;
  const length = buffer.length;
  let firstAudibleSample = length;

  for (let ch = 0; ch < channelCount; ch++) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      if (Math.abs(data[i]) >= SILENCE_THRESHOLD) {
        if (i < firstAudibleSample) {
          firstAudibleSample = i;
        }
        break;
      }
    }
  }

  if (firstAudibleSample >= length) return 0;
  // Keep a tiny 8ms lead-in before the transient so the attack sounds natural
  return Math.max(0, firstAudibleSample / sampleRate - 0.008);
}

function fetchPageTurnBytes(): Promise<ArrayBuffer | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (!pageTurnRawBytesPromise) {
    pageTurnRawBytesPromise = fetch('/assets/page.mp3')
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .catch(() => null);
  }
  return pageTurnRawBytesPromise;
}

/**
 * Fetches and decodes `/assets/page.mp3` into a Web Audio AudioBuffer ahead of time
 * so page flips trigger in < 5ms with zero delay.
 */
export function preloadPageTurnAudio(): void {
  if (typeof window === 'undefined') return;
  ensureFallbackPool();

  if (pageTurnBuffer || pageTurnDecodeInFlight) return;
  pageTurnDecodeInFlight = true;

  fetchPageTurnBytes()
    .then(async (bytes) => {
      if (!bytes) return;
      const ctx = getAudioContext();
      if (!ctx) return;
      // Slice a copy because decodeAudioData detaches the passed ArrayBuffer
      const decoded = await ctx.decodeAudioData(bytes.slice(0));
      pageTurnBuffer = decoded;
      pageTurnTrimOffsetSec = detectLeadingSilenceOffset(decoded);
    })
    .catch(() => {
      // Fallback HTMLAudio pool will be used if Web Audio decode fails
    })
    .finally(() => {
      pageTurnDecodeInFlight = false;
    });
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
  // Also wake AudioContext & ensure page.mp3 buffer is decoded on this user gesture
  preloadPageTurnAudio();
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
    for (const el of pageTurnFallbackPool) {
      el.pause();
      el.currentTime = 0;
    }
  } else {
    preloadPageTurnAudio();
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
 * Plays `/assets/page.mp3` instantaneously (< 5ms) via pre-decoded Web Audio buffer
 * with leading silence trimmed, falling back to HTMLAudio pool only while decoding.
 */
export function playPageTurnRustle(): void {
  if (mutedState) return;

  const ctx = getAudioContext();
  if (ctx && pageTurnBuffer) {
    try {
      const source = ctx.createBufferSource();
      source.buffer = pageTurnBuffer;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(PAGE_TURN_VOLUME, ctx.currentTime);

      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(0, pageTurnTrimOffsetSec);
      return;
    } catch {
      // Fall through to HTMLAudio pool
    }
  }

  // Trigger background decode for subsequent turns
  preloadPageTurnAudio();

  const pool = ensureFallbackPool();
  if (pool.length === 0) return;

  const audio = pool[pageTurnFallbackCursor % pool.length];
  pageTurnFallbackCursor += 1;

  try {
    audio.pause();
    audio.currentTime = pageTurnTrimOffsetSec;
    audio.volume = PAGE_TURN_VOLUME;
    audio.muted = false;
    audio.play().catch(() => {});
  } catch {
    // Ignore playback errors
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
