'use client';

import { forwardRef, memo } from 'react';
import { ScrapbookDoodle } from '@/components/diary/ScrapbookDoodles';
import { ScrapbookPhotoCard } from '@/components/diary/ScrapbookPhotoCard';
import type { DiaryPageContent, DoodleKind, ScrapbookPhoto } from '@/config/story.manifest';

interface DiaryPageSheetProps {
  page: DiaryPageContent;
  isReal: boolean;
  isSinglePage?: boolean;
  onInspectPhoto: (photo: ScrapbookPhoto) => void;
}

// 22 rich romantic journal doodle slots — ALL positioned strictly BELOW the heading zone (top >= 15%)
const DOODLE_SLOTS = [
  // Left edge cascade (below header)
  { pos: 'top-[15%] left-2 -rotate-12', size: 'h-9 w-9' },
  { pos: 'top-[25%] left-1.5 rotate-8', size: 'h-8 w-8' },
  { pos: 'top-[36%] left-2 -rotate-6', size: 'h-9 w-9' },
  { pos: 'top-[47%] left-1.5 rotate-12', size: 'h-10 w-10' },
  { pos: 'top-[58%] left-2 -rotate-10', size: 'h-8 w-8' },
  { pos: 'top-[69%] left-1.5 rotate-6', size: 'h-9 w-9' },
  { pos: 'top-[80%] left-2.5 -rotate-8', size: 'h-9 w-9' },
  { pos: 'bottom-3 left-6 rotate-10', size: 'h-8 w-8' },
  // Right edge cascade (below header)
  { pos: 'top-[15%] right-2 rotate-12', size: 'h-9 w-9' },
  { pos: 'top-[26%] right-1.5 -rotate-8', size: 'h-8 w-8' },
  { pos: 'top-[37%] right-2 rotate-6', size: 'h-9 w-9' },
  { pos: 'top-[48%] right-1.5 -rotate-12', size: 'h-10 w-10' },
  { pos: 'top-[59%] right-2 rotate-10', size: 'h-8 w-8' },
  { pos: 'top-[70%] right-1.5 -rotate-6', size: 'h-9 w-9' },
  { pos: 'top-[81%] right-2.5 rotate-8', size: 'h-9 w-9' },
  { pos: 'bottom-3 right-8 -rotate-10', size: 'h-8 w-8' },
  // Inner open whitespace & bottom strip accents (strictly below header)
  { pos: 'top-[20%] left-[22%] rotate-6', size: 'h-7 w-7' },
  { pos: 'top-[20%] right-[22%] -rotate-6', size: 'h-7 w-7' },
  { pos: 'top-[51%] left-[16%] -rotate-8', size: 'h-7 w-7' },
  { pos: 'top-[51%] right-[16%] rotate-8', size: 'h-7 w-7' },
  { pos: 'bottom-3 left-[32%] -rotate-6', size: 'h-7 w-7' },
  { pos: 'bottom-3 right-[32%] rotate-6', size: 'h-7 w-7' },
];

const EXTRA_ROMANTIC_DOODLES: DoodleKind[] = [
  'lovebirds',
  'heartballoon',
  'cupidheart',
  'wingedheart',
  'loveletter',
  'lovecoffee',
  'heartlock',
  'lovecupcake',
  'heartbanner',
  'lovechat',
  'lovepotion',
  'hearttrail',
  'ringbox',
  'kiss',
  'hearts',
  'butterfly',
  'flower',
  'sparkle',
  'stars',
  'ribbon',
  'music',
  'lovecalendar',
];

