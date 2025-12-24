import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { UserProfile, CurriculumType, GradeLevel } from '@smartclass-uae/types';
import { Language } from '@smartclass-uae/types';

interface UserStore {
  user: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  
  setUser: (user: UserProfile | null) => void;
  updateUser: (updates: Partial<UserProfile>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      error: null,

      setUser: (user) => set({ user, error: null }),
      
      updateUser: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      setError: (error) => set({ error }),
      
      logout: () => set({ user: null, error: null }),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// ============================================
// Curriculum Store
// ============================================

interface CurriculumStore {
  selectedCurriculum: CurriculumType | null;
  selectedGrade: GradeLevel | null;
  language: Language;
  
  setCurriculum: (curriculum: CurriculumType) => void;
  setGrade: (grade: GradeLevel) => void;
  setLanguage: (language: Language) => void;
}

export const useCurriculumStore = create<CurriculumStore>()(
  persist(
    (set) => ({
      selectedCurriculum: null,
      selectedGrade: null,
      language: Language.ENGLISH,

      setCurriculum: (curriculum) => set({ selectedCurriculum: curriculum }),
      setGrade: (grade) => set({ selectedGrade: grade }),
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'curriculum-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// ============================================
// Arena Store
// ============================================

interface ArenaStore {
  currentMatchId: string | null;
  playerScore: number;
  isInMatch: boolean;
  
  startMatch: (matchId: string) => void;
  updateScore: (score: number) => void;
  endMatch: () => void;
}

export const useArenaStore = create<ArenaStore>()((set) => ({
  currentMatchId: null,
  playerScore: 0,
  isInMatch: false,

  startMatch: (matchId) =>
    set({ currentMatchId: matchId, playerScore: 0, isInMatch: true }),
  
  updateScore: (score) => set({ playerScore: score }),
  
  endMatch: () =>
    set({ currentMatchId: null, playerScore: 0, isInMatch: false }),
}));
