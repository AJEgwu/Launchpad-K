import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Roadmap, Milestone } from '../types';

interface RoadmapState {
  roadmap: Roadmap | null;
  loading: boolean;
  error: string | null;
  setRoadmap: (roadmap: Roadmap) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  toggleMilestone: (milestoneId: string) => void;
  updateMilestoneStatus: (milestoneId: string, status: 'not_started' | 'in_progress' | 'completed') => void;
  addMilestone: (phaseId: string, milestone: Milestone) => void;
  removeMilestone: (milestoneId: string) => void;
  updateMilestone: (milestoneId: string, updates: Partial<Milestone>) => void;
  clearRoadmap: () => void;
}

export const useRoadmapStore = create<RoadmapState>()(
  persist(
    (set) => ({
      roadmap: null,
      loading: false,
      error: null,

      setRoadmap: (roadmap) =>
        set({
          roadmap: {
            ...roadmap,
            updatedAt: new Date().toISOString(),
          },
          error: null,
        }),

      setLoading: (loading) => set({ loading }),

      setError: (error) => set({ error, loading: false }),

      toggleMilestone: (milestoneId) =>
        set((state) => {
          if (!state.roadmap) return state;

          const updatedTracks = state.roadmap.tracks.map((track) => ({
            ...track,
            phases: track.phases.map((phase) => ({
              ...phase,
              milestones: phase.milestones.map((milestone) => {
                if (milestone.id === milestoneId) {
                  // Cycle through statuses: not_started -> in_progress -> completed -> not_started
                  const statusCycle = {
                    not_started: 'in_progress' as const,
                    in_progress: 'completed' as const,
                    completed: 'not_started' as const,
                  };
                  return {
                    ...milestone,
                    status: statusCycle[milestone.status],
                  };
                }
                return milestone;
              }),
            })),
          }));

          return {
            roadmap: {
              ...state.roadmap,
              tracks: updatedTracks,
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      updateMilestoneStatus: (milestoneId, status) =>
        set((state) => {
          if (!state.roadmap) return state;

          const updatedTracks = state.roadmap.tracks.map((track) => ({
            ...track,
            phases: track.phases.map((phase) => ({
              ...phase,
              milestones: phase.milestones.map((milestone) =>
                milestone.id === milestoneId ? { ...milestone, status } : milestone
              ),
            })),
          }));

          return {
            roadmap: {
              ...state.roadmap,
              tracks: updatedTracks,
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      addMilestone: (phaseId, milestone) =>
        set((state) => {
          if (!state.roadmap) return state;

          const updatedTracks = state.roadmap.tracks.map((track) => ({
            ...track,
            phases: track.phases.map((phase) =>
              phase.id === phaseId
                ? {
                    ...phase,
                    milestones: [...phase.milestones, milestone],
                  }
                : phase
            ),
          }));

          return {
            roadmap: {
              ...state.roadmap,
              tracks: updatedTracks,
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      removeMilestone: (milestoneId) =>
        set((state) => {
          if (!state.roadmap) return state;

          const updatedTracks = state.roadmap.tracks.map((track) => ({
            ...track,
            phases: track.phases.map((phase) => ({
              ...phase,
              milestones: phase.milestones.filter((milestone) => milestone.id !== milestoneId),
            })),
          }));

          return {
            roadmap: {
              ...state.roadmap,
              tracks: updatedTracks,
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      updateMilestone: (milestoneId, updates) =>
        set((state) => {
          if (!state.roadmap) return state;

          const updatedTracks = state.roadmap.tracks.map((track) => ({
            ...track,
            phases: track.phases.map((phase) => ({
              ...phase,
              milestones: phase.milestones.map((milestone) =>
                milestone.id === milestoneId ? { ...milestone, ...updates } : milestone
              ),
            })),
          }));

          return {
            roadmap: {
              ...state.roadmap,
              tracks: updatedTracks,
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      clearRoadmap: () => set({ roadmap: null, error: null }),
    }),
    {
      name: 'launchpad-roadmap',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