const DiaryPageSheetBase = forwardRef<HTMLDivElement, DiaryPageSheetProps>(function DiaryPageSheet(
  { page, isReal, isSinglePage = false, onInspectPhoto },
  ref,
) {
  const isLeftPage = page.pageNumber % 2 === 1;
  const density = Math.min(Math.max(page.photos.length, 1), 3) as 1 | 2 | 3;

  const edgeClass = isSinglePage
    ? 'diary-page-single'
    : isLeftPage
      ? 'diary-page-left'
      : 'diary-page-right';

  // 22 distinct romantic doodles per page (chapter-specific first, then rotating reference doodles)
  const pageDoodles: DoodleKind[] = DOODLE_SLOTS.map((_, idx) => {
    if (idx < page.doodles.length) return page.doodles[idx];
    return EXTRA_ROMANTIC_DOODLES[(page.pageNumber * 5 + idx) % EXTRA_ROMANTIC_DOODLES.length];
  });

  return (
    <div
      ref={ref}
      className={`diary-sheet relative h-full w-full overflow-hidden text-[#302119] select-none ${edgeClass}`}
    >
      {/* Hand-drawn dashed stitch journal border */}
      <div
        className="pointer-events-none absolute inset-2.5 rounded-[4px] border-[1.5px] border-dashed border-[#6b4c38]/42"
        aria-hidden="true"
      />

      {/* Delicate hand-drawn journal background marks — strictly BELOW heading band (y >= 84) */}
      <svg
        viewBox="0 0 360 500"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
        aria-hidden="true"
      >
        {/* Dashed heart-loop trails */}
        <path
          d="M44 92C78 126 36 174 68 218C92 252 54 304 84 362C102 396 64 434 94 466"
          stroke="#8f2232"
          strokeWidth="1.3"
          strokeDasharray="4 4"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M316 96C282 138 326 194 294 246C270 284 314 344 282 406C266 436 296 458 272 474"
          stroke="#6b4c38"
          strokeWidth="1.2"
          strokeDasharray="3 4"
          strokeLinecap="round"
          opacity="0.45"
        />
        {/* Scattered tiny journal '+' marks below heading */}
        <path d="M26 104H34M30 100V108" stroke="#8f2232" strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M326 112H334M330 108V116"
          stroke="#6b4c38"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M28 212H36M32 208V216" stroke="#c2410c" strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M324 226H332M328 222V230"
          stroke="#8f2232"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M26 322H34M30 318V326" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M324 334H332M328 330V338"
          stroke="#0f766e"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M32 442H40M36 438V446" stroke="#6b4c38" strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M316 446H324M320 442V450"
          stroke="#8f2232"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Scattered tiny 'o' rings below heading */}
        <circle cx="58" cy="118" r="3" stroke="#8f2232" strokeWidth="1.3" />
        <circle cx="302" cy="126" r="3" stroke="#c89d58" strokeWidth="1.3" />
        <circle cx="332" cy="186" r="3" stroke="#8f2232" strokeWidth="1.3" />
        <circle cx="28" cy="276" r="3" stroke="#c89d58" strokeWidth="1.3" />
        <circle cx="330" cy="378" r="3" stroke="#7e22ce" strokeWidth="1.3" />
        <circle cx="28" cy="392" r="3" stroke="#8f2232" strokeWidth="1.3" />
        <circle cx="180" cy="476" r="3" stroke="#8f2232" strokeWidth="1.3" />
        <circle cx="132" cy="470" r="2.6" stroke="#c89d58" strokeWidth="1.3" />
        <circle cx="230" cy="470" r="2.6" stroke="#0f766e" strokeWidth="1.3" />
        {/* Tiny solid crimson & rose hearts tucked in whitespace below heading */}
        <path
          d="M24 152C21 149.5 20 147.5 21.5 146C22.6 145 23.7 145.8 24 146.8C24.3 145.8 25.4 145 26.5 146C28 147.5 27 149.5 24 152Z"
          fill="#e35d75"
        />
        <path
          d="M336 154C333 151.5 332 149.5 333.5 148C334.6 147 335.7 147.8 336 148.8C336.3 147.8 337.4 147 338.5 148C340 149.5 339 151.5 336 154Z"
          fill="#c42847"
        />
        <path
          d="M26 258C23 255.5 22 253.5 23.5 252C24.6 251 25.7 251.8 26 252.8C26.3 251.8 27.4 251 28.5 252C30 253.5 29 255.5 26 258Z"
          fill="#c42847"
        />
        <path
          d="M334 294C331 291.5 330 289.5 331.5 288C332.6 287 333.7 287.8 334 288.8C334.3 287.8 335.4 287 336.5 288C338 289.5 337 291.5 334 294Z"
          fill="#e35d75"
        />
        <path
          d="M88 474C85 471.5 84 469.5 85.5 468C86.6 467 87.7 467.8 88 468.8C88.3 467.8 89.4 467 90.5 468C92 469.5 91 471.5 88 474Z"
          fill="#c42847"
        />
        <path
          d="M276 474C273 471.5 272 469.5 273.5 468C274.6 467 275.7 467.8 276 468.8C276.3 467.8 277.4 467 278.5 468C280 469.5 279 471.5 276 474Z"
          fill="#c42847"
        />
        <path
          d="M180 264C177 261.5 176 259.5 177.5 258C178.6 257 179.7 257.8 180 258.8C180.3 257.8 181.4 257 182.5 258C184 259.5 183 261.5 180 264Z"
          fill="#e35d75"
        />
      </svg>

      {/* 22 rich romantic hand-drawn doodles framing the page below the heading area */}
      {pageDoodles.map((kind, idx) => {
        const slot = DOODLE_SLOTS[idx];
        return (
          <div
            key={`${page.pageNumber}-${kind}-${idx}`}
            className={`pointer-events-none absolute z-[1] opacity-85 ${slot.pos}`}
            aria-hidden="true"
          >
            <ScrapbookDoodle kind={kind} className={slot.size} />
          </div>
        );
      })}

      {/* Closing Vow Page */}
      {page.isClosingVowPage ? (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-7 py-8 text-center">
          <img
            src="/assets/wax-seal.png"
            alt="Anniversary wax seal"
            loading="eager"
            decoding="sync"
            draggable={false}
            className="mb-4 h-24 w-24 object-contain drop-shadow-[0_8px_14px_rgba(42,14,16,0.34)]"
          />
          <p className="font-serif text-[11px] uppercase tracking-[0.26em] text-[#8f2232]">
            Estd. 01 · 01 · 2023
          </p>
          <h2 className="mt-2 font-script text-4xl leading-tight text-[#5a1a24] sm:text-5xl">
            Happy Anniversary
          </h2>
          <p className="mt-3 max-w-[260px] font-handwriting text-2xl leading-snug text-[#462f22]">
            From our first meet at ISKCON to forever — my favorite place will always be right next
            to you.
          </p>
          <p className="mt-5 font-script text-3xl text-[#8f2232]">Love you Khepi ♥</p>
        </div>
      ) : (
        <div className="relative z-10 flex h-full w-full flex-col overflow-hidden px-5 pt-4 pb-6">
          {/* Clean heading zone — completely free of overlapping doodles */}
          {page.isChapterStart ? (
            <header className="mb-1.5 flex shrink-0 items-baseline justify-between gap-2 border-b border-[#b99a74]/45 pb-1">
              <div className="flex items-baseline gap-1.5 min-w-0">
                <span className="shrink-0 font-serif text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8f2232]">
                  Ch {page.chapterNumber}
                </span>
                <h2 className="truncate font-script text-[22px] leading-none text-[#3d251b]">
                  {page.chapterTitle}
                </h2>
              </div>
              {page.scribble && (
                <span className="shrink-0 font-handwriting text-[13px] font-semibold text-[#9a2240] -rotate-2">
                  {page.scribble}
                </span>
              )}
            </header>
          ) : page.scribble ? (
            <div className="mb-1 flex shrink-0 justify-end pr-2">
              <span className="font-handwriting text-[14px] font-semibold text-[#9a2240] rotate-1">
                {page.scribble}
              </span>
            </div>
          ) : (
            <div className="h-1 shrink-0" />
          )}

          {density === 1 && (
            <div className="flex min-h-0 flex-1 items-center justify-center py-2">
              {page.photos[0] && (
                <ScrapbookPhotoCard
                  photo={page.photos[0]}
                  isReal={isReal}
                  density={1}
                  isMobile={isSinglePage}
                  onInspect={onInspectPhoto}
                />
              )}
            </div>
          )}

          {density === 2 && (
            <div className="flex min-h-0 flex-1 flex-col items-center justify-evenly gap-1.5 py-1">
              {page.photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  className={`flex min-h-0 flex-1 w-full items-center justify-center ${
                    idx === 0 ? '-translate-x-1.5' : 'translate-x-1.5'
                  }`}
                >
                  <ScrapbookPhotoCard
                    photo={photo}
                    isReal={isReal}
                    density={2}
                    isMobile={isSinglePage}
                    onInspect={onInspectPhoto}
                  />
                </div>
              ))}
            </div>
          )}

          {density === 3 && (
            <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 items-center justify-items-center gap-x-2 gap-y-1.5 py-1">
              {page.photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  className={`flex h-full min-h-0 w-full items-center justify-center ${
                    idx === 2 ? 'col-span-2 max-w-[58%]' : ''
                  }`}
                >
                  <ScrapbookPhotoCard
                    photo={photo}
                    isReal={isReal}
                    density={3}
                    isMobile={isSinglePage}
                    onInspect={onInspectPhoto}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <span
        className={`pointer-events-none absolute bottom-1.5 z-10 font-serif text-[10px] tracking-[0.2em] text-[#7d634d]/85 ${
          isSinglePage ? 'right-4' : isLeftPage ? 'left-4' : 'right-4'
        }`}
      >
        {page.pageNumber}
      </span>
    </div>
  );
});

export const DiaryPageSheet = memo(DiaryPageSheetBase);
