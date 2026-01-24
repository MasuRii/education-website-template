import { expect, test, describe, beforeAll, afterEach, mock } from 'bun:test';
import { render, cleanup, within, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { SignupForm } from '../SignupForm';
import { Window } from 'happy-dom';

// Setup happy-dom
beforeAll(() => {
  const window = new Window();
  // @ts-ignore
  globalThis.window = window;
  // @ts-ignore
  globalThis.document = window.document;
  // @ts-ignore
  globalThis.navigator = window.navigator;
  // @ts-ignore
  globalThis.Node = window.Node;
  // @ts-ignore
  globalThis.Element = window.Element;
  // @ts-ignore
  globalThis.HTMLElement = window.HTMLElement;
  // @ts-ignore
  globalThis.HTMLAnchorElement = window.HTMLAnchorElement;
  // @ts-ignore
  globalThis.HTMLButtonElement = window.HTMLButtonElement;
  // @ts-ignore
  globalThis.HTMLInputElement = window.HTMLInputElement;
  // @ts-ignore
  globalThis.HTMLTextAreaElement = window.HTMLTextAreaElement;
  // @ts-ignore
  globalThis.HTMLFormElement = window.HTMLFormElement;
  // @ts-ignore
  globalThis.requestAnimationFrame = (cb: FrameRequestCallback) =>
    setTimeout(cb, 0);
  // @ts-ignore
  globalThis.cancelAnimationFrame = (id: number) => clearTimeout(id);

  // Mock PointerEvent which is missing in happy-dom but used by Radix
  // @ts-ignore
  globalThis.PointerEvent = class PointerEvent extends Event {};
  // @ts-ignore
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

// Mocks
mock.module('@/context/AuthContext', () => ({
  useAuth: () => ({
    signup: mock(() => Promise.resolve()),
    login: mock(() => Promise.resolve()),
  }),
}));

mock.module('@/hooks/use-toast', () => ({
  useToast: () => ({
    toast: mock(() => {}),
  }),
}));

afterEach(() => {
  cleanup();
});

describe('SignupForm', () => {
  test('renders all signup fields', () => {
    render(<SignupForm />);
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
    render(<SignupForm />);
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
