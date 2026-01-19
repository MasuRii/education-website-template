import { useCallback, useState } from 'react';

import { User, UserRole } from '../types/user';
import { useLocalStorage } from './useLocalStorage';

/**
 * Custom hook for managing mock authentication.
 * Provides user state, login, logout, and registration functions.
 * Persists user session in localStorage.
 */
export const useAuth = () => {
  const [user, setUser] = useLocalStorage<User | null>('auth_user', null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Mocks a login operation.
   * @param email - The user's email.
   * @param _password - The user's password (unused in mock).
   */
  const login = useCallback(
    async (email: string, _password?: string) => {
      setIsLoading(true);
      setError(null);
      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Create mock user based on email
        const mockUser: User = {
          id: 'user-1',
          email,
          name: email.split('@')[0] || 'User',
          avatar: `https://ui-avatars.com/api/?name=${email}&background=random`,
          role: 'student',
          enrolledCourses: [],
          completedCourses: [],
          createdAt: new Date().toISOString(),
        };

        setUser(mockUser);
      } catch (err) {
        setError('Login failed. Please try again.');
        console.error('Mock login error:', err);
      } finally {
        setIsLoading(false);
      }
    },
    [setUser]
  );

  /**
   * Mocks a registration operation.
   * @param email - The user's email.
   * @param name - The user's name.
   * @param _password - The user's password (unused in mock).
   * @param role - The user's role.
   */
  const register = useCallback(
    async (
      email: string,
      name: string,
      _password?: string,
      role: UserRole = 'student'
    ) => {
      setIsLoading(true);
      setError(null);
      try {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const mockUser: User = {
          id: `user-${Math.random().toString(36).substring(2, 9)}`,
          email,
          name,
          avatar: `https://ui-avatars.com/api/?name=${name}&background=random`,
          role,
          enrolledCourses: [],
          completedCourses: [],
          createdAt: new Date().toISOString(),
        };

        setUser(mockUser);
      } catch (err) {
        setError('Registration failed. Please try again.');
        console.error('Mock registration error:', err);
      } finally {
        setIsLoading(false);
      }
    },
    [setUser]
  );

  /**
   * Logs out the current user by clearing the session.
   */
  const logout = useCallback(() => {
    setUser(null);
  }, [setUser]);

  return {
    user,
    isLoading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };
};
