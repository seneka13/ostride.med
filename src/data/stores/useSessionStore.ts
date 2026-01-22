import { create } from 'zustand';
import type { Session } from '../../domain/models';
import { SessionRepository } from '../repositories';

interface SessionState {
  sessions: Session[];
  setSessions: (sessions: Session[]) => void;
  initialize: () => Promise<void>;
  addSession: (session: Session) => void;
  getSessionsByPatient: (patientId: string) => Session[];
  getSessionsByDoctor: (doctorId: string) => Session[];
}

const sessionRepository = new SessionRepository();

export const useSessionStore = create<SessionState>((set, get) => ({
  sessions: [],

  initialize: async () => {
    try {
      const sessions = await sessionRepository.getAll();
      set({ sessions });
    } catch (error) {
      console.error('Failed to initialize session store:', error);
    }
  },

  setSessions: (sessions: Session[]) => {
    set({ sessions });
  },

  addSession: (session: Session) => {
    const sessions = [...get().sessions, session];
    set({ sessions });
  },

  getSessionsByPatient: (patientId: string) => {
    return get().sessions.filter((session) => session.patientId === patientId);
  },

  getSessionsByDoctor: (doctorId: string) => {
    return get().sessions.filter((session) => session.doctorId === doctorId);
  },
}));
