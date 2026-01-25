import { expect, test, describe, afterEach, mock } from 'bun:test';
import { render, cleanup, within, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { LoginForm } from '../LoginForm';

// Mocks
mock.module('@/context/AuthContext', () => ({
  useAuth: () => ({
    login: mock(() => Promise.resolve()),
  }),
}));

mock.module('@/hooks/use-toast', () => ({
  useToast: () => ({
    toast: mock(() => {}),
  }),
}));

mock.module('@/hooks/useDemoModal', () => ({
  useDemoModal: () => ({
    showModal: mock(() => {}),
  }),
}));

afterEach(() => {
  cleanup();
});

describe('LoginForm', () => {
  test('renders login fields', () => {
    render(<LoginForm />);
    const screen = within(document.body);

    expect(screen.getByLabelText(/email/i)).toBeTruthy();
    expect(screen.getByLabelText(/password/i)).toBeTruthy();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeTruthy();
  });

  test('shows validation errors for empty fields', async () => {
    render(<LoginForm />);
    const screen = within(document.body);

    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(
      await screen.findByText(/please enter a valid email address/i)
    ).toBeTruthy();
    expect(
      await screen.findByText(/password must be at least 6 characters/i)
    ).toBeTruthy();
  });
});
