import { expect, test, describe, beforeAll, afterEach } from 'bun:test';
import { render, cleanup, within, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { PasswordResetForm } from '../PasswordResetForm';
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

afterEach(() => {
  cleanup();
});

describe('PasswordResetForm', () => {
  test('renders email field', () => {
    render(<PasswordResetForm />);
    const screen = within(document.body);

    expect(screen.getByLabelText(/email address/i)).toBeTruthy();
    expect(
      screen.getByRole('button', { name: /send reset link/i })
    ).toBeTruthy();
  });

  test('shows validation error for invalid email', async () => {
    render(<PasswordResetForm />);
    const screen = within(document.body);

    const emailInput = screen.getByLabelText(/email address/i);
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.blur(emailInput);
    fireEvent.click(screen.getByRole('button', { name: /send reset link/i }));

    expect(
      await screen.findByText(/please enter a valid email address/i)
    ).toBeTruthy();
  });
});
