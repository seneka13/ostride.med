import { create } from 'zustand';
import type { Doctor, Patient } from '../../domain/models';
import { DOCTORS_STORAGE_KEY, PATIENTS_STORAGE_KEY, storage } from '../storage/storage';

interface PatientState {
  patients: Patient[];
  doctors: Doctor[];
  isLoading: boolean;
  setPatients: (patients: Patient[]) => void;
  setDoctors: (doctors: Doctor[]) => void;
  initializePatients: (mockPatients: Patient[]) => void;
  initializeDoctors: (mockDoctors: Doctor[]) => void;
  getPatientById: (id: string) => Patient | undefined;
  getDoctorById: (id: string) => Doctor | undefined;
  getPatientsByDoctor: (doctorId: string) => Patient[];
}

const loadPatientsFromStorage = (): Patient[] => {
  try {
    const stored = storage.getString(PATIENTS_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((patient: any) => ({
        ...patient,
        dateOfBirth: patient.dateOfBirth ? new Date(patient.dateOfBirth) : undefined,
        createdAt: new Date(patient.createdAt),
        updatedAt: new Date(patient.updatedAt),
      }));
    }
  } catch (error) {
    console.error('Failed to load patients from storage:', error);
  }
  return [];
};

const loadDoctorsFromStorage = (): Doctor[] => {
  try {
    const stored = storage.getString(DOCTORS_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((doctor: any) => ({
        ...doctor,
        createdAt: new Date(doctor.createdAt),
        updatedAt: new Date(doctor.updatedAt),
      }));
    }
  } catch (error) {
    console.error('Failed to load doctors from storage:', error);
  }
  return [];
};

const savePatientsToStorage = (patients: Patient[]): void => {
  try {
    storage.set(PATIENTS_STORAGE_KEY, JSON.stringify(patients));
  } catch (error) {
    console.error('Failed to save patients to storage:', error);
  }
};

const saveDoctorsToStorage = (doctors: Doctor[]): void => {
  try {
    storage.set(DOCTORS_STORAGE_KEY, JSON.stringify(doctors));
  } catch (error) {
    console.error('Failed to save doctors to storage:', error);
  }
};

const hasPatientsInStorage = (): boolean => {
  return storage.contains(PATIENTS_STORAGE_KEY);
};

const hasDoctorsInStorage = (): boolean => {
  return storage.contains(DOCTORS_STORAGE_KEY);
};

export const usePatientStore = create<PatientState>((set, get) => ({
  patients: loadPatientsFromStorage(),
  doctors: loadDoctorsFromStorage(),
  isLoading: false,

  initializePatients: (mockPatients: Patient[]) => {
    if (!hasPatientsInStorage()) {
      savePatientsToStorage(mockPatients);
      set({ patients: mockPatients, isLoading: false });
    } else {
      const storedPatients = loadPatientsFromStorage();
      set({ patients: storedPatients, isLoading: false });
    }
  },

  initializeDoctors: (mockDoctors: Doctor[]) => {
    if (!hasDoctorsInStorage()) {
      saveDoctorsToStorage(mockDoctors);
      set({ doctors: mockDoctors, isLoading: false });
    } else {
      const storedDoctors = loadDoctorsFromStorage();
      set({ doctors: storedDoctors, isLoading: false });
    }
  },

  setPatients: (patients: Patient[]) => {
    savePatientsToStorage(patients);
    set({ patients });
  },

  setDoctors: (doctors: Doctor[]) => {
    saveDoctorsToStorage(doctors);
    set({ doctors });
  },

  getPatientById: (id: string) => {
    return get().patients.find((patient) => patient.id === id);
  },

  getDoctorById: (id: string) => {
    return get().doctors.find((doctor) => doctor.id === id);
  },

  getPatientsByDoctor: (doctorId: string) => {
    return get().patients.filter((patient) => patient.doctorId === doctorId);
  },
}));
