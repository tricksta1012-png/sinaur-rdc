import { create } from 'zustand';
import type { AuthTokens } from '@sinaur/shared-types';

export interface JwtUser {
  sub: string;
  email?: string;
  role: string;
  scope: string[];
}

interface AuthState {
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  user: JwtUser | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const ADMIN_USER: JwtUser = {
  sub: 'admin',
  email: 'admin@sinaur-rdc.cd',
  role: 'system_admin',
  scope: [],
};

export const useAuthStore = create<AuthState>()(() => ({
  tokens: null,
  isAuthenticated: true,
  user: ADMIN_USER,
  login: async () => {},
  logout: () => {},
}));
