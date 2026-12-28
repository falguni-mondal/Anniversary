/**
 * Motion & Visual Timing Tokens
 *
 * Distilled directly from Phase 0 reference video analysis (`docs/VIDEO_STYLE_BIBLE.md`)
 * and aligned with the late-2026 mobile-first 60fps architecture (`Tempus 1.0 + Lenis 1.3 + GSAP 3.15 + R3F 9.8`).
 *
 * All timing durations for GSAP are in SECONDS; durations for CSS/ViewTransition are in MILLISECONDS
 * and explicitly suffixed with `Ms`.
 */

export const TEMPUS_ORDER = {
  /** Lenis writes eased scroll position first (time in ms) */
  LENIS: -1,
  /** ScrollTrigger.update() + gsap.updateRoot(time / 1000) */
  GSAP: 0,
  /** R3F advance(time) renders WebGL2 diorama with zero 1-frame drift */
  R3F: 1,
} as const;

export const LENIS_CONFIG = {
  /** Driven strictly by Tempus Order -1 */
  autoRaf: false,
  /** Preserve native iOS Safari touch momentum and rubber-banding */
  syncTouch: false,
  anchors: true,
  /** Deliberate storybook inertia distilled from `Image parallax story.mp4` */
  lerp: 0.08,
  wheelMultiplier: 0.85,
  touchMultiplier: 1.0,
} as const;

export const EASING = {
  /** Smooth weighted glide for chapter & paper plane transitions */
  storybookGlide: 'power3.out',
  /** Soft organic deceleration for editorial line reveals */
  letterReveal: 'power3.out',
  /** Natural calligraphy pen velocity for DrawSVG ink signatures */
  inkSignature: 'power2.inOut',
  /** Tactile wax seal break & envelope flap lift (`Multipage story.mp4`) */
  envelopeFlap: 'power2.inOut',
  /** Slow reverent bloom for the Midnight Velvet rose (`Particle Rose.mp4`) */
  roseBloom: 'sine.inOut',
  /** Gentle spring-like settle for keepsake Polaroid cards (`Love Diary.mp4`) */
  cardSettle: 'back.out(1.25)',
  /** Linear curve for scroll-scrubbed timelines */
  scrubLinear: 'none',
} as const;

export type CutoutPlaneId = 'layer0_bg' | 'layer1_far' | 'layer2_mid' | 'layer3_near' | 'layer4_fg';

export interface ParallaxPlaneToken {
  readonly id: CutoutPlaneId;
  /** World-space Z coordinate inside the WebGL2 shadowbox */
  readonly z: number;
  /** Vertical scroll parallax multiplier relative to normalized chapter progress */
  readonly scrollYMultiplier: number;
  /** Horizontal/vertical damped gyroscope tilt multiplier */
  readonly gyroMultiplier: number;
  /** Multiplier applied to base GLSL shadow offset (0 for furthest background sky) */
  readonly shadowDepthFactor: number;
  /** Slight scale compensation to prevent shifted edges during parallax/tilt */
  readonly coverScale: number;
  /** Whether this plane receives subtle vertex breeze sway (scarves, foliage, petals) */
  readonly breezeAmplitude: number;
  /** Portal-zoom scale boost as the user scrolls past the chapter threshold */
  readonly portalZoomScale: number;
}

/**
 * 5-Plane Paper-Cutout Diorama Spatial Hierarchy
 * Ordered back-to-front (`layer0_bg` -> `layer4_fg`).
 */
export const PARALLAX_PLANES: Readonly<Record<CutoutPlaneId, ParallaxPlaneToken>> = {
  layer0_bg: {
    id: 'layer0_bg',
    z: -2.4,
    scrollYMultiplier: 0.12,
    gyroMultiplier: 0.15,
    shadowDepthFactor: 0.0,
    coverScale: 1.08,
    breezeAmplitude: 0.0,
    portalZoomScale: 1.0,
  },
  layer1_far: {
    id: 'layer1_far',
    z: -1.5,
    scrollYMultiplier: 0.28,
    gyroMultiplier: 0.32,
    shadowDepthFactor: 0.55,
    coverScale: 1.06,
    breezeAmplitude: 0.002,
    portalZoomScale: 1.04,
  },
  layer2_mid: {
    id: 'layer2_mid',
    z: -0.6,
    scrollYMultiplier: 0.5,
    gyroMultiplier: 0.55,
    shadowDepthFactor: 0.85,
    coverScale: 1.04,
    breezeAmplitude: 0.003,
    portalZoomScale: 1.08,
  },
  layer3_near: {
    id: 'layer3_near',
    z: 0.25,
    scrollYMultiplier: 0.78,
    gyroMultiplier: 0.8,
    shadowDepthFactor: 1.0,
    coverScale: 1.05,
    breezeAmplitude: 0.005,
    portalZoomScale: 1.15,
  },
  layer4_fg: {
    id: 'layer4_fg',
    z: 1.05,
    scrollYMultiplier: 1.18,
    gyroMultiplier: 1.05,
    shadowDepthFactor: 1.25,
    coverScale: 1.08,
    breezeAmplitude: 0.008,
    portalZoomScale: 1.32,
  },
} as const;

