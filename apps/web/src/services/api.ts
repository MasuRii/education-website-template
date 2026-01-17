import axios from 'axios';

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
    const message = axios.isAxiosError(error)
      ? error.response?.data?.message || error.message
      : 'An unexpected error occurred';
    
    console.error('API Error:', message);
    return Promise.reject(new Error(message));
  }
);

export default api;
