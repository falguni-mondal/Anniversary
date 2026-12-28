export type TapeTone = 'rose' | 'gold' | 'sage' | 'cream';

export type InkTone = 'crimson' | 'royal' | 'teal' | 'plum' | 'amber';

export type DoodleKind =
  | 'lovebirds'
  | 'heartlock'
  | 'heartballoon'
  | 'cupidheart'
  | 'wingedheart'
  | 'loveletter'
  | 'lovecoffee'
  | 'lovepotion'
  | 'heartbanner'
  | 'ringbox'
  | 'lovechat'
  | 'lovecalendar'
  | 'lovecupcake'
  | 'kiss'
  | 'hearttrail'
  | 'hearts'
  | 'lotus'
  | 'flute'
  | 'cinema'
  | 'alta'
  | 'gift'
  | 'ribbon'
  | 'sparkle'
  | 'stars'
  | 'butterfly'
  | 'flower'
  | 'music';

export interface ScrapbookPhoto {
  id: string;
  cartoonSrc: string;
  realSrc?: string;
  alt: string;
  /** Relatable scrapbook micro-note grounded in real photo names */
  caption: string;
  arrowDir?: 'up-left' | 'up-right';
  inkTone: InkTone;
  aspect: 'portrait' | 'landscape';
  /** Exact natural pixel dimensions shared by both real and cartoon WebP files */
  width: number;
  height: number;
  tiltDeg: number;
  tapeTone: TapeTone;
  /** Optional heartfelt note revealed on the back when the photo card is flipped */
  flipNote?: string;
  /** Optional click/tap guidance displayed on a flippable card */
  flipHint?: string;
}

export interface DiaryPageContent {
  pageNumber: number;
  chapterIndex: number;
  chapterNumber: number;
  chapterTitle: string;
  isChapterStart?: boolean;
  scribble?: string;
  doodles: DoodleKind[];
  photos: ScrapbookPhoto[];
  isClosingVowPage?: boolean;
}

export interface ChapterMeta {
  id: string;
  chapterNumber: number;
  title: string;
  startPageIndex: number;
}

export interface StoryManifest {
  envelope: {
    heading: string;
    tapGuidance: string;
  };
  letter: {
    dateLine: string;
    salutation: string;
    paragraphs: string[];
    closingWish: string;
    signature: string;
    ctaLabel: string;
  };
  chapters: ChapterMeta[];
  pages: DiaryPageContent[];
}

const INK_CYCLE: InkTone[] = ['crimson', 'royal', 'plum', 'teal', 'amber'];

const PHOTO_DIMENSIONS: Record<string, readonly [number, number]> = {
  'ch1-1': [1536, 2625],
  'ch1-2': [780, 1040],
  'ch1-3': [960, 1280],
  'ch1-4': [1536, 2048],
  'ch1-5': [780, 1040],
  'ch1-6': [780, 1040],
  'ch1-7': [960, 1280],
  'ch1-8': [1536, 1152],
  'ch1-9': [1280, 960],
  'ch2-1': [1536, 1152],
  'ch2-2': [1536, 1152],
  'ch2-3': [1536, 1152],
  'ch2-4': [1536, 2048],
  'ch2-5': [1536, 1152],
  'ch2-6': [1536, 1152],
  'ch2-7': [1536, 2048],
  'ch2-8': [1536, 2048],
  'ch2-9': [1536, 2048],
  'ch2-10': [1536, 2048],
  'ch2-11': [1536, 1152],
  'ch2-12': [1536, 2048],
  'ch3-1': [1536, 1149],
  'ch3-2': [1536, 1149],
  'ch4-1': [1536, 2048],
  'ch4-2': [1536, 2048],
  'ch5-1': [1536, 1152],
  'ch5-2': [1536, 3413],
  'ch5-3': [1204, 1600],
  'ch5-4': [1536, 2731],
  'ch5-5': [1152, 1536],
  'ch5-6': [1536, 2048],
  'ch5-7': [1536, 3413],
  'ch5-8': [522, 1160],
  'ch5-9': [1536, 1152],
  'ch5-10': [1536, 2048],
  'ch5-11': [1536, 2048],
  'ch5-12': [1536, 2048],
  'ch5-13': [1536, 1152],
  'ch5-14': [1536, 1152],
  'ch5-15': [1536, 1152],
  'ch5-16': [1536, 1152],
  'ch5-17': [1536, 1152],
  'ch5-18': [1536, 2048],
  'ch5-19': [1536, 2048],
  'ch5-20': [1536, 864],
  'ch5-21': [1536, 2048],
  'ch5-22': [1536, 2048],
  'ch6-1': [1536, 1152],
  'ch6-2': [1536, 1152],
  'ch6-3': [1536, 1152],
  'ch6-4': [1536, 2053],
  'ch6-5': [1536, 1152],
  'ch6-6': [1536, 2045],
  'ch6-7': [1536, 2048],
  'ch6-8': [1536, 1152],
  'ch6-9': [1536, 1152],
  'ch6-10': [1536, 2048],
  'ch6-11': [1536, 2048],
  'ch6-12': [1536, 1152],
  'ch6-13': [1536, 1152],
  'ch6-14': [1536, 1152],
  'ch6-15': [1536, 2045],
  'ch7-1': [1086, 1448],
  'ch7-2': [864, 1152],
};

