import { create } from 'zustand';
import type { Doctor, Patient } from '../../domain/models';
import { PatientRepository, DoctorRepository } from '../repositories';

interface PatientState {
  patients: Patient[];
  doctors: Doctor[];
  isLoading: boolean;
  setPatients: (patients: Patient[]) => void;
  setDoctors: (doctors: Doctor[]) => void;
  initialize: () => Promise<void>;
  getPatientById: (id: string) => Patient | undefined;
  getDoctorById: (id: string) => Doctor | undefined;
  getPatientsByDoctor: (doctorId: string) => Patient[];
}

const patientRepository = new PatientRepository();
const doctorRepository = new DoctorRepository();

export const usePatientStore = create<PatientState>((set, get) => ({
  patients: [],
  doctors: [],
  isLoading: false,

  initialize: async () => {
    set({ isLoading: true });
    try {
      const [patients, doctors] = await Promise.all([
        patientRepository.getAll(),
        doctorRepository.getAll(),
      ]);
      set({ patients, doctors, isLoading: false });
    } catch (error) {
      console.error('Failed to initialize patient store:', error);
      set({ isLoading: false });
    }
  },

  setPatients: (patients: Patient[]) => {
    set({ patients });
  },

  setDoctors: (doctors: Doctor[]) => {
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