export const PAPER_SHADER_TOKENS = {
  /** Warm espresso shadow tint (`#2A1F1D`) cast cleanly behind transparent cutout rims */
  shadowColorHex: '#2A1F1D',
  shadowOpacity: 0.24,
  /** Base UV shadow offset [x, y] */
  baseShadowOffset: [0.008, -0.012] as const,
  /** Max additional UV shadow shift driven by damped phone gyroscope tilt */
  tiltShadowShift: 0.005,
  /** Subtle procedural cold-press cotton-paper grain strength */
  paperGrainIntensity: 0.035,
  /** Press-and-hold threshold (ms) before triggering ink-bleed photo peek (prevents scroll misfire) */
  photoPeekHoldDelayMs: 220,
  /** Duration (seconds) for thumb-origin ink-bleed wipe (`uRealPhotoMix: 0 -> 1`) */
  photoPeekInSec: 0.65,
  /** Duration (seconds) for ink-bleed release (`uRealPhotoMix: 1 -> 0`) */
  photoPeekOutSec: 0.45,
  /** Softness of the noise-feathered ink-bleed boundary */
  inkEdgeSoftness: 0.14,
} as const;

export const GYRO_TOKENS = {
  /** Max normalized tilt angle in degrees clamped before mapping to [-1, 1] */
  maxTiltDegrees: 22,
  /** Exponential damping factor per 60Hz frame */
  dampingLerp: 0.08,
  /** Max world-space camera/plane X offset in diorama units */
  maxOffsetX: 0.22,
  /** Max world-space camera/plane Y offset in diorama units */
  maxOffsetY: 0.14,
} as const;

export const TRANSITION_TIMINGS = {
  /** Wax seal crack + envelope flap lift (`Multipage story.mp4`) */
  envelopeOpenSec: 0.62,
  /** Soft feathered overlap between adjacent WebGL diorama chapters */
  chapterCrossfadeSec: 0.85,
  /** Editorial cotton-paper letter line mask reveal (GSAP SplitText) */
  letterLineDurationSec: 0.75,
  letterLineStaggerSec: 0.075,
  /** Handwritten SVG ink signature draw duration (GSAP DrawSVGPlugin) */
  signatureDrawSec: 1.4,
  /** React 19.3 `<ViewTransition share="morph">` duration (matches `globals.css`) */
  viewTransitionMorphMs: 380,
  /** Audio crossfade duration between chapter stems */
  audioCrossfadeSec: 1.6,
  /** Midnight Velvet particle rose bloom duration (`Particle Rose.mp4`) */
  roseBloomDurationSec: 6.5,
  /** Delay before resuming Web AudioContext after iOS `visibilitychange` */
  iosAudioResumeDelayMs: 100,
} as const;

export const MOBILE_PERFORMANCE_BUDGETS = {
  /** 3-chapter sliding window: [active - 1, active, active + 1] */
  maxActiveChaptersInVram: 3,
  /** Hard ceiling for `renderer.info.memory.textures` (3 chapters × 5 planes) */
  maxResidentTextures: 15,
  /** Mobile DPR cap to protect iOS Safari fill-rate and VRAM */
  mobileDprRange: [1, 1.5] as const,
  desktopDprRange: [1, 2] as const,
  /** Single-draw-call ambient particles per active chapter (petals, fireflies, embers) */
  ambientParticlesMobile: 48,
  ambientParticlesDesktop: 96,
  /** Single-draw-call Midnight Velvet finale rose particle budget */
  finaleRoseParticlesMobile: 2000,
  finaleRoseParticlesDesktop: 4500,
  /** FPS threshold below which `<PerformanceMonitor>` steps down quality tier */
  lowPowerFpsThreshold: 35,
} as const;

export const REDUCED_MOTION_OVERRIDES = {
  enableLenisSmoothScroll: false,
  enableParallax: false,
  enableGyroTilt: false,
  enableAmbientParticles: false,
  enablePortalZoom: false,
  /** Simple calm crossfade duration (seconds) when reduced motion is active */
  fadeDurationSec: 0.35,
} as const;
