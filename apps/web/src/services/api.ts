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
    console.error(`API Error [${apiError.status || 'unknown'}]:`, apiError.message);
    return Promise.reject(apiError);
  }
);

export default api;
