import { create } from 'zustand';
import type { Session } from '../../domain/models';
import { SESSIONS_STORAGE_KEY, storage } from '../storage/storage';

interface SessionState {
  sessions: Session[];
  setSessions: (sessions: Session[]) => void;
  initializeSessions: (mockSessions: Session[]) => void;
  addSession: (session: Session) => void;
  getSessionsByPatient: (patientId: string) => Session[];
  getSessionsByDoctor: (doctorId: string) => Session[];
}

const loadSessionsFromStorage = (): Session[] => {
  try {
    const stored = storage.getString(SESSIONS_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((session: any) => ({
        ...session,
        dateTime: new Date(session.dateTime),
        createdAt: new Date(session.createdAt),
        updatedAt: new Date(session.updatedAt),
      }));
    }
  } catch (error) {
    console.error('Failed to load sessions from storage:', error);
  }
  return [];
};

const saveSessionsToStorage = (sessions: Session[]) => {
  try {
    storage.set(SESSIONS_STORAGE_KEY, JSON.stringify(sessions));
  } catch (error) {
    console.error('Failed to save sessions to storage:', error);
  }
};

const hasSessionsInStorage = (): boolean => {
  return storage.contains(SESSIONS_STORAGE_KEY);
};

export const useSessionStore = create<SessionState>((set, get) => ({
  sessions: loadSessionsFromStorage(),

  initializeSessions: (mockSessions: Session[]) => {
    if (!hasSessionsInStorage()) {
      saveSessionsToStorage(mockSessions);
      set({ sessions: mockSessions });
    } else {
      const storedSessions = loadSessionsFromStorage();
      set({ sessions: storedSessions });
    }
  },

  setSessions: (sessions: Session[]) => {
    saveSessionsToStorage(sessions);
    set({ sessions });
  },

  addSession: (session: Session) => {
    const sessions = [...get().sessions, session];
    saveSessionsToStorage(sessions);
    set({ sessions });
  },

  getSessionsByPatient: (patientId: string) => {
    return get().sessions.filter((session) => session.patientId === patientId);
  },

  getSessionsByDoctor: (doctorId: string) => {
    return get().sessions.filter((session) => session.doctorId === doctorId);
  },
}));
