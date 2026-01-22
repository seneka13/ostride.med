import { PatientRepository, DoctorRepository } from '../../../data/repositories';
import type { Doctor, Patient } from '../../models';

const patientRepository = new PatientRepository();
const doctorRepository = new DoctorRepository();

export const getDoctorPatientsUseCase = async (doctorId: string): Promise<Patient[]> => {
  return patientRepository.getByDoctorId(doctorId);
};

export const getPatientByIdUseCase = async (patientId: string): Promise<Patient | undefined> => {
  return patientRepository.getById(patientId);
};

export const getDoctorByIdUseCase = async (doctorId: string): Promise<Doctor | undefined> => {
  return doctorRepository.getById(doctorId);
};
