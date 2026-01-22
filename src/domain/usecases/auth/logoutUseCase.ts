import { AuthRepository } from '../../../data/repositories';

const authRepository = new AuthRepository();

export const logoutUseCase = async (): Promise<void> => {
  try {
    await authRepository.removeUser();
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
};
