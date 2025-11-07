import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { InterviewSession } from '../types';

interface InterviewState {
  sessions: InterviewSession[];
  currentSession: InterviewSession | null;
  loading: boolean;
  error: string | null;
  addSession: (session: InterviewSession) => void;
  updateSession: (sessionId: string, updates: Partial<InterviewSession>) => void;
  deleteSession: (sessionId: string) => void;
  setCurrentSession: (session: InterviewSession | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearSessions: () => void;
  getSessionsByRole: (role: string) => InterviewSession[];
}

export const useInterviewStore = create<InterviewState>()(
  persist(
    (set, get) => ({
      sessions: [],
      currentSession: null,
      loading: false,
      error: null,

      addSession: (session) =>
        set((state) => ({
          sessions: [...state.sessions, session],
          error: null,
        })),

      updateSession: (sessionId, updates) =>
        set((state) => ({
          sessions: state.sessions.map((session) =>
            session.id === sessionId ? { ...session, ...updates } : session
          ),
          currentSession:
            state.currentSession?.id === sessionId
              ? { ...state.currentSession, ...updates }
              : state.currentSession,
        })),

      deleteSession: (sessionId) =>
        set((state) => ({
          sessions: state.sessions.filter((session) => session.id !== sessionId),
          currentSession:
            state.currentSession?.id === sessionId ? null : state.currentSession,
        })),

      setCurrentSession: (session) => set({ currentSession: session }),

      setLoading: (loading) => set({ loading }),

      setError: (error) => set({ error, loading: false }),

      clearSessions: () => set({ sessions: [], currentSession: null, error: null }),

      getSessionsByRole: (role) => {
        const state = get();
        return state.sessions.filter((session) => session.role === role);
      },
    }),
    {
      name: 'launchpad-interview',
      storage: createJSONStorage(() => localStorage),
      // Don't persist currentSession as it's temporary
      partialize: (state) => ({
        sessions: state.sessions,
      }),
    }
  )
);
