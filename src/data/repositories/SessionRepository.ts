import type { ISessionRepository } from '../../domain/repositories';
import type { Session } from '../../domain/models';
import { SESSIONS_STORAGE_KEY, storage } from '../storage/storage';

export class SessionRepository implements ISessionRepository {
  private parseStoredSessions(data: string): Session[] {
    const parsed = JSON.parse(data);
    return parsed.map((session: any) => ({
      ...session,
      dateTime: new Date(session.dateTime),
      createdAt: new Date(session.createdAt),
      updatedAt: new Date(session.updatedAt),
    }));
  }

  async getAll(): Promise<Session[]> {
    try {
      const stored = storage.getString(SESSIONS_STORAGE_KEY);
      return stored ? this.parseStoredSessions(stored) : [];
    } catch (error) {
      console.error('Failed to load sessions from storage:', error);
      return [];
    }
  }

  async getById(id: string): Promise<Session | undefined> {
    const sessions = await this.getAll();
    return sessions.find(s => s.id === id);
  }

  async getByPatientId(patientId: string): Promise<Session[]> {
    const sessions = await this.getAll();
    return sessions.filter(s => s.patientId === patientId);
  }

  async getByDoctorId(doctorId: string): Promise<Session[]> {
    const sessions = await this.getAll();
    return sessions.filter(s => s.doctorId === doctorId);
  }

  async save(sessions: Session[]): Promise<void> {
    try {
      storage.set(SESSIONS_STORAGE_KEY, JSON.stringify(sessions));
    } catch (error) {
      console.error('Failed to save sessions to storage:', error);
      throw error;
    }
  }

  async create(session: Session): Promise<Session> {
    const sessions = await this.getAll();
    sessions.push(session);
    await this.save(sessions);
    return session;
  }

  async update(session: Session): Promise<Session> {
    const sessions = await this.getAll();
    const index = sessions.findIndex(s => s.id === session.id);
    if (index === -1) {
      throw new Error(`Session with id ${session.id} not found`);
    }
    sessions[index] = session;
    await this.save(sessions);
    return session;
  }

  async delete(id: string): Promise<void> {
    const sessions = await this.getAll();
    const filtered = sessions.filter(s => s.id !== id);
    await this.save(filtered);
  }
}
