export type SessionStatus = 'scheduled' | 'completed' | 'cancelled' | 'in-progress';

export interface Session {
  id: string;
  patientId: string;
  doctorId: string;
  dateTime: Date;
  duration: number;
  location: string;
  status: SessionStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type CreateSessionInput = Omit<Session, 'id' | 'createdAt' | 'updatedAt' | 'status'>;
