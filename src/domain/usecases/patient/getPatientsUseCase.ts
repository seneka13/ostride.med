import { usePatientStore } from '../../../data/stores';
import type { Doctor, Patient } from '../../models';

export const getDoctorPatientsUseCase = (doctorId: string): Patient[] => {
  const { getPatientsByDoctor } = usePatientStore.getState();
  return getPatientsByDoctor(doctorId);
};

export const getPatientByIdUseCase = (patientId: string): Patient | undefined => {
  const { getPatientById } = usePatientStore.getState();
  return getPatientById(patientId);
};

export const getDoctorByIdUseCase = (doctorId: string): Doctor | undefined => {
  const { getDoctorById } = usePatientStore.getState();
  return getDoctorById(doctorId);
};
