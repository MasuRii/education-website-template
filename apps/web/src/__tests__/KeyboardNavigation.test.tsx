import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import Footer from '../components/Layout/Footer';
import Header from '../components/Layout/Header';

// Mock matchMedia for Framer Motion
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock hooks and stores
vi.mock('../store/useCartStore', () => {
  const mock = {
    items: [],
  };
  return {
    useCartStore: vi.fn((fn) => (fn ? fn(mock) : mock)),
  };
});

vi.mock('../store/useUserStore', () => {
  const mock = {
    user: null,
    isAuthenticated: false,
    logout: vi.fn(),
  };
  return {
    useUserStore: vi.fn((fn) => (fn ? fn(mock) : mock)),
  };
});

vi.mock('../store/useUIStore', () => ({
  useUIStore: vi.fn(() => ({
    isSidebarOpen: false,
    setSidebarOpen: vi.fn(),
  })),
}));

describe('Keyboard Navigation', () => {
  it('should be able to navigate through header links using Tab', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Header onMenuClick={() => {}} />
      </MemoryRouter>
    );

    // Initial focus should be on nothing or the body
    expect(document.body).toHaveFocus();

    // Tab into the first link (usually Logo)
    await user.tab();
    const logoLink = screen.getByRole('link', { name: /eduplatform/i });
    expect(logoLink).toHaveFocus();

    // Tab through nav links
    await user.tab();
    expect(screen.getByRole('link', { name: /courses/i })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole('link', { name: /categories/i })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole('link', { name: /about/i })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole('link', { name: /contact/i })).toHaveFocus();
  });

  it('should be able to navigate through footer links using Tab', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    // Tab through some footer links
    await user.tab();
    // The first link in footer might be Logo or some other link
    const firstLink = screen.getAllByRole('link')[0];
    expect(firstLink).toHaveFocus();
  });
});
