import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useUserStore } from '../../store/useUserStore';
import Login from '../Login';
import Register from '../Register';

// Mock the store
vi.mock('../../store/useUserStore', () => ({
  useUserStore: vi.fn(),
}));

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('Auth Flow', () => {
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

  describe('Login Page', () => {
    it('renders login form correctly', () => {
      render(
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      );

      expect(screen.getByText(/Welcome Back/i)).toBeInTheDocument();
    });

    it('shows validation errors for empty fields', async () => {
      render(
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      );

      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
      });

      expect(await screen.findByText(/Email is required/i)).toBeInTheDocument();
      expect(
        await screen.findByText(/Password is required/i)
      ).toBeInTheDocument();
    });

    it('calls login action on valid submit', async () => {
      mockUserStore.login.mockResolvedValueOnce(undefined);

      render(
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      );

      await act(async () => {
        fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
          target: { value: 'test@example.com' },
        });
        fireEvent.change(screen.getByPlaceholderText(/••••••••/), {
          target: { value: 'password123' },
        });
        fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
      });

      await waitFor(() => {
        expect(mockUserStore.login).toHaveBeenCalledWith(
          'test@example.com',
          'password123'
        );
      });
    });
  });

  describe('Register Page', () => {
    it('renders register form correctly', () => {
      render(
        <MemoryRouter>
          <Register />
        </MemoryRouter>
      );
      expect(
        screen.getByRole('heading', { name: /Create Account/i })
      ).toBeInTheDocument();
    });

    it('shows validation errors for empty fields', async () => {
      render(
        <MemoryRouter>
          <Register />
        </MemoryRouter>
      );

      await act(async () => {
        fireEvent.click(
          screen.getByRole('button', { name: /Create Account/i })
        );
      });

      expect(
        await screen.findByText(/Full name is required/i)
      ).toBeInTheDocument();
      expect(await screen.findByText(/Email is required/i)).toBeInTheDocument();
    });

    it('shows validation error for password mismatch', async () => {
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

    it('calls register action on valid submit', async () => {
      mockUserStore.register.mockResolvedValueOnce(undefined);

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
          target: { value: 'password123' },
        });
        fireEvent.click(
          screen.getByRole('button', { name: /Create Account/i })
        );
      });

      await waitFor(() => {
        expect(mockUserStore.register).toHaveBeenCalled();
      });
    });
  });

  describe('Navigation Flow', () => {
    it('navigates between pages', async () => {
      render(
        <MemoryRouter initialEntries={['/login']}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<div>Register Page</div>} />
          </Routes>
        </MemoryRouter>
      );

      fireEvent.click(screen.getByText(/Sign up for free/i));
      expect(screen.getByText(/Register Page/i)).toBeInTheDocument();
    });
  });
});
