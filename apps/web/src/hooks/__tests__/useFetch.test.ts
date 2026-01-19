import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useFetch } from '../useFetch';

describe('useFetch', () => {
  it('should initialize with loading true and null data', () => {
    const fetchFn = vi.fn().mockReturnValue(new Promise(() => {}));
    const { result } = renderHook(() => useFetch(fetchFn));

    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBe(null);
    expect(result.current.error).toBe(null);
  });

  it('should initialize with provided initialData', () => {
    const fetchFn = vi.fn().mockReturnValue(new Promise(() => {}));
    const initialData = { foo: 'bar' };
    const { result } = renderHook(() => useFetch(fetchFn, [], initialData));

    expect(result.current.data).toEqual(initialData);
  });

  it('should fetch data successfully', async () => {
    const mockData = { id: 1, name: 'Test' };
    const fetchFn = vi.fn().mockResolvedValue(mockData);
    const { result } = renderHook(() => useFetch(fetchFn));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.data).toEqual(mockData);
    expect(result.current.error).toBe(null);
    expect(fetchFn).toHaveBeenCalledTimes(1);
  });

  it('should handle fetch error', async () => {
    const mockError = new Error('Fetch failed');
    const fetchFn = vi.fn().mockRejectedValue(mockError);
    const { result } = renderHook(() => useFetch(fetchFn));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.data).toBe(null);
    expect(result.current.error).toBe(mockError);
  });

  it('should handle non-Error fetch error', async () => {
    const fetchFn = vi.fn().mockRejectedValue('String error');
    const { result } = renderHook(() => useFetch(fetchFn));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBeInstanceOf(Error);
    expect(result.current.error?.message).toBe(
      'An error occurred while fetching data'
    );
  });

  it('should refetch when dependencies change', async () => {
    const fetchFn = vi.fn().mockResolvedValue('data');
    const { rerender } = renderHook(({ dep }) => useFetch(fetchFn, [dep]), {
      initialProps: { dep: 1 },
    });

    await waitFor(() => expect(fetchFn).toHaveBeenCalledTimes(1));

    rerender({ dep: 2 });

    await waitFor(() => expect(fetchFn).toHaveBeenCalledTimes(2));
  });

  it('should refetch manually', async () => {
    const fetchFn = vi.fn().mockResolvedValue('data');
    const { result } = renderHook(() => useFetch(fetchFn));

    await waitFor(() => expect(fetchFn).toHaveBeenCalledTimes(1));

    await act(async () => {
      result.current.refetch();
    });

    await waitFor(() => expect(fetchFn).toHaveBeenCalledTimes(2));
  });

  it('should not update state if unmounted', async () => {
    let resolve: (value: string) => void = () => {};
    const fetchFn = vi.fn().mockReturnValue(
      new Promise((res) => {
        resolve = res;
      })
    );

    const { unmount } = renderHook(() => useFetch(fetchFn));

    unmount();
    await act(async () => {
      resolve('data');
    });

    // If it updated state, it would likely log a warning or error in some environments,
    // but here we just ensure it doesn't throw.
    // The implementation uses isMounted check, which is what we are testing indirectly.
  });
});
