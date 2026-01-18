import type { AuthUser, LoginCredentials } from '../../models';
import { mockLogin } from '../../../data/mock/mockAuth';
import { useAuthStore } from '../../../data/stores';

export const loginUseCase = async (credentials: LoginCredentials): Promise<AuthUser> => {
  const { setLoading, setError, login } = useAuthStore.getState();

  try {
    setLoading(true);
    setError(null);

    const user = await mockLogin(credentials);
    login(user);

    return user;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Login failed';
    setError(errorMessage);
    throw error;
  } finally {
    setLoading(false);
  }
};
