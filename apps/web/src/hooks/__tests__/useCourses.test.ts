import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import * as courseService from '../../services/courseService';
import { useCourses } from '../useCourses';

vi.mock('../../services/courseService', () => ({
  fetchCourses: vi.fn(),
}));

describe('useCourses', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with loading true and empty courses', () => {
    vi.mocked(courseService.fetchCourses).mockReturnValue(
      new Promise(() => {})
    );
    const { result } = renderHook(() => useCourses());

    expect(result.current.loading).toBe(true);
    expect(result.current.courses).toEqual([]);
    expect(result.current.error).toBe(null);
  });

  it('should fetch courses successfully', async () => {
    const mockCourses = [
      { id: '1', title: 'Course 1' },
      { id: '2', title: 'Course 2' },
    ];
    vi.mocked(courseService.fetchCourses).mockResolvedValue(mockCourses as any);

    const { result } = renderHook(() => useCourses());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.courses).toEqual(mockCourses);
    expect(result.current.error).toBe(null);
    expect(courseService.fetchCourses).toHaveBeenCalledTimes(1);
  });

  it('should handle fetch error', async () => {
    const mockError = new Error('Failed to fetch');
    vi.mocked(courseService.fetchCourses).mockRejectedValue(mockError);

    const { result } = renderHook(() => useCourses());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.courses).toEqual([]);
    expect(result.current.error).toBe(mockError);
  });

  it('should handle non-Error fetch error', async () => {
    vi.mocked(courseService.fetchCourses).mockRejectedValue('String error');

    const { result } = renderHook(() => useCourses());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBeInstanceOf(Error);
    expect(result.current.error?.message).toBe('Failed to fetch courses');
  });

  it('should not update state if unmounted', async () => {
    let resolve: (value: any[]) => void = () => {};
    vi.mocked(courseService.fetchCourses).mockReturnValue(
      new Promise((res) => {
        resolve = res;
      })
    );

    const { unmount, result } = renderHook(() => useCourses());

    unmount();
    resolve([{ id: '1', title: 'Course 1' }]);

    // Wait a bit to ensure any potential state updates would have happened
    await new Promise((res) => setTimeout(res, 10));

    // result.current would still be the initial state because it didn't update
    expect(result.current.loading).toBe(true);
    expect(result.current.courses).toEqual([]);
  });
});
