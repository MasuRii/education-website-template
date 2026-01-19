import { useCallback, useEffect, useState } from 'react';

import { useToast } from '../context/ToastContext';

/**
 * Generic hook for data fetching with loading and error states.
 *
 * @param fetchFn - Function that returns a promise with the data.
 * @param dependencies - Array of dependencies to trigger a re-fetch.
 * @param initialData - Optional initial data.
 * @param errorMessage - Optional error message to use if fetch fails with a non-Error.
 * @param skip - If true, the fetch will not be executed automatically.
 * @param showToastOnError - If true, a toast will be shown when an error occurs.
 * @returns Object containing data, loading state, error state, and refetch function.
 */
export const useFetch = <T>(
  fetchFn: () => Promise<T>,
  dependencies: unknown[] = [],
  initialData: T | null = null,
  errorMessage: string = 'An error occurred while fetching data',
  skip: boolean = false,
  showToastOnError: boolean = false
) => {
  const [data, setData] = useState<T | null>(initialData);
  const [loading, setLoading] = useState<boolean>(!skip);
  const [error, setError] = useState<Error | null>(null);
  const { addToast } = useToast();

  const execute = useCallback(
    async (isMounted: boolean) => {
      try {
        setLoading(true);
        const result = await fetchFn();
        if (isMounted) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        const errorObject =
          err instanceof Error ? err : new Error(errorMessage);
        if (isMounted) {
          setError(errorObject);
        }
        if (showToastOnError) {
          addToast(errorObject.message, 'error');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    },
    [fetchFn, errorMessage, showToastOnError, addToast]
  );

  useEffect(() => {
    let isMounted = true;
    if (!skip) {
      execute(isMounted);
    } else {
      setLoading(false);
    }
    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...dependencies, skip]);

  const refetch = useCallback(() => {
    execute(true);
  }, [execute]);

  return { data, loading, error, refetch };
};
