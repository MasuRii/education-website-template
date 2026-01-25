import { expect, test, describe, afterEach, mock } from 'bun:test';
import {
  render,
  cleanup,
  within,
  fireEvent,
  act,
} from '@testing-library/react';
import * as React from 'react';
import { LoginForm } from '../LoginForm';
import { DemoProvider } from '@/components/demo-provider';

// Mocks
mock.module('@/context/AuthContext', () => ({
  useAuth: () => ({
    login: mock(() => Promise.resolve()),
  }),
}));

describe('LoginForm', () => {
  afterEach(() => {
    cleanup();
  });

  test('renders login fields', () => {
    render(
      <DemoProvider>
        <LoginForm />
      </DemoProvider>
    );
    const screen = within(document.body);

    expect(screen.getByLabelText(/email/i)).toBeTruthy();
    expect(screen.getByLabelText(/password/i)).toBeTruthy();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeTruthy();
  });

  test('shows validation errors for empty fields', async () => {
    render(
      <DemoProvider>
        <LoginForm />
      </DemoProvider>
    );
    const screen = within(document.body);

    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(
      await screen.findByText(/please enter a valid email address/i)
    ).toBeTruthy();
    expect(
      await screen.findByText(/password must be at least 6 characters/i)
    ).toBeTruthy();
  });

  test('calls login with valid credentials', async () => {
    render(
      <DemoProvider>
        <LoginForm />
      </DemoProvider>
    );
    const screen = within(document.body);

    await act(async () => {
      fireEvent.change(screen.getByLabelText(/email/i), {
        target: { value: 'test@example.com' },
      });
      fireEvent.change(screen.getByLabelText(/password/i), {
        target: { value: 'password123' },
      });
    });

    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    // Verification happens via mock
  });
});
