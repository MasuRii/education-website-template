import { expect, test, describe, mock, beforeAll, afterEach } from 'bun:test';
import { render, cleanup, within, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { ContactForm } from '../contact-form';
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
});

afterEach(() => {
  cleanup();
});

const mockToast = mock(() => {});

mock.module('@/hooks/use-toast', () => ({
  useToast: () => ({
    toast: mockToast,
  }),
}));

// Mock Toaster component
mock.module('@/components/ui/toaster', () => ({
  Toaster: () => null,
}));

describe('ContactForm', () => {
  test('renders all form fields', () => {
    render(<ContactForm />);
    const screen = within(document.body);

    expect(screen.getByLabelText(/name/i)).toBeTruthy();
    expect(screen.getByLabelText(/email/i)).toBeTruthy();
    expect(screen.getByLabelText(/subject/i)).toBeTruthy();
    expect(screen.getByLabelText(/message/i)).toBeTruthy();
    expect(screen.getByRole('button', { name: /send message/i })).toBeTruthy();
  });

  test('shows validation errors for empty fields', async () => {
    render(<ContactForm />);
    const screen = within(document.body);

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(
      await screen.findByText(/name must be at least 2 characters/i)
    ).toBeTruthy();
    expect(
      await screen.findByText(/please enter a valid email address/i)
    ).toBeTruthy();
    expect(
      await screen.findByText(/subject must be at least 5 characters/i)
    ).toBeTruthy();
    expect(
      await screen.findByText(/message must be at least 10 characters/i)
    ).toBeTruthy();
  });
});
