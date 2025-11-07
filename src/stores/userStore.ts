import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { StudentProfile } from '../types';

interface UserState {
  profile: StudentProfile | null;
  setProfile: (profile: StudentProfile) => void;
  updateProfile: (updates: Partial<StudentProfile>) => void;
  clearProfile: () => void;
  addCompletedSkill: (skill: string) => void;
  removeCompletedSkill: (skill: string) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      profile: null,

      setProfile: (profile) => set({ profile }),

      updateProfile: (updates) =>
        set((state) => {
          if (!state.profile) return state;
          return {
            profile: {
              ...state.profile,
              ...updates,
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      clearProfile: () => set({ profile: null }),

      addCompletedSkill: (skill) =>
        set((state) => {
          if (!state.profile) return state;
          const completedSkills = state.profile.completedSkills || [];
          if (completedSkills.includes(skill)) return state;
          return {
            profile: {
              ...state.profile,
              completedSkills: [...completedSkills, skill],
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      removeCompletedSkill: (skill) =>
        set((state) => {
          if (!state.profile) return state;
          return {
            profile: {
              ...state.profile,
              completedSkills: state.profile.completedSkills.filter((s) => s !== skill),
              updatedAt: new Date().toISOString(),
            },
          };
        }),
    }),
    {
      name: 'launchpad-user',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
