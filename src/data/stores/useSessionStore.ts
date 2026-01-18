import { create } from 'zustand';
import type { Session } from '../../domain/models';

interface SessionState {
  sessions: Session[];
  setSessions: (sessions: Session[]) => void;
  addSession: (session: Session) => void;
  getSessionsByPatient: (patientId: string) => Session[];
  getSessionsByDoctor: (doctorId: string) => Session[];
}

export const useSessionStore = create<SessionState>((set, get) => ({
  sessions: [],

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
