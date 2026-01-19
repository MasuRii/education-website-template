import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useUserStore } from '../../store/useUserStore';
import { useAuth } from '../useAuth';
import * as useLocalStorageModule from '../useLocalStorage';

describe('useAuth', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useUserStore.setState({
      user: null,
      isAuthenticated: false,
      enrolledCourses: [],
      completedCourses: [],
    });
    vi.useFakeTimers();
  });

  afterEach(() => {
    window.localStorage.clear();
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it('should initialize with no user and not authenticated', () => {
    const { result } = renderHook(() => useAuth());

    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('should handle login successfully', async () => {
    const { result } = renderHook(() => useAuth());
    const email = 'test@example.com';

    let loginPromise: Promise<void>;
    act(() => {
      loginPromise = result.current.login(email, 'password123');
    });

    // Check loading state
    expect(result.current.isLoading).toBe(true);

    // Fast-forward timers
    await act(async () => {
      vi.runAllTimers();
      await loginPromise!;
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.user).not.toBeNull();
    expect(result.current.user?.email).toBe(email);
    expect(result.current.user?.name).toBe('test');
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.error).toBeNull();

    // Check localStorage persistence
    expect(window.localStorage.getItem('auth_user')).toContain(email);
  });

  it('should handle registration successfully', async () => {
    const { result } = renderHook(() => useAuth());
    const email = 'newuser@example.com';
    const name = 'New User';

    let registerPromise: Promise<void>;
    act(() => {
      registerPromise = result.current.register(
        email,
        name,
        'password123',
        'student'
      );
    });

    // Check loading state
    expect(result.current.isLoading).toBe(true);

    // Fast-forward timers
    await act(async () => {
      vi.runAllTimers();
      await registerPromise!;
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.user).not.toBeNull();
    expect(result.current.user?.email).toBe(email);
    expect(result.current.user?.name).toBe(name);
    expect(result.current.user?.role).toBe('student');
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.error).toBeNull();

    // Check localStorage persistence
    expect(window.localStorage.getItem('auth_user')).toContain(email);
  });

  it('should handle logout', async () => {
    const { result } = renderHook(() => useAuth());
    const email = 'test@example.com';

    // Login first
    let loginPromise: Promise<void>;
    act(() => {
      loginPromise = result.current.login(email, 'password123');
    });

    await act(async () => {
      vi.runAllTimers();
      await loginPromise!;
    });

    expect(result.current.isAuthenticated).toBe(true);

    // Logout
    act(() => {
      result.current.logout();
    });

    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
    // useLocalStorage stores null as "null" string
    expect(window.localStorage.getItem('auth_user')).toBe('null');
  });

  it('should initialize with user from localStorage', () => {
    const mockUser = {
      id: 'user-1',
      email: 'saved@example.com',
      name: 'Saved',
      avatar: 'avatar-url',
      role: 'student' as const,
      enrolledCourses: [],
      completedCourses: [],
      createdAt: new Date().toISOString(),
    };
    window.localStorage.setItem('auth_user', JSON.stringify(mockUser));

    const { result } = renderHook(() => useAuth());

    expect(result.current.user).toEqual(mockUser);
    expect(result.current.isAuthenticated).toBe(true);
  });

  it('should handle errors during login', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    // Mock useLocalStorage to throw when calling the setter
    const useLocalStorageSpy = vi
      .spyOn(useLocalStorageModule, 'useLocalStorage')
      .mockReturnValue([
        null,
        () => {
          throw new Error('Forced failure');
        },
      ]);

    const { result } = renderHook(() => useAuth());

    let loginPromise: Promise<void>;
    act(() => {
      loginPromise = result.current.login('error@example.com', 'password');
    });

    await act(async () => {
      vi.runAllTimers();
      await loginPromise!;
    });

    expect(result.current.error).toBe('Login failed. Please try again.');
    expect(consoleSpy).toHaveBeenCalled();

    consoleSpy.mockRestore();
    useLocalStorageSpy.mockRestore();
  });

  it('should handle errors during registration', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    // Mock useLocalStorage to throw when calling the setter
    const useLocalStorageSpy = vi
      .spyOn(useLocalStorageModule, 'useLocalStorage')
      .mockReturnValue([
        null,
        () => {
          throw new Error('Forced failure');
        },
      ]);

    const { result } = renderHook(() => useAuth());

    let registerPromise: Promise<void>;
    act(() => {
      registerPromise = result.current.register('error@example.com', 'Error');
    });

    await act(async () => {
      vi.runAllTimers();
      await registerPromise!;
    });

    expect(result.current.error).toBe('Registration failed. Please try again.');
    expect(consoleSpy).toHaveBeenCalled();

    consoleSpy.mockRestore();
    useLocalStorageSpy.mockRestore();
  });
});
