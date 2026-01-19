import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useUserStore } from '../../store/useUserStore';
import Login from '../Login';
import Register from '../Register';

// Mock the store
vi.mock('../../store/useUserStore', () => ({
  useUserStore: vi.fn(),
}));

describe('Negative and Edge Case Tests', () => {
  const mockUserStore = {
    user: null,
    isLoading: false,
    error: null,
    login: vi.fn(),
    register: vi.fn(),
    loginWithSocial: vi.fn(),
    setError: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (useUserStore as any).mockReturnValue(mockUserStore);
  });

  describe('Login Page Validations', () => {
    it('shows error for invalid email format', async () => {
      render(
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      );

      await act(async () => {
        fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
          target: { value: 'invalid-email' },
        });
        fireEvent.change(screen.getByPlaceholderText(/••••••••/), {
          target: { value: 'password123' },
        });
        fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
      });

      expect(
        await screen.findByText(/Please enter a valid email address/i)
      ).toBeInTheDocument();
    });
  });

  describe('Register Page Validations', () => {
    it('shows error for password shorter than 6 characters', async () => {
      render(
        <MemoryRouter>
          <Register />
        </MemoryRouter>
      );

      await act(async () => {
        fireEvent.change(screen.getByPlaceholderText(/John Doe/i), {
          target: { value: 'John Doe' },
        });
        fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
          target: { value: 'john@example.com' },
        });
        const passwordInputs = screen.getAllByPlaceholderText(/••••••••/);
        fireEvent.change(passwordInputs[0]!, {
          target: { value: '12345' },
        });
        fireEvent.change(passwordInputs[1]!, {
          target: { value: '12345' },
        });
        fireEvent.click(
          screen.getByRole('button', { name: /Create Account/i })
        );
      });

      expect(
        await screen.findByText(/Password must be at least 6 characters/i)
      ).toBeInTheDocument();
    });

    it('shows error for invalid email format on registration', async () => {
      render(
        <MemoryRouter>
          <Register />
        </MemoryRouter>
      );

      await act(async () => {
        fireEvent.change(screen.getByPlaceholderText(/John Doe/i), {
          target: { value: 'John Doe' },
        });
        fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
          target: { value: 'not-an-email' },
        });
        const passwordInputs = screen.getAllByPlaceholderText(/••••••••/);
        fireEvent.change(passwordInputs[0]!, {
          target: { value: 'password123' },
        });
        fireEvent.change(passwordInputs[1]!, {
          target: { value: 'password123' },
        });
        fireEvent.click(
          screen.getByRole('button', { name: /Create Account/i })
        );
      });

      expect(
        await screen.findByText(/Please enter a valid email address/i)
      ).toBeInTheDocument();
    });

    it('shows error for password mismatch', async () => {
      render(
        <MemoryRouter>
          <Register />
        </MemoryRouter>
      );

      await act(async () => {
        fireEvent.change(screen.getByPlaceholderText(/John Doe/i), {
          target: { value: 'John Doe' },
        });
        fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
          target: { value: 'john@example.com' },
        });
        const passwordInputs = screen.getAllByPlaceholderText(/••••••••/);
        fireEvent.change(passwordInputs[0]!, {
          target: { value: 'password123' },
        });
        fireEvent.change(passwordInputs[1]!, {
          target: { value: 'different' },
        });
        fireEvent.click(
          screen.getByRole('button', { name: /Create Account/i })
        );
      });

      expect(
        await screen.findByText(/Passwords do not match/i)
      ).toBeInTheDocument();
    });
  });
});
