import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { User } from '../types/user';

interface UserState {
  // State
  user: User | null;
  isAuthenticated: boolean;
  enrolledCourses: string[];
  completedCourses: string[];
  isLoading: boolean;
  hasHydrated: boolean;
  error: string | null;

  // Actions
  login: (email: string, password?: string) => Promise<void>;
  loginWithSocial: (provider: 'google' | 'github') => Promise<void>;
  register: (name: string, email: string, password?: string) => Promise<void>;
  logout: () => void;
  enrollInCourse: (courseId: string) => void;
  completeCourse: (courseId: string) => void;
  setLoading: (loading: boolean) => void;
  setHasHydrated: (hasHydrated: boolean) => void;
  setError: (error: string | null) => void;
}

/**
 * Store for managing user-related state, including authentication,
 * enrollment, and profile information.
 */
export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      // Initial State
      user: null,
      isAuthenticated: false,
      enrolledCourses: [],
      completedCourses: [],
      isLoading: false,
      hasHydrated: false,
      error: null,

      // Actions
      login: async (email, _password) => {
        if (get().isLoading) return;
        set({ isLoading: true, error: null });
        try {
          // Simulate network delay
          if (import.meta.env.DEV) {
            await new Promise((resolve) => setTimeout(resolve, 800));
          }

          // Mock login: simulates a successful login
          // In a real application, this would call an API
          const mockUser: User = {
            id: 'mock-user-1',
            email,
            name: email.split('@')[0] ?? 'User',
            avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0] ?? 'User'}&background=random`,
            role: 'student',
            enrolledCourses: get().enrolledCourses,
            completedCourses: get().completedCourses,
            createdAt: new Date().toISOString(),
          };

          set({
            user: mockUser,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : 'Login failed',
            isLoading: false,
          });
        }
      },
      loginWithSocial: async (provider) => {
        if (get().isLoading) return;
        set({ isLoading: true, error: null });
        try {
          // Simulate network delay
          if (import.meta.env.DEV) {
            await new Promise((resolve) => setTimeout(resolve, 1000));
          }

          // Mock social login
          const mockUser: User = {
            id: `social-${provider}-${Math.random().toString(36).substring(2, 11)}`,
            email: `${provider}-user@example.com`,
            name: `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`,
            avatar: `https://ui-avatars.com/api/?name=${provider}&background=random`,
            role: 'student',
            enrolledCourses: [],
            completedCourses: [],
            createdAt: new Date().toISOString(),
          };

          set({
            user: mockUser,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({
            error:
              error instanceof Error
                ? error.message
                : `${provider} login failed`,
            isLoading: false,
          });
        }
      },

      register: async (name, email, _password) => {
        if (get().isLoading) return;
        set({ isLoading: true, error: null });
        try {
          // Simulate network delay
          if (import.meta.env.DEV) {
            await new Promise((resolve) => setTimeout(resolve, 1200));
          }

          // Mock registration: simulates a successful registration
          const mockUser: User = {
            id: `user-${Math.random().toString(36).substring(2, 11)}`,
            email,
            name,
            avatar: `https://ui-avatars.com/api/?name=${name}&background=random`,
            role: 'student',
            enrolledCourses: [],
            completedCourses: [],
            createdAt: new Date().toISOString(),
          };

          set({
            user: mockUser,
            isAuthenticated: true,
            isLoading: false,
            enrolledCourses: [],
            completedCourses: [],
          });
        } catch (error) {
          set({
            error:
              error instanceof Error ? error.message : 'Registration failed',
            isLoading: false,
          });
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          enrolledCourses: [],
          completedCourses: [],
        });
      },

      enrollInCourse: (courseId) => {
        set((state) => {
          if (state.enrolledCourses.includes(courseId)) return state;
          const newEnrolled = [...state.enrolledCourses, courseId];
          return {
            enrolledCourses: newEnrolled,
            user: state.user
              ? { ...state.user, enrolledCourses: newEnrolled }
              : null,
          };
        });
      },

      completeCourse: (courseId) => {
        set((state) => {
          if (state.completedCourses.includes(courseId)) return state;
          const newCompleted = [...state.completedCourses, courseId];
          return {
            completedCourses: newCompleted,
            user: state.user
              ? { ...state.user, completedCourses: newCompleted }
              : null,
          };
        });
      },

      setLoading: (loading) => set({ isLoading: loading }),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      setError: (error) => set({ error }),
    }),
    {
      name: 'education-website-user-storage',
      onRehydrateStorage: (state) => {
        return () => {
          state.setHasHydrated(true);
        };
      },
    }
  )
);

export default useUserStore;
