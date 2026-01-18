import axios from 'axios';
import { describe, expect, it, vi } from 'vitest';

import { ApiError, handleApiError } from '../errors';

describe('errors utility', () => {
  describe('ApiError', () => {
    it('should create an ApiError instance with correct properties', () => {
      const message = 'Test error message';
      const status = 500;
      const code = 'SERVER_ERROR';
      const error = new ApiError(message, status, code);

      expect(error).toBeInstanceOf(ApiError);
      expect(error).toBeInstanceOf(Error);
      expect(error.message).toBe(message);
      expect(error.status).toBe(status);
      expect(error.code).toBe(code);
      expect(error.name).toBe('ApiError');
    });

    it('should have correct prototype chain', () => {
      const error = new ApiError('test');
      expect(Object.getPrototypeOf(error)).toBe(ApiError.prototype);
    });
  });

  describe('handleApiError', () => {
    it('should return the same error if it is already an ApiError', () => {
      const apiError = new ApiError('Already an ApiError');
      const result = handleApiError(apiError);
      expect(result).toBe(apiError);
    });

    it('should handle axios errors with response data', () => {
      const axiosError = {
        isAxiosError: true,
        response: {
          status: 400,
          data: { message: 'Bad request from server' },
        },
        code: 'ERR_BAD_REQUEST',
        message: 'Request failed',
      };

      vi.spyOn(axios, 'isAxiosError').mockReturnValue(true);

      const result = handleApiError(axiosError);
      expect(result.message).toBe('Bad request from server');
      expect(result.status).toBe(400);
      expect(result.code).toBe('ERR_BAD_REQUEST');

      vi.restoreAllMocks();
    });

    it('should handle axios errors without response data', () => {
      const axiosError = {
        isAxiosError: true,
        response: {
          status: 500,
        },
        message: 'Server failed',
      };

      vi.spyOn(axios, 'isAxiosError').mockReturnValue(true);

      const result = handleApiError(axiosError);
      expect(result.message).toBe('Server error. Please try again later.');
      expect(result.status).toBe(500);

      vi.restoreAllMocks();
    });

    it('should handle specific HTTP status codes', () => {
      const statusCodes = [
        { status: 404, expected: 'Resource not found' },
        { status: 401, expected: 'Unauthorized access' },
        { status: 403, expected: 'Access forbidden' },
        { status: 502, expected: 'Server error. Please try again later.' },
      ];

      vi.spyOn(axios, 'isAxiosError').mockReturnValue(true);

      statusCodes.forEach(({ status, expected }) => {
        const error = {
          isAxiosError: true,
          response: { status },
        };
        const result = handleApiError(error);
        expect(result.message).toBe(expected);
        expect(result.status).toBe(status);
      });

      vi.restoreAllMocks();
    });

    it('should handle generic Error objects', () => {
      const genericError = new Error('Generic error message');
      const result = handleApiError(genericError);
      expect(result.message).toBe('Generic error message');
      expect(result).toBeInstanceOf(ApiError);
    });

    it('should handle unknown error types', () => {
      const unknownError = 'Something went wrong';
      const result = handleApiError(unknownError);
      expect(result.message).toBe('An unexpected error occurred');
      expect(result).toBeInstanceOf(ApiError);
    });
  });
});
