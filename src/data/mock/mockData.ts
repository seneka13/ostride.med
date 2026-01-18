import type { Doctor, Patient, Session } from '../../domain/models';
import doctorsData from './doctors.json';
import patientsData from './patients.json';
import sessionsData from './sessions.json';

const parseDoctor = (doctor: any): Doctor => ({
  ...doctor,
  createdAt: new Date(doctor.createdAt),
  updatedAt: new Date(doctor.updatedAt),
});

const parsePatient = (patient: any): Patient => ({
  ...patient,
  dateOfBirth: patient.dateOfBirth ? new Date(patient.dateOfBirth) : undefined,
  createdAt: new Date(patient.createdAt),
  updatedAt: new Date(patient.updatedAt),
});

const parseSession = (session: any): Session => ({
  ...session,
  dateTime: new Date(session.dateTime),
  createdAt: new Date(session.createdAt),
  updatedAt: new Date(session.updatedAt),
});

export const loadDoctors = (): Doctor[] => {
  return doctorsData.map(parseDoctor);
};

export const loadPatients = (): Patient[] => {
  return patientsData.map(parsePatient);
};

export const loadSessions = (): Session[] => {
  return sessionsData.map(parseSession);
};

export const initializeMockData = () => {
  return {
    doctors: loadDoctors(),
    patients: loadPatients(),
    sessions: loadSessions(),
  };
};
