import { expect, test, describe, mock, beforeAll, afterEach } from 'bun:test';
import { render, cleanup, within, fireEvent } from '@testing-library/react';
import * as React from 'react';
import { ContactForm } from '../ContactForm';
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

// Mock DepartmentSelect to be a simple select for easier testing
mock.module('../DepartmentSelect', () => ({
  DepartmentSelect: ({ onValueChange, defaultValue }: any) => (
    <select
      aria-label="Department & Inquiry Type"
      defaultValue={defaultValue}
      onChange={(e) => onValueChange(e.target.value)}
      onBlur={(e) => onValueChange(e.target.value)}
    >
      <option value="">Select a department</option>
      <option value="admissions:Undergraduate">Undergraduate Admissions</option>
      <option value="it-help-desk:Canvas Support">
        IT Help Desk: Canvas Support
      </option>
    </select>
  ),
}));

describe('ContactForm', () => {
  test('renders all form fields', () => {
    render(<ContactForm />);
    const screen = within(document.body);

    expect(screen.getByLabelText(/department/i)).toBeTruthy();
    expect(screen.getByLabelText(/first name/i)).toBeTruthy();
    expect(screen.getByLabelText(/last name/i)).toBeTruthy();
    expect(screen.getByLabelText(/email/i)).toBeTruthy();
    expect(screen.getByLabelText(/phone/i)).toBeTruthy();
    expect(screen.getByLabelText(/urgency/i)).toBeTruthy();
    expect(screen.getByLabelText(/message/i)).toBeTruthy();
    expect(screen.getByRole('button', { name: /send message/i })).toBeTruthy();
  });

  test('shows validation errors for empty fields', async () => {
    render(<ContactForm />);
    const screen = within(document.body);

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText(/please select a department/i)).toBeTruthy();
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
      await screen.findByText(/message must be at least 20 characters/i)
    ).toBeTruthy();
  });

  test('validates email format on blur', async () => {
    render(<ContactForm />);
    const screen = within(document.body);

    const emailInput = screen.getByLabelText(/email/i);
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.blur(emailInput);

    expect(
      await screen.findByText(/please enter a valid email address/i)
    ).toBeTruthy();
  });

  test('validates message length on blur', async () => {
    render(<ContactForm />);
    const screen = within(document.body);

    const messageInput = screen.getByLabelText(/message/i);
    fireEvent.change(messageInput, { target: { value: 'Too short' } });
    fireEvent.blur(messageInput);

    expect(
      await screen.findByText(/message must be at least 20 characters/i)
    ).toBeTruthy();
  });

  test('validates first name length on blur', async () => {
    render(<ContactForm />);
    const screen = within(document.body);

    const firstNameInput = screen.getByLabelText(/first name/i);
    fireEvent.change(firstNameInput, { target: { value: 'A' } });
    fireEvent.blur(firstNameInput);

    expect(
      await screen.findByText(/first name must be at least 2 characters/i)
    ).toBeTruthy();
  });
});
