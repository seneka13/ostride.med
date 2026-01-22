import type { AuthUser, LoginCredentials } from '../../models';
import { mockLogin } from '../../../data/mock/mockAuth';
import { AuthRepository } from '../../../data/repositories';

const authRepository = new AuthRepository();

export const loginUseCase = async (credentials: LoginCredentials): Promise<AuthUser> => {
  try {
    const user = await mockLogin(credentials);
    await authRepository.saveUser(user);
    return user;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Login failed';
    console.error('Login error:', errorMessage);
    throw error;
  }
};
