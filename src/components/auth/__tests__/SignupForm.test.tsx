import { expect, test, describe, afterEach, mock } from 'bun:test';
import { render, cleanup, fireEvent } from '@testing-library/react';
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
    const { getByLabelText, getByRole } = render(
      <DemoProvider>
        <SignupForm />
      </DemoProvider>
    );

    expect(getByLabelText(/first name/i)).toBeTruthy();
    expect(getByLabelText(/last name/i)).toBeTruthy();
    expect(getByLabelText(/email/i)).toBeTruthy();
    expect(getByLabelText(/i am a/i)).toBeTruthy();
    expect(getByLabelText(/^password$/i)).toBeTruthy();
    expect(getByLabelText(/confirm password/i)).toBeTruthy();
    expect(getByLabelText(/i agree to the terms of service/i)).toBeTruthy();
    expect(getByRole('button', { name: /create account/i })).toBeTruthy();
  });

  test('shows validation errors for empty fields on submit', async () => {
    const { getByRole, findByText } = render(
      <DemoProvider>
        <SignupForm />
      </DemoProvider>
    );

    fireEvent.click(getByRole('button', { name: /create account/i }));

    expect(
      await findByText(/first name must be at least 2 characters/i)
    ).toBeTruthy();
    expect(
      await findByText(/last name must be at least 2 characters/i)
    ).toBeTruthy();
    expect(
      await findByText(/please enter a valid email address/i)
    ).toBeTruthy();
    expect(
      await findByText(/password must be at least 8 characters/i)
    ).toBeTruthy();
    expect(
      await findByText(/you must accept the terms and conditions/i)
    ).toBeTruthy();
  });
});
