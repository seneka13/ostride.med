import type { IAuthRepository } from '../../domain/repositories';
import type { AuthUser } from '../../domain/models';
import { AUTH_STORAGE_KEY, storage } from '../storage/storage';

export class AuthRepository implements IAuthRepository {
  async getCurrentUser(): Promise<AuthUser | null> {
    try {
      const stored = storage.getString(AUTH_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          ...parsed,
          profile: parsed.profile,
        };
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error('Failed to load auth from storage:', errorMessage);
    }
    return null;
  }

  async saveUser(user: AuthUser): Promise<void> {
    try {
      storage.set(AUTH_STORAGE_KEY, JSON.stringify(user));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error('Failed to save auth to storage:', errorMessage);
      throw new Error(`Authentication storage error: ${errorMessage}`);
    }
  }

  async removeUser(): Promise<void> {
    try {
      storage.remove(AUTH_STORAGE_KEY);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error('Failed to remove auth from storage:', errorMessage);
      throw new Error(`Authentication storage error: ${errorMessage}`);
    }
  }
}
