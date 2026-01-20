import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useThemeStore } from '../../../store/useThemeStore';
import ThemeToggle from '../ThemeToggle';

// Mock the store
vi.mock('../../../store/useThemeStore', () => ({
  useThemeStore: vi.fn(),
}));

describe('ThemeToggle', () => {
  const mockToggleTheme = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders sun icon in light mode', () => {
    (useThemeStore as unknown as ReturnType<typeof vi.fn>).mockImplementation((selector) =>
      selector({ theme: 'light', toggleTheme: mockToggleTheme })
    );

    render(<ThemeToggle />);

    // Check for Sun icon (lucide-react icons are usually rendered as svg with classes)
    // We can check for the aria-label which is dynamic
    const button = screen.getByRole('button', { name: /switch to dark theme/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('aria-pressed', 'false');
    
    // Check if Sun icon is present (using a more generic way since lucide icons might not have accessible text)
    const sunIcon = button.querySelector('.text-warning-dark');
    expect(sunIcon).toBeInTheDocument();
  });

  it('renders moon icon in dark mode', () => {
    (useThemeStore as unknown as ReturnType<typeof vi.fn>).mockImplementation((selector) =>
      selector({ theme: 'dark', toggleTheme: mockToggleTheme })
    );

    render(<ThemeToggle />);

    const button = screen.getByRole('button', { name: /switch to light theme/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('aria-pressed', 'true');
    
    const moonIcon = button.querySelector('.text-brand-primary-light');
    expect(moonIcon).toBeInTheDocument();
  });

  it('calls toggleTheme when clicked', async () => {
    const user = userEvent.setup();
    (useThemeStore as unknown as ReturnType<typeof vi.fn>).mockImplementation((selector) =>
      selector({ theme: 'light', toggleTheme: mockToggleTheme })
    );

    render(<ThemeToggle />);

    const button = screen.getByRole('button');
    await user.click(button);

    expect(mockToggleTheme).toHaveBeenCalledTimes(1);
  });

  it('has proper ARIA attributes', () => {
    (useThemeStore as unknown as ReturnType<typeof vi.fn>).mockImplementation((selector) =>
      selector({ theme: 'light', toggleTheme: mockToggleTheme })
    );

    render(<ThemeToggle />);

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label', 'Switch to dark theme');
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });
});