function inkToneForId(id: string): InkTone {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return INK_CYCLE[hash % INK_CYCLE.length];
}

function p(
  id: string,
  caption: string,
  _legacyAspect: 'portrait' | 'landscape',
  tiltDeg: number,
  tapeTone: TapeTone,
  arrowDir: 'up-left' | 'up-right' = 'up-left',
): ScrapbookPhoto {
  const [width, height] = PHOTO_DIMENSIONS[id] ?? [864, 1152];
  return {
    id,
    cartoonSrc: `/memories/cartoon/${id}.webp`,
    realSrc: `/memories/real/${id}.webp`,
    alt: caption,
    caption,
    arrowDir,
    inkTone: inkToneForId(id),
    aspect: width >= height ? 'landscape' : 'portrait',
    width,
    height,
    tiltDeg,
    tapeTone,
  };
}

export const STORY_MANIFEST: StoryManifest = {
  envelope: {
    heading: 'Happy Anniversary',
    tapGuidance: 'Tap on Seal',
  },
  letter: {
    dateLine: '1st January 2023 — Forever',
    salutation: 'My Dearest Khepi,',
    paragraphs: [
      'At 12:00 AM on January 1st, 2023, you said yes back to my heart — and turned an ordinary midnight into the loveliest beginning of my life.',
      'From our first meet at ISKCON, movie dates, Durgapur Haat, Kalibari, and Khatu Shyam Mandir to your alta-painted feet, birthday gifts, and every quiet moment together — every frame with you is home.',
      'I tucked every single one of our memories into this little scrapbook. Tap "Real" anytime whenever you want every photo to turn real.',
    ],
    closingWish: 'Happy Anniversary',
    signature: 'Love you Khepi',
    ctaLabel: "Let's Go",
  },
  chapters: [
    { id: 'ch1', chapterNumber: 1, title: 'First Meet at ISKCON', startPageIndex: 0 },
    { id: 'ch2', chapterNumber: 2, title: 'ISKCON Again & Movies', startPageIndex: 6 },
    { id: 'ch3', chapterNumber: 3, title: 'Your Alta Makha Paa', startPageIndex: 12 },
    { id: 'ch4', chapterNumber: 4, title: 'Birthday Gifts From You', startPageIndex: 14 },
    { id: 'ch5', chapterNumber: 5, title: 'Durgapur Haat & Sweet Days', startPageIndex: 16 },
    { id: 'ch6', chapterNumber: 6, title: 'Mandir, Mela & Us', startPageIndex: 28 },
    { id: 'ch7', chapterNumber: 7, title: 'My Dream — Amar Bou', startPageIndex: 36 },
  ],
  pages: [
    // =========================================================================
    // CHAPTER 1 — First Meet at ISKCON (9 photos · Pages 1–6)
    // =========================================================================
    {
      pageNumber: 1,
      chapterIndex: 0,
      chapterNumber: 1,
      chapterTitle: 'First Meet at ISKCON',
      isChapterStart: true,
      scribble: '1st meet · ISKCON ♥',
      doodles: [
        'lotus',
        'lovebirds',
        'heartballoon',
        'cupidheart',
        'heartbanner',
        'loveletter',
        'sparkle',
        'hearttrail',
      ],
      photos: [p('ch1-1', 'our very first meet in ISKCON!', 'portrait', -2.0, 'rose', 'up-left')],
    },
    {
      pageNumber: 2,
      chapterIndex: 0,
      chapterNumber: 1,
      chapterTitle: 'First Meet at ISKCON',
      scribble: 'heart was racing!',
      doodles: [
        'hearts',
        'wingedheart',
        'lovechat',
        'butterfly',
        'lovecoffee',
        'stars',
        'flower',
        'heartlock',
      ],
      photos: [
        p('ch1-2', '1st meet — still shy around you', 'portrait', -1.8, 'gold', 'up-left'),
        p('ch1-3', 'walking around ISKCON together', 'portrait', 2.0, 'cream', 'up-right'),
      ],
    },
    {
      pageNumber: 3,
      chapterIndex: 0,
      chapterNumber: 1,
      chapterTitle: 'First Meet at ISKCON',
      scribble: 'could not stop smiling →',
      doodles: [
        'flute',
        'cupidheart',
        'heartballoon',
        'lovepotion',
        'flower',
        'sparkle',
        'lovebirds',
        'ribbon',
      ],
      photos: [
        p('ch1-4', 'that first nervous giggle ♥', 'portrait', 1.7, 'sage', 'up-right'),
        p('ch1-5', 'caught looking right at you', 'portrait', -2.0, 'rose', 'up-left'),
      ],
    },
    {
      pageNumber: 4,
      chapterIndex: 0,
      chapterNumber: 1,
      chapterTitle: 'First Meet at ISKCON',
      scribble: 'prayed for us here',
      doodles: [
        'lotus',
        'heartbanner',
        'loveletter',
        'stars',
        'butterfly',
        'hearttrail',
        'sparkle',
        'hearts',
      ],
      photos: [
        p('ch1-6', 'standing close at our 1st meet', 'portrait', -1.6, 'gold', 'up-left'),
        p('ch1-7', 'our favorite 1st meet click!', 'portrait', 1.9, 'cream', 'up-right'),
      ],
    },
    {
      pageNumber: 5,
      chapterIndex: 0,
      chapterNumber: 1,
      chapterTitle: 'First Meet at ISKCON',
      scribble: 'felt like home already',
      doodles: [
        'wingedheart',
        'lovecupcake',
        'lovebirds',
        'music',
        'heartballoon',
        'stars',
        'butterfly',
        'lotus',
      ],
      photos: [p('ch1-8', 'didn’t want our 1st meet to end', 'portrait', -1.8, 'rose', 'up-left')],
    },
    {
      pageNumber: 6,
      chapterIndex: 0,
      chapterNumber: 1,
      chapterTitle: 'First Meet at ISKCON',
      scribble: 'best day one ever ♥',
      doodles: [
        'lovechat',
        'cupidheart',
        'stars',
        'flute',
        'heartlock',
        'flower',
        'sparkle',
        'ribbon',
      ],
      photos: [p('ch1-9', 'last 1st meet click before home', 'portrait', 1.6, 'sage', 'up-right')],
    },

    // =========================================================================
    // CHAPTER 2 — ISKCON Again & Movies (12 photos · Pages 7–12)
    // =========================================================================
    {
      pageNumber: 7,
      chapterIndex: 1,
      chapterNumber: 2,
      chapterTitle: 'ISKCON Again & Movies',
      isChapterStart: true,
      scribble: 'back at ISKCON together!',
      doodles: [
        'lotus',
        'lovebirds',
        'heartbanner',
        'sparkle',
        'heartballoon',
        'butterfly',
        'stars',
        'lovecoffee',
      ],
      photos: [
        p('ch2-7', 'another peaceful time at ISKCON', 'portrait', -1.9, 'rose', 'up-left'),
        p('ch2-1', 'back at our favorite temple ♥', 'portrait', 2.0, 'gold', 'up-right'),
      ],
    },
    {
      pageNumber: 8,
      chapterIndex: 1,
      chapterNumber: 2,
      chapterTitle: 'ISKCON Again & Movies',
      scribble: 'smiling at ISKCON',
      doodles: [
        'hearts',
        'cupidheart',
        'stars',
        'lotus',
        'flower',
        'hearttrail',
        'sparkle',
        'ribbon',
      ],
      photos: [
        p('ch2-6', 'another ISKCON click of us', 'portrait', 1.6, 'cream', 'up-right'),
        p('ch2-5', 'always blessed with you here', 'portrait', -2.0, 'sage', 'up-left'),
      ],
    },
    {
      pageNumber: 9,
      chapterIndex: 1,
      chapterNumber: 2,
      chapterTitle: 'ISKCON Again & Movies',
      scribble: 'movie dates begin 🎬',
      doodles: [
        'cinema',
        'wingedheart',
        'sparkle',
        'lovecupcake',
        'lovechat',
        'flower',
        'stars',
        'music',
      ],
      photos: [
        p('ch2-2', 'sunny July day out together', 'portrait', -1.7, 'gold', 'up-left'),
        p('ch2-12', 'movies together — best seats!', 'portrait', 1.8, 'rose', 'up-right'),
      ],
    },
    {
      pageNumber: 10,
      chapterIndex: 1,
      chapterNumber: 2,
      chapterTitle: 'ISKCON Again & Movies',
      scribble: 'popcorn & your smile',
      doodles: [
        'cinema',
        'lovebirds',
        'stars',
        'heartballoon',
        'flower',
        'sparkle',
        'loveletter',
        'butterfly',
      ],
      photos: [
        p('ch2-11', 'movies together, watching you more', 'portrait', 1.9, 'cream', 'up-right'),
        p('ch2-4', 'movie date giggles ♥', 'portrait', -1.8, 'sage', 'up-left'),
      ],
    },
    {
      pageNumber: 11,
      chapterIndex: 1,
      chapterNumber: 2,
      chapterTitle: 'ISKCON Again & Movies',
      scribble: 'interval selfies!',
      doodles: [
        'cinema',
        'cupidheart',
        'lovecoffee',
        'sparkle',
        'stars',
        'hearttrail',
        'ribbon',
        'music',
      ],
      photos: [
        p('ch2-10', 'movies together — interval click!', 'portrait', -1.6, 'rose', 'up-left'),
        p('ch2-9', 'cozy cinema vibes with you', 'portrait', 2.0, 'gold', 'up-right'),
      ],
    },
    {
      pageNumber: 12,
      chapterIndex: 1,
      chapterNumber: 2,
      chapterTitle: 'ISKCON Again & Movies',
      scribble: 'movie date wrap-up ♥',
      doodles: [
        'cinema',
        'hearts',
        'butterfly',
        'stars',
        'lovepotion',
        'heartbanner',
        'lovechat',
        'sparkle',
      ],
      photos: [
        p('ch2-8', 'after the movie — still smiling', 'portrait', 1.6, 'sage', 'up-right'),
        p('ch2-3', 'last click from our movie day!', 'portrait', -1.9, 'cream', 'up-left'),
      ],
    },

    // =========================================================================
    // CHAPTER 3 — Your Alta Makha Paa (2 photos · Pages 13–14)
    // =========================================================================
    {
      pageNumber: 13,
      chapterIndex: 2,
      chapterNumber: 3,
      chapterTitle: 'Your Alta Makha Paa',
      isChapterStart: true,
      scribble: 'red alta & pure grace ♥',
      doodles: [
        'alta',
        'lotus',
        'flower',
        'wingedheart',
        'sparkle',
        'hearttrail',
        'stars',
        'heartbanner',
      ],
      photos: [
        p('ch3-1', 'your alta makha paa — stole my heart!', 'portrait', -1.8, 'rose', 'up-left'),
      ],
    },
    {
      pageNumber: 14,
      chapterIndex: 2,
      chapterNumber: 3,
      chapterTitle: 'Your Alta Makha Paa',
      scribble: 'prettiest detail ever ✨',
      doodles: [
        'alta',
        'lovebirds',
        'butterfly',
        'lotus',
        'stars',
        'cupidheart',
        'flower',
        'ribbon',
      ],
      photos: [
        p('ch3-2', 'had to keep another click of your alta ♥', 'portrait', 1.9, 'gold', 'up-right'),
      ],
    },

    // =========================================================================
    // CHAPTER 4 — Birthday Gifts From You (2 photos · Pages 15–16)
    // =========================================================================
    {
      pageNumber: 15,
      chapterIndex: 3,
      chapterNumber: 4,
      chapterTitle: 'Birthday Gifts From You',
      isChapterStart: true,
      scribble: 'my birthday surprise 🎀',
      doodles: [
        'gift',
        'ribbon',
        'lovecupcake',
        'heartballoon',
        'stars',
        'heartbanner',
        'flower',
        'butterfly',
      ],
      photos: [
        p('ch4-1', 'my birthday gift from you — treasured!', 'portrait', -1.7, 'gold', 'up-left'),
      ],
    },
    {
      pageNumber: 16,
      chapterIndex: 3,
      chapterNumber: 4,
      chapterTitle: 'Birthday Gifts From You',
      scribble: 'wrapped with all your love',
      doodles: [
        'gift',
        'loveletter',
        'stars',
        'ribbon',
        'sparkle',
        'cupidheart',
        'hearttrail',
        'hearts',
      ],
      photos: [p('ch4-2', 'such a sweet gift for me ♥', 'landscape', 1.6, 'rose', 'up-right')],
    },

    // =========================================================================
    // CHAPTER 5 — Durgapur Haat & Sweet Days (22 photos · Pages 17–28)
    // =========================================================================
    {
      pageNumber: 17,
      chapterIndex: 4,
      chapterNumber: 5,
      chapterTitle: 'Durgapur Haat & Sweet Days',
      isChapterStart: true,
      scribble: 'time stood still ♥',
      doodles: [
        'hearts',
        'cupidheart',
        'wingedheart',
        'lovebirds',
        'heartballoon',
        'sparkle',
        'stars',
        'heartlock',
      ],
      photos: [
        p(
          'ch5-1',
          'a starry evening — never forgetting this!',
          'portrait',
          -1.8,
          'rose',
          'up-left',
        ),
      ],
    },
    {
      pageNumber: 18,
      chapterIndex: 4,
      chapterNumber: 5,
      chapterTitle: 'Durgapur Haat & Sweet Days',
      scribble: 'special spots with you',
      doodles: [
        'hearts',
        'loveletter',
        'flower',
        'stars',
        'hearttrail',
        'sparkle',
        'lovechat',
        'butterfly',
      ],
      photos: [
        p('ch5-21', 'date at our favorite little spot ♥', 'portrait', 1.7, 'gold', 'up-right'),
        p('ch5-5', 'date beside your institution!', 'portrait', -1.9, 'sage', 'up-left'),
      ],
    },
    {
      pageNumber: 19,
      chapterIndex: 4,
      chapterNumber: 5,
      chapterTitle: 'Durgapur Haat & Sweet Days',
      scribble: 'Durgapur Haat day!',
      doodles: [
        'heartbanner',
        'lovebirds',
        'stars',
        'lovecoffee',
        'flower',
        'sparkle',
        'music',
        'butterfly',
      ],
      photos: [
        p('ch5-11', 'wandering through Durgapur Haat', 'portrait', -1.9, 'rose', 'up-left'),
        p('ch5-12', 'Durgapur Haat smiles with you', 'portrait', 1.8, 'cream', 'up-right'),
      ],
    },
    {
      pageNumber: 20,
      chapterIndex: 4,
      chapterNumber: 5,
      chapterTitle: 'Durgapur Haat & Sweet Days',
      scribble: 'so many clicks at Haat!',
      doodles: [
        'sparkle',
        'hearts',
        'heartballoon',
        'flower',
        'hearttrail',
        'stars',
        'ribbon',
        'lovecupcake',
      ],
      photos: [
        p('ch5-14', 'Durgapur Haat — favorite corner', 'landscape', 1.6, 'gold', 'up-right'),
        p('ch5-15', 'laughing at Durgapur Haat!', 'landscape', -1.8, 'sage', 'up-left'),
      ],
    },
    {
      pageNumber: 21,
      chapterIndex: 4,
      chapterNumber: 5,
      chapterTitle: 'Durgapur Haat & Sweet Days',
      scribble: 'walking hand in hand',
      doodles: [
        'butterfly',
        'cupidheart',
        'stars',
        'lovechat',
        'flower',
        'sparkle',
        'music',
        'lovepotion',
      ],
      photos: [
        p('ch5-16', 'Durgapur Haat candid moment', 'portrait', -1.7, 'rose', 'up-left'),
        p('ch5-17', 'Durgapur Haat — happiest eyes ♥', 'portrait', 1.9, 'gold', 'up-right'),
      ],
    },
    {
      pageNumber: 22,
      chapterIndex: 4,
      chapterNumber: 5,
      chapterTitle: 'Durgapur Haat & Sweet Days',
      scribble: 'more Durgapur Haat!',
      doodles: [
        'hearts',
        'wingedheart',
        'sparkle',
        'stars',
        'flower',
        'ribbon',
        'lovebirds',
        'loveletter',
      ],
      photos: [
        p('ch5-2', 'Durgapur Haat — best afternoon', 'portrait', 1.6, 'cream', 'up-right'),
        p('ch5-6', 'one more at Durgapur Haat!', 'portrait', -1.8, 'sage', 'up-left'),
      ],
    },
    {
      pageNumber: 23,
      chapterIndex: 4,
      chapterNumber: 5,
      chapterTitle: 'Durgapur Haat & Sweet Days',
      scribble: 'even our shadows match ♥',
      doodles: [
        'hearttrail',
        'hearts',
        'stars',
        'sparkle',
        'butterfly',
        'flower',
        'heartlock',
        'music',
      ],
      photos: [
        p('ch5-18', 'our shadows together', 'portrait', -1.7, 'rose', 'up-left'),
        p('ch5-19', 'shadows showing us side by side', 'portrait', 1.9, 'gold', 'up-right'),
      ],
    },
    {
      pageNumber: 24,
      chapterIndex: 4,
      chapterNumber: 5,
      chapterTitle: 'Durgapur Haat & Sweet Days',
      scribble: 'nail polish & goofy me!',
      doodles: [
        'lovepotion',
        'hearts',
        'lovecupcake',
        'sparkle',
        'stars',
        'flower',
        'ribbon',
        'lovechat',
      ],
      photos: [
        p('ch5-8', 'painting your nail polish 💅♥', 'portrait', 1.8, 'rose', 'up-right'),
        p('ch5-7', 'joker me making you laugh!', 'portrait', -1.7, 'cream', 'up-left'),
      ],
    },
    {
      pageNumber: 25,
      chapterIndex: 4,
      chapterNumber: 5,
      chapterTitle: 'Durgapur Haat & Sweet Days',
      scribble: 'non-stop laughter :)',
      doodles: [
        'lovebirds',
        'flower',
        'heartballoon',
        'sparkle',
        'loveletter',
        'stars',
        'butterfly',
        'music',
      ],
      photos: [
        p('ch5-9', 'laughing together endlessly', 'portrait', -1.9, 'sage', 'up-left'),
        p('ch5-20', 'just having fun with you!', 'portrait', 1.7, 'gold', 'up-right'),
      ],
    },
    {
      pageNumber: 26,
      chapterIndex: 4,
      chapterNumber: 5,
      chapterTitle: 'Durgapur Haat & Sweet Days',
      scribble: 'always together ♥',
      doodles: [
        'cupidheart',
        'sparkle',
        'hearts',
        'heartlock',
        'hearttrail',
        'flower',
        'ribbon',
        'butterfly',
      ],
      photos: [
        p('ch5-10', 'loving you — my whole world', 'portrait', 1.6, 'rose', 'up-right'),
        p('ch5-13', 'always together like this', 'landscape', -1.8, 'cream', 'up-left'),
      ],
    },
    {
      pageNumber: 27,
      chapterIndex: 4,
      chapterNumber: 5,
      chapterTitle: 'Durgapur Haat & Sweet Days',
      scribble: '14 Feb · Amar Bou ♥',
      doodles: [
        'lovecalendar',
        'ringbox',
        'wingedheart',
        'flower',
        'stars',
        'heartbanner',
        'butterfly',
        'hearts',
      ],
      photos: [
        p('ch5-3', 'Amar Bou — my Valentine ♥', 'portrait', -1.9, 'rose', 'up-left'),
        p('ch5-4', 'sweetest late-night memories', 'portrait', 1.8, 'gold', 'up-right'),
      ],
    },
    {
      pageNumber: 28,
      chapterIndex: 4,
      chapterNumber: 5,
      chapterTitle: 'Durgapur Haat & Sweet Days',
      scribble: 'love you endlessly ♥',
      doodles: [
        'lovechat',
        'hearts',
        'heartballoon',
        'stars',
        'sparkle',
        'lovebirds',
        'flower',
        'ribbon',
      ],
      photos: [p('ch5-22', 'Love You — today & always ♥', 'portrait', -1.6, 'rose', 'up-left')],
    },

    // =========================================================================
    // CHAPTER 6 — Mandir, Mela & Us (15 photos · Pages 29–36)
    // =========================================================================
    {
      pageNumber: 29,
      chapterIndex: 5,
      chapterNumber: 6,
      chapterTitle: 'Mandir, Mela & Us',
      isChapterStart: true,
      scribble: 'always in my heart ♥',
      doodles: [
        'wingedheart',
        'hearts',
        'cupidheart',
        'stars',
        'flower',
        'butterfly',
        'ribbon',
        'heartlock',
      ],
      photos: [
        p('ch6-1', 'peaceful moments — my safest place', 'portrait', -1.8, 'rose', 'up-left'),
      ],
    },
    {
      pageNumber: 30,
      chapterIndex: 5,
      chapterNumber: 6,
      chapterTitle: 'Mandir, Mela & Us',
      scribble: 'right by your side ♥',
      doodles: [
        'hearts',
        'lovebirds',
        'flower',
        'stars',
        'hearttrail',
        'sparkle',
        'loveletter',
        'ribbon',
      ],
      photos: [
        p('ch6-2', 'always happiest with you ♥', 'portrait', 1.7, 'gold', 'up-right'),
        p('ch6-4', 'just us, smiling together', 'portrait', -1.9, 'cream', 'up-left'),
      ],
    },
    {
      pageNumber: 31,
      chapterIndex: 5,
      chapterNumber: 6,
      chapterTitle: 'Mandir, Mela & Us',
      scribble: 'Kalibari prayers together',
      doodles: [
        'lotus',
        'hearts',
        'heartbanner',
        'stars',
        'flower',
        'sparkle',
        'music',
        'butterfly',
      ],
      photos: [
        p('ch6-3', 'our peaceful visit to Kalibari', 'portrait', -1.7, 'sage', 'up-left'),
        p('ch6-6', 'at Kalibari together ♥', 'portrait', 1.8, 'rose', 'up-right'),
      ],
    },
    {
      pageNumber: 32,
      chapterIndex: 5,
      chapterNumber: 6,
      chapterTitle: 'Mandir, Mela & Us',
      scribble: 'Kalibari & ISKCON again!',
      doodles: [
        'lotus',
        'flute',
        'stars',
        'hearttrail',
        'sparkle',
        'ribbon',
        'lovebirds',
        'flower',
      ],
      photos: [
        p('ch6-12', 'another sweet Kalibari click', 'portrait', 1.9, 'gold', 'up-right'),
        p('ch6-5', 'at ISKCON again sometime ♥', 'portrait', -1.7, 'cream', 'up-left'),
      ],
    },
    {
      pageNumber: 33,
      chapterIndex: 5,
      chapterNumber: 6,
      chapterTitle: 'Mandir, Mela & Us',
      scribble: 'Khatu Shyam Mandir ✨',
      doodles: [
        'lotus',
        'hearts',
        'sparkle',
        'heartballoon',
        'stars',
        'flower',
        'music',
        'loveletter',
      ],
      photos: [
        p('ch6-8', 'blessed at Khatu Shyam Mandir', 'portrait', -1.8, 'rose', 'up-left'),
        p('ch6-9', 'Khatu Shyam Mandir together ♥', 'portrait', 1.7, 'sage', 'up-right'),
      ],
    },
    {
      pageNumber: 34,
      chapterIndex: 5,
      chapterNumber: 6,
      chapterTitle: 'Mandir, Mela & Us',
      scribble: 'another movie date 🎬',
      doodles: [
        'cinema',
        'lovecoffee',
        'stars',
        'flower',
        'hearttrail',
        'sparkle',
        'butterfly',
        'ribbon',
      ],
      photos: [
        p('ch6-7', 'on another movie date!', 'portrait', 1.7, 'cream', 'up-right'),
        p('ch6-14', 'movie date smiles all over again', 'portrait', -1.9, 'gold', 'up-left'),
      ],
    },
    {
      pageNumber: 35,
      chapterIndex: 5,
      chapterNumber: 6,
      chapterTitle: 'Mandir, Mela & Us',
      scribble: 'my hat & mela evening!',
      doodles: [
        'sparkle',
        'hearts',
        'lovecupcake',
        'stars',
        'heartballoon',
        'flower',
        'music',
        'lovechat',
      ],
      photos: [
        p('ch6-10', 'you under my hat — too cute!', 'portrait', -1.6, 'rose', 'up-left'),
        p('ch6-15', 'excited right before going to mela!', 'portrait', 1.9, 'sage', 'up-right'),
      ],
    },
    {
      pageNumber: 36,
      chapterIndex: 5,
      chapterNumber: 6,
      chapterTitle: 'Mandir, Mela & Us',
      scribble: 'forever yours ♥',
      doodles: [
        'heartlock',
        'wingedheart',
        'stars',
        'flower',
        'hearttrail',
        'sparkle',
        'ribbon',
        'lovebirds',
      ],
      photos: [
        p('ch6-11', 'every moment feels magical', 'portrait', 1.6, 'gold', 'up-right'),
        p('ch6-13', 'Forever — you and me ♥', 'portrait', -1.8, 'rose', 'up-left'),
      ],
    },

    // =========================================================================
    // CHAPTER 7 — My Dream — Amar Bou (2 photos + Closing Vow · Pages 37–39)
    // =========================================================================
    {
      pageNumber: 37,
      chapterIndex: 6,
      chapterNumber: 7,
      chapterTitle: 'My Dream — Amar Bou',
      isChapterStart: true,
      scribble: 'my biggest dream ♥',
      doodles: [
        'ringbox',
        'lotus',
        'wingedheart',
        'lovebirds',
        'sparkle',
        'stars',
        'flower',
        'heartbanner',
      ],
      photos: [p('ch7-1', 'my dream to see you as my wife ♥', 'portrait', -1.5, 'gold', 'up-left')],
    },
    {
      pageNumber: 38,
      chapterIndex: 6,
      chapterNumber: 7,
      chapterTitle: 'My Dream — Amar Bou',
      scribble: 'our promise ♥',
      doodles: [
        'ringbox',
        'lovebirds',
        'wingedheart',
        'sparkle',
        'stars',
        'flower',
        'heartbanner',
        'lotus',
      ],
      photos: [
        {
          id: 'ch7-2',
          cartoonSrc: '/memories/cartoon/ch7-2.webp',
          alt: 'Future to look upon — us together after marriage',
          caption: 'Future to look upon! ✨',
          arrowDir: 'up-right',
          inkTone: 'crimson',
          aspect: 'portrait',
          width: 864,
          height: 1152,
          tiltDeg: 1.4,
          tapeTone: 'rose',
          flipHint: 'Tap photo to flip & read ♥',
          flipNote:
            "I am giving everything I have to turn this dream into our reality, and I know you are fighting just as hard for us too.\n\nWhile you're pouring your heart into preparing for your government exams, I'm working every day to land a better job and build a steady monthly income.\n\nThe moment I'm ready, I will walk up to your family and ask for your hand — and if I have to, I will even cry and beg just to make this come true.",
        },
      ],
    },
    {
      pageNumber: 39,
      chapterIndex: 6,
      chapterNumber: 7,
      chapterTitle: 'My Dream — Amar Bou',
      scribble: 'forever yours ♥',
      doodles: [
        'ringbox',
        'lovebirds',
        'cupidheart',
        'heartballoon',
        'flower',
        'butterfly',
        'hearttrail',
        'ribbon',
      ],
      photos: [],
      isClosingVowPage: true,
    },
  ],
};

