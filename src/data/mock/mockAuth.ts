import type { AuthUser, LoginCredentials } from '../../domain/models';
import { loadDoctors, loadPatients } from './mockData';
import userRolesData from './user-roles.json';

type UserRoleMap = {
  [email: string]: {
    role: 'doctor' | 'patient';
    profileId: string;
  };
};

const userRoles = userRolesData as UserRoleMap;

const MOCK_CREDENTIALS: { [email: string]: string } = {
  'doctor@test.com': 'password',
  'michael.chen@clinic.com': 'password',
  'emily.martinez@clinic.com': 'password',
  'patient@test.com': 'password',
  'emma.wilson@email.com': 'password',
  'robert.davis@email.com': 'password',
  'maria.garcia@email.com': 'password',
  'james.brown@email.com': 'password',
  'sophia.lee@email.com': 'password',
  'oliver.taylor@email.com': 'password',
};

const getUserRoleAndProfile = (email: string): AuthUser | null => {
  const roleInfo = userRoles[email];
  if (!roleInfo) {
    return null;
  }

  if (roleInfo.role === 'doctor') {
    const doctors = loadDoctors();
    const doctor = doctors.find((d) => d.id === roleInfo.profileId);
    if (!doctor) {
      return null;
    }
    return {
      id: doctor.id,
      email: doctor.email,
      role: 'doctor',
      profile: doctor,
    };
  } else {
    const patients = loadPatients();
    const patient = patients.find((p) => p.id === roleInfo.profileId);
    if (!patient) {
      return null;
    }
    return {
      id: patient.id,
      email: patient.email,
      role: 'patient',
      profile: patient,
    };
  }
};

export const mockLogin = async (credentials: LoginCredentials): Promise<AuthUser> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const { email, password } = credentials;

  if (!MOCK_CREDENTIALS[email]) {
    throw new Error('No account found with this email');
  }

  if (MOCK_CREDENTIALS[email] !== password) {
    throw new Error('Incorrect password');
  }

  const authUser = getUserRoleAndProfile(email);
  if (!authUser) {
    throw new Error('User profile not found');
  }

  return authUser;
};

export const getTestCredentials = () => {
  return [
    {
      label: 'Doctor (Dr. Sarah Johnson)',
      email: 'doctor@test.com',
      password: 'password',
    },
    {
      label: 'Patient (John Smith)',
      email: 'patient@test.com',
      password: 'password',
    },
    {
      label: 'Doctor (Dr. Michael Chen)',
      email: 'michael.chen@clinic.com',
      password: 'password',
    },
    {
      label: 'Doctor (Dr. Emily Martinez)',
      email: 'emily.martinez@clinic.com',
      password: 'password',
    },
    {
      label: 'Patient (Emma Wilson)',
      email: 'emma.wilson@email.com',
      password: 'password',
    },
    {
      label: 'Patient (Robert Davis)',
      email: 'robert.davis@email.com',
      password: 'password',
    },
    {
      label: 'Patient (Maria Garcia)',
      email: 'maria.garcia@email.com',
      password: 'password',
    },
    {
      label: 'Patient (James Brown)',
      email: 'james.brown@email.com',
      password: 'password',
    },
  ];
};
