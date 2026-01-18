import { useAuthStore } from '../../../data/stores';

export const logoutUseCase = async (): Promise<void> => {
  const { logout } = useAuthStore.getState();

  try {
    logout();
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
};
