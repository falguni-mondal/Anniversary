import { create } from 'zustand';
import { setAudioMuted } from '@/lib/audio';

export type ExperienceStage = 'letter' | 'diary';

interface StoryState {
  stage: ExperienceStage;
  currentPageIndex: number;
  isRealMode: boolean;
  isMuted: boolean;
  isPromiseSealed: boolean;
  isPageFlipping: boolean;
  setStage: (stage: ExperienceStage) => void;
  setCurrentPageIndex: (pageIndex: number) => void;
  toggleRealMode: () => void;
  toggleMuted: () => void;
  sealPromise: () => void;
  setPageFlipping: (flipping: boolean) => void;
}

export const useStoryStore = create<StoryState>((set) => ({
  stage: 'letter',
  currentPageIndex: 0,
  isRealMode: false,
  isMuted: false,
  isPromiseSealed: false,
  isPageFlipping: false,
  setStage: (stage) => set({ stage }),
  setCurrentPageIndex: (pageIndex) => set({ currentPageIndex: pageIndex }),
  toggleRealMode: () => set((state) => ({ isRealMode: !state.isRealMode })),
  toggleMuted: () =>
    set((state) => {
      const nextMuted = !state.isMuted;
      setAudioMuted(nextMuted);
      return { isMuted: nextMuted };
    }),
  sealPromise: () => set({ isPromiseSealed: true }),
  setPageFlipping: (flipping) => set({ isPageFlipping: flipping }),
}));
