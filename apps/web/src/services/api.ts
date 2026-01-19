import axios from 'axios';

import { handleApiError } from '../utils/errors';

const BASE_URL = import.meta.env.BASE_URL || '/';
const DATA_URL = `${BASE_URL.endsWith('/') ? BASE_URL : BASE_URL + '/'}data/`;

/**
 * Base axios instance for fetching static JSON data.
 * Configured with the correct base URL for GitHub Pages compatibility.
 */
const api = axios.create({
  baseURL: DATA_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Global error interceptor for API requests.
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError = handleApiError(error);
    console.error(
      `API Error [${apiError.status || 'unknown'}]:`,
      apiError.message
    );
    return Promise.reject(apiError);
  }
);

/**
 * Cache for storing in-flight and completed requests to avoid redundant network calls.
 * Stores promises to handle concurrent requests for the same resource gracefully.
 */
const requestCache = new Map<string, Promise<unknown>>();

/**
 * Fetches data from a given URL with internal request caching.
 * If a request for the same URL is already in progress, it returns the existing promise.
 * If the request has already completed, it returns the cached data.
 *
 * @param url - The relative URL to fetch.
 * @returns A promise that resolves to the response data.
 */
export const fetchWithCache = async <T>(url: string): Promise<T> => {
  // Simulate network delay for demo purposes (Phase 4.4.2)
  // Only apply in development mode to make loading states visible
  if (import.meta.env.DEV) {
    await new Promise((resolve) => setTimeout(resolve, 600));
  }

  const cachedPromise = requestCache.get(url);

  if (cachedPromise) {
    return cachedPromise as Promise<T>;
  }

  const promise = api.get<T>(url).then((response) => response.data);
  requestCache.set(url, promise);

  // Clear from cache on failure to allow subsequent retries
  promise.catch(() => {
    requestCache.delete(url);
  });

  return promise;
};

export default api;
