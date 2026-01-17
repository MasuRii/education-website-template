import { useCallback, useEffect, useState } from 'react';

/**
 * Generic hook for data fetching with loading and error states.
 *
 * @param fetchFn - Function that returns a promise with the data.
 * @param dependencies - Array of dependencies to trigger a re-fetch.
 * @param initialData - Optional initial data.
 * @returns Object containing data, loading state, error state, and refetch function.
 */
export const useFetch = <T>(
  fetchFn: () => Promise<T>,
  dependencies: unknown[] = [],
  initialData: T | null = null
) => {
  const [data, setData] = useState<T | null>(initialData);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const execute = useCallback(async (isMounted: boolean) => {
    try {
      setLoading(true);
      const result = await fetchFn();
      if (isMounted) {
        setData(result);
        setError(null);
      }
    } catch (err) {
      if (isMounted) {
        setError(err instanceof Error ? err : new Error('An error occurred while fetching data'));
      }
    } finally {
      if (isMounted) {
        setLoading(false);
      }
    }
  }, [fetchFn]);

  useEffect(() => {
    let isMounted = true;
    execute(isMounted);
    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  const refetch = useCallback(() => {
    execute(true);
  }, [execute]);

  return { data, loading, error, refetch };
};
