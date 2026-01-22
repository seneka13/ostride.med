import type { AuthUser } from '../models';

export interface IAuthRepository {
  getCurrentUser(): Promise<AuthUser | null>;
  saveUser(user: AuthUser): Promise<void>;
  removeUser(): Promise<void>;
}
