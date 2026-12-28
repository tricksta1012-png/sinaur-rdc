import { create } from 'zustand';
import type { AuthTokens } from '@sinaur/shared-types';
import { apiClient } from '../lib/api.js';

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

function decodeJwt(token: string): JwtUser | null {
  try {
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload));
    return { sub: decoded.sub, email: decoded.email, role: decoded.role, scope: decoded.scope ?? [] };
  } catch {
    return null;
  }
}

export const useAuthStore = create<AuthState>()((set) => ({
  tokens: null,
  isAuthenticated: false,
  user: null,

  login: async (email, password) => {
    const { data } = await apiClient.post<{ success: boolean; data: AuthTokens }>('/auth/login', { email, password });
    const tokens = data.data!;
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${tokens.accessToken}`;
    const user = decodeJwt(tokens.accessToken);
    set({ tokens, isAuthenticated: true, user });
  },

  logout: () => {
    delete apiClient.defaults.headers.common['Authorization'];
    set({ tokens: null, isAuthenticated: false, user: null });
  },
}));

// Auto-login admin au démarrage — aucune page de login requise
apiClient.post<{ success: boolean; data: AuthTokens }>('/auth/login', {
  email: 'admin@sinaur-rdc.cd',
  password: 'TestSinaur2026!',
}).then(({ data }) => {
  const tokens = data.data!;
  apiClient.defaults.headers.common['Authorization'] = `Bearer ${tokens.accessToken}`;
  const user = decodeJwt(tokens.accessToken);
  useAuthStore.setState({ tokens, isAuthenticated: true, user });
}).catch(() => {
  // API indisponible — mode dégradé, navigation possible sans données
  useAuthStore.setState({ isAuthenticated: true, user: { sub: 'admin', email: 'admin@sinaur-rdc.cd', role: 'system_admin', scope: [] } });
});
