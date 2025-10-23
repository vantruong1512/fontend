import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';

interface Toast {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

interface UIState {
  theme: 'dark' | 'light';
  toasts: Toast[];
  toggleTheme: () => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

interface AppState extends AuthState, UIState {}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth state
      token: null,
      user: null,
      isAuthenticated: false,
      login: (token: string, user: User) =>
        set({
          token,
          user,
          isAuthenticated: true,
        }),
      logout: () =>
        set({
          token: null,
          user: null,
          isAuthenticated: false,
        }),

      // UI state
      theme: 'dark',
      toasts: [],
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'dark' ? 'light' : 'dark',
        })),
      addToast: (toast: Omit<Toast, 'id'>) => {
        const id = Date.now().toString();
        set((state) => ({
          toasts: [...state.toasts, { ...toast, id }],
        }));
        // Auto remove toast after 5 seconds
        setTimeout(() => {
          get().removeToast(id);
        }, 5000);
      },
      removeToast: (id: string) =>
        set((state) => ({
          toasts: state.toasts.filter((toast) => toast.id !== id),
        })),
    }),
    {
      name: 'ecinema-store',
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        theme: state.theme,
      }),
    }
  )
);

// Convenience hooks
export const useAuth = () => {
  const { token, user, isAuthenticated, login, logout } = useAppStore();
  return { token, user, isAuthenticated, login, logout };
};

export const useUI = () => {
  const { theme, toasts, toggleTheme, addToast, removeToast } = useAppStore();
  return { theme, toasts, toggleTheme, addToast, removeToast };
};