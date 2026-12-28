'use client';

import dynamic from 'next/dynamic';
import { SealedLetterStage } from '@/components/letter/SealedLetterStage';
import { useStoryStore } from '@/store/story-store';

const ScrapbookDiary = dynamic(
  () => import('@/components/diary/ScrapbookDiary').then((mod) => mod.ScrapbookDiary),
  {
    ssr: false,
    loading: () => (
      <div className="desk-backdrop flex min-h-[100svh] w-full items-center justify-center">
        <p className="font-script text-3xl text-parchment/90">Opening our diary...</p>
      </div>
    ),
  },
);

export function ExperienceShell() {
  const stage = useStoryStore((s) => s.stage);
  const setStage = useStoryStore((s) => s.setStage);

  if (stage === 'diary') {
    return <ScrapbookDiary onBackToLetter={() => setStage('letter')} />;
  }

  return <SealedLetterStage onEnterDiary={() => setStage('diary')} />;
}
