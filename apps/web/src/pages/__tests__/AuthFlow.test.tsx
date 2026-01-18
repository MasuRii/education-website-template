import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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
      expect(screen.getByPlaceholderText(/you@example\.com/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/••••••••/)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Sign In/i })).toBeInTheDocument();
    });

    it('shows validation errors for empty fields', async () => {
      const user = userEvent.setup();
      render(
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      );

      await user.click(screen.getByRole('button', { name: /Sign In/i }));

      expect(await screen.findByText(/Email is required/i)).toBeInTheDocument();
      expect(await screen.findByText(/Password is required/i)).toBeInTheDocument();
    });

    it('shows validation error for invalid email', async () => {
      render(
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      );

      const emailInput = screen.getByPlaceholderText(/you@example\.com/i);
      fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
      fireEvent.submit(emailInput.closest('form')!);

      expect(await screen.findByText(/Please enter a valid email address/i)).toBeInTheDocument();
    });

    it('calls login action on valid submit', async () => {
      const user = userEvent.setup();
      mockUserStore.login.mockResolvedValueOnce(undefined);
      
      render(
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      );

      await user.type(screen.getByPlaceholderText(/you@example\.com/i), 'test@example.com');
      await user.type(screen.getByPlaceholderText(/••••••••/), 'password123');
      
      await user.click(screen.getByRole('button', { name: /Sign In/i }));

      await waitFor(() => {
        expect(mockUserStore.login).toHaveBeenCalledWith('test@example.com', 'password123');
      });
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard', { replace: true });
    });

    it('calls loginWithSocial on social button click', async () => {
      const user = userEvent.setup();
      render(
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      );

      await user.click(screen.getByRole('button', { name: /Google/i }));
      expect(mockUserStore.loginWithSocial).toHaveBeenCalledWith('google');

      await user.click(screen.getByRole('button', { name: /GitHub/i }));
      expect(mockUserStore.loginWithSocial).toHaveBeenCalledWith('github');
    });
  });

  describe('Register Page', () => {
    it('renders register form correctly', () => {
      render(
        <MemoryRouter>
          <Register />
        </MemoryRouter>
      );

      expect(screen.getByRole('heading', { name: /Create Account/i })).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/John Doe/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/you@example\.com/i)).toBeInTheDocument();
      const passwordInputs = screen.getAllByPlaceholderText(/••••••••/);
      expect(passwordInputs.length).toBe(2);
    });

    it('shows validation errors for empty fields', async () => {
      const user = userEvent.setup();
      render(
        <MemoryRouter>
          <Register />
        </MemoryRouter>
      );

      await user.click(screen.getByRole('button', { name: /Create Account/i }));

      expect(await screen.findByText(/Full name is required/i)).toBeInTheDocument();
      expect(await screen.findByText(/Email is required/i)).toBeInTheDocument();
      expect(await screen.findByText(/Password is required/i)).toBeInTheDocument();
      expect(await screen.findByText(/Please confirm your password/i)).toBeInTheDocument();
    });

    it('shows validation error for password mismatch', async () => {
      const user = userEvent.setup();
      render(
        <MemoryRouter>
          <Register />
        </MemoryRouter>
      );

      await user.type(screen.getByPlaceholderText(/John Doe/i), 'John Doe');
      await user.type(screen.getByPlaceholderText(/you@example\.com/i), 'john@example.com');
      
      const passwordInputs = screen.getAllByPlaceholderText(/••••••••/);
      await user.type(passwordInputs[0]!, 'password123');
      await user.type(passwordInputs[1]!, 'different');
      
      await user.click(screen.getByRole('button', { name: /Create Account/i }));

      expect(await screen.findByText(/Passwords do not match/i)).toBeInTheDocument();
    });

    it('calls register action on valid submit', async () => {
      const user = userEvent.setup();
      mockUserStore.register.mockResolvedValueOnce(undefined);

      render(
        <MemoryRouter>
          <Register />
        </MemoryRouter>
      );

      await user.type(screen.getByPlaceholderText(/John Doe/i), 'John Doe');
      await user.type(screen.getByPlaceholderText(/you@example\.com/i), 'john@example.com');
      
      const passwordInputs = screen.getAllByPlaceholderText(/••••••••/);
      await user.type(passwordInputs[0]!, 'password123');
      await user.type(passwordInputs[1]!, 'password123');
      
      await user.click(screen.getByRole('button', { name: /Create Account/i }));

      await waitFor(() => {
        expect(mockUserStore.register).toHaveBeenCalledWith('John Doe', 'john@example.com', 'password123');
      });
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
    });
  });

  describe('Navigation Flow', () => {
    it('navigates from login to register', async () => {
      const user = userEvent.setup();
      render(
        <MemoryRouter initialEntries={['/login']}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<div>Register Page</div>} />
          </Routes>
        </MemoryRouter>
      );

      await user.click(screen.getByText(/Sign up for free/i));
      expect(screen.getByText(/Register Page/i)).toBeInTheDocument();
    });

    it('navigates from register to login', async () => {
      const user = userEvent.setup();
      render(
        <MemoryRouter initialEntries={['/register']}>
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<div>Login Page</div>} />
          </Routes>
        </MemoryRouter>
      );

      await user.click(screen.getByText(/Sign in instead/i));
      expect(screen.getByText(/Login Page/i)).toBeInTheDocument();
    });
  });
});
