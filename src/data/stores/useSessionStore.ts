import { create } from 'zustand';
import type { Session } from '../../domain/models';

interface SessionState {
  sessions: Session[];
  isLoading: boolean;
  error: string | null;
  setSessions: (sessions: Session[]) => void;
  addSession: (session: Session) => void;
  updateSession: (id: string, updates: Partial<Session>) => void;
  deleteSession: (id: string) => void;
  getSessionsByPatient: (patientId: string) => Session[];
  getSessionsByDoctor: (doctorId: string) => Session[];
  getUpcomingSessions: () => Session[];
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useSessionStore = create<SessionState>((set, get) => ({
  sessions: [],
  isLoading: false,
  error: null,

  setSessions: (sessions: Session[]) => {
    set({ sessions });
  },

  addSession: (session: Session) => {
    const sessions = [...get().sessions, session];
    set({ sessions });
  },

  updateSession: (id: string, updates: Partial<Session>) => {
    const sessions = get().sessions.map((session) =>
      session.id === id ? { ...session, ...updates, updatedAt: new Date() } : session
    );
    set({ sessions });
  },

  deleteSession: (id: string) => {
    const sessions = get().sessions.filter((session) => session.id !== id);
    set({ sessions });
  },

  getSessionsByPatient: (patientId: string) => {
    return get().sessions.filter((session) => session.patientId === patientId);
  },

  getSessionsByDoctor: (doctorId: string) => {
    return get().sessions.filter((session) => session.doctorId === doctorId);
  },

  getUpcomingSessions: () => {
    const now = new Date();
    return get()
      .sessions
      .filter((session) => new Date(session.dateTime) > now && session.status === 'scheduled')
      .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());
  },

  setLoading: (isLoading: boolean) => {
    set({ isLoading });
  },

  setError: (error: string | null) => {
    set({ error });
  },
}));
