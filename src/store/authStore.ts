import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';

export type UserRole = 'operator' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  login: (email: string, password: string, deviceId: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
  setToken: (token: string, refreshToken: string) => void;
  clearError: () => void;
  hasPermission: (permission: string) => boolean;
  refreshAccessToken: () => Promise<void>;
}

const DEV_BYPASS_AUTH = __DEV__;
const DEV_USER: User = {
  id: 'dev-user',
  email: 'dev@local',
  name: 'Dev Admin',
  role: 'admin',
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: DEV_BYPASS_AUTH ? DEV_USER : null,
      token: DEV_BYPASS_AUTH ? 'dev-token' : null,
      refreshToken: DEV_BYPASS_AUTH ? 'dev-refresh-token' : null,
      isAuthenticated: DEV_BYPASS_AUTH,
      isLoading: false,
      error: null,

      login: async (email: string, password: string, deviceId: string) => {
        if (DEV_BYPASS_AUTH) {
          set({
            user: DEV_USER,
            token: 'dev-token',
            refreshToken: 'dev-refresh-token',
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          return;
        }

        set({ isLoading: true, error: null });
        try {
          const response = await fetch(
            'http://localhost:3000/api/v1/auth/login',
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                operator_id: email,
                password,
                device_id: deviceId,
              }),
            },
          );

          if (!response.ok) {
            throw new Error('Login failed');
          }

          const data = await response.json();

          // Store tokens securely
          await Keychain.setGenericPassword('photobooth_token', data.token, {
            service: 'photobooth.auth',
          });
          await Keychain.setGenericPassword(
            'photobooth_refresh_token',
            data.refresh_token,
            { service: 'photobooth.auth.refresh' },
          );

          set({
            user: data.operator,
            token: data.token,
            refreshToken: data.refresh_token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : 'Login failed';
          set({
            error: errorMessage,
            isLoading: false,
          });
          throw error;
        }
      },

      logout: async () => {
        if (DEV_BYPASS_AUTH) {
          set({
            user: DEV_USER,
            token: 'dev-token',
            refreshToken: 'dev-refresh-token',
            isAuthenticated: true,
            error: null,
          });
          return;
        }

        try {
          await Keychain.resetGenericPassword({ service: 'photobooth.auth' });
          await Keychain.resetGenericPassword({
            service: 'photobooth.auth.refresh',
          });
        } catch (error) {
          console.error('Failed to clear keychain:', error);
        }

        set({
          user: null,
          token: null,
          refreshToken: null,
          isAuthenticated: false,
          error: null,
        });
      },

      setUser: (user: User | null) => {
        if (DEV_BYPASS_AUTH && !user) {
          set({ user: DEV_USER, isAuthenticated: true });
          return;
        }

        set({ user, isAuthenticated: !!user });
      },

      setToken: (token: string, refreshToken: string) => {
        set({ token, refreshToken });
      },

      clearError: () => {
        set({ error: null });
      },

      hasPermission: (permission: string): boolean => {
        if (DEV_BYPASS_AUTH) return true;

        const { user } = get();
        if (!user) return false;

        const adminPermissions = [
          'view_analytics',
          'manage_printers',
          'manage_ink_levels',
          'manage_templates',
          'view_all_transactions',
        ];

        const operatorPermissions = [
          'take_photos',
          'create_collage',
          'print_collage',
          'view_own_transactions',
        ];

        if (user.role === 'admin') {
          return adminPermissions.includes(permission);
        } else {
          return operatorPermissions.includes(permission);
        }
      },

      refreshAccessToken: async () => {
        if (DEV_BYPASS_AUTH) return;

        try {
          const { refreshToken } = get();
          if (!refreshToken) {
            throw new Error('No refresh token available');
          }

          const response = await fetch(
            'http://localhost:3000/api/v1/auth/refresh',
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ refresh_token: refreshToken }),
            },
          );

          if (!response.ok) {
            throw new Error('Token refresh failed');
          }

          const data = await response.json();

          await Keychain.setGenericPassword('photobooth_token', data.token, {
            service: 'photobooth.auth',
          });

          set({
            token: data.token,
            isAuthenticated: true,
          });
        } catch (error) {
          // Clear auth on refresh failure
          set({
            user: null,
            token: null,
            refreshToken: null,
            isAuthenticated: false,
          });
          throw error;
        }
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
