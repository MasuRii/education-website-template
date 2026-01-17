import axios from 'axios';

/**
 * Custom error class for API-related errors.
 */
export class ApiError extends Error {
  public status?: number;
  public code?: string;

  constructor(message: string, status?: number, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;

    // Fix prototype chain for inheritance to work correctly in TS
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

/**
 * Handles API errors by categorizing them and returning a standard ApiError.
 * @param error - The error object from axios or elsewhere.
 * @returns An instance of ApiError.
 */
export const handleApiError = (error: unknown): ApiError => {
  if (error instanceof ApiError) {
    return error;
  }

  let message = 'An unexpected error occurred';
  let status: number | undefined;
  let code: string | undefined;

  if (axios.isAxiosError(error)) {
    status = error.response?.status;
    code = error.code;
    const data = error.response?.data as { message?: string } | undefined;
    message = data?.message || error.message || message;

    if (status === 404) {
      message = 'Resource not found';
    } else if (status === 401) {
      message = 'Unauthorized access';
    } else if (status === 403) {
      message = 'Access forbidden';
    } else if (status && status >= 500) {
      message = 'Server error. Please try again later.';
    }
  } else if (error instanceof Error) {
    message = error.message;
  }

  return new ApiError(message, status, code);
};
