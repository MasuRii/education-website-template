import { expect, test, describe, afterEach, mock } from 'bun:test';
import { render, cleanup, within, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { SignupForm } from '../SignupForm';
import { DemoProvider } from '@/components/demo-provider';

// Mocks
mock.module('@/context/AuthContext', () => ({
  useAuth: () => ({
    signup: mock(() => Promise.resolve()),
    login: mock(() => Promise.resolve()),
  }),
}));

describe('SignupForm', () => {
  afterEach(() => {
    cleanup();
  });

  test('renders all signup fields', () => {
    render(
      <DemoProvider>
        <SignupForm />
      </DemoProvider>
    );
    const screen = within(document.body);

    expect(screen.getByLabelText(/first name/i)).toBeTruthy();
    expect(screen.getByLabelText(/last name/i)).toBeTruthy();
    expect(screen.getByLabelText(/email/i)).toBeTruthy();
    expect(screen.getByLabelText(/i am a/i)).toBeTruthy();
    expect(screen.getByLabelText(/^password$/i)).toBeTruthy();
    expect(screen.getByLabelText(/confirm password/i)).toBeTruthy();
    expect(
      screen.getByRole('button', { name: /create account/i })
    ).toBeTruthy();
  });

  test('shows validation errors for empty fields on submit', async () => {
    render(
      <DemoProvider>
        <SignupForm />
      </DemoProvider>
    );
    const screen = within(document.body);

    fireEvent.click(screen.getByRole('button', { name: /create account/i }));

    expect(
      await screen.findByText(/first name must be at least 2 characters/i)
    ).toBeTruthy();
    expect(
      await screen.findByText(/last name must be at least 2 characters/i)
    ).toBeTruthy();
    expect(
      await screen.findByText(/please enter a valid email address/i)
    ).toBeTruthy();
    expect(
      await screen.findByText(/password must be at least 6 characters/i)
    ).toBeTruthy();
  });
});