/**
 * Builds a denser mobile page layout directly from the 7 chapters & 63 photos:
 * packs 2 photos on phone where PC has 1, and 3 photos on phone where PC has 2,
 * so mobile users flip cleanly through rich 2–3 photo scrapbook pages with zero overflow.
 */
export function buildMobileLayout(): {
  pages: DiaryPageContent[];
  chapters: ChapterMeta[];
} {
  const mobilePages: DiaryPageContent[] = [];
  const mobileChapters: ChapterMeta[] = [];

  for (let chIdx = 0; chIdx < STORY_MANIFEST.chapters.length; chIdx++) {
    const chMeta = STORY_MANIFEST.chapters[chIdx];
    const chSourcePages = STORY_MANIFEST.pages.filter((pg) => pg.chapterIndex === chIdx);
    const chPhotos = chSourcePages.flatMap((pg) => pg.photos);
    const hasClosingVow = chSourcePages.some((pg) => pg.isClosingVowPage);
    const startPageIndex = mobilePages.length;

    mobileChapters.push({
      ...chMeta,
      startPageIndex,
    });

    if (hasClosingVow) {
      const photoSourcePages = chSourcePages.filter((pg) => !pg.isClosingVowPage);
      photoSourcePages.forEach((srcPg, idx) => {
        mobilePages.push({
          pageNumber: mobilePages.length + 1,
          chapterIndex: chIdx,
          chapterNumber: chMeta.chapterNumber,
          chapterTitle: chMeta.title,
          isChapterStart: idx === 0,
          scribble: srcPg.scribble,
          doodles: srcPg.doodles,
          photos: srcPg.photos,
        });
      });
      const vowSource = chSourcePages.find((pg) => pg.isClosingVowPage);
      mobilePages.push({
        pageNumber: mobilePages.length + 1,
        chapterIndex: chIdx,
        chapterNumber: chMeta.chapterNumber,
        chapterTitle: chMeta.title,
        scribble: vowSource?.scribble ?? 'forever yours ♥',
        doodles: vowSource?.doodles ?? ['ringbox', 'lovebirds', 'cupidheart', 'heartballoon'],
        photos: [],
        isClosingVowPage: true,
      });
      continue;
    }

    // Group photos into chunks of 2 (for 2-photo chapters) or 3 (for larger chapters)
    const targetPerPage = chPhotos.length <= 2 ? 2 : 3;
    let cursor = 0;
    let pageInChapter = 0;

    while (cursor < chPhotos.length) {
      const remaining = chPhotos.length - cursor;
      const take = remaining === 4 ? 2 : Math.min(targetPerPage, remaining);
      const chunk = chPhotos.slice(cursor, cursor + take);
      const sourceRef = chSourcePages[Math.min(pageInChapter, chSourcePages.length - 1)];

      mobilePages.push({
        pageNumber: mobilePages.length + 1,
        chapterIndex: chIdx,
        chapterNumber: chMeta.chapterNumber,
        chapterTitle: chMeta.title,
        isChapterStart: pageInChapter === 0,
        scribble: sourceRef?.scribble,
        doodles: sourceRef?.doodles ?? ['hearts', 'lovebirds', 'sparkle', 'stars'],
        photos: chunk,
      });

      cursor += take;
      pageInChapter += 1;
    }
  }

  return { pages: mobilePages, chapters: mobileChapters };
}
