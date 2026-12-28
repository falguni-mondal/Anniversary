import { create } from 'zustand';

export type ExperienceStage = 'letter' | 'diary';

interface StoryState {
  stage: ExperienceStage;
  currentPageIndex: number;
  isRealMode: boolean;
  setStage: (stage: ExperienceStage) => void;
  setCurrentPageIndex: (pageIndex: number) => void;
  toggleRealMode: () => void;
}

export const useStoryStore = create<StoryState>((set) => ({
  stage: 'letter',
  currentPageIndex: 0,
  isRealMode: false,
  setStage: (stage) => set({ stage }),
  setCurrentPageIndex: (pageIndex) => set({ currentPageIndex: pageIndex }),
  toggleRealMode: () => set((state) => ({ isRealMode: !state.isRealMode })),
}));
