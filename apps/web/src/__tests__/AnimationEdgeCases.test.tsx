import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import CurriculumList from '../components/Features/CurriculumList';
import MainLayout from '../components/Layout/MainLayout';
import { Lesson } from '../types';

// Mock components and hooks as in Integration.test.tsx
vi.mock('../context/ToastContext', () => ({
  useToast: () => ({
    addToast: vi.fn(),
    removeToast: vi.fn(),
    toasts: [],
  }),
  ToastProvider: ({ children }: any) => children,
}));

vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-router-dom')>();
  return {
    ...actual,
    ScrollRestoration: () => null,
  };
});

const routes = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <div data-testid="home-page">Home Page</div> },
      {
        path: 'courses',
        element: <div data-testid="courses-page">Courses Page</div>,
      },
      {
        path: 'login',
        element: <div data-testid="login-page">Login Page</div>,
      },
      { path: 'cart', element: <div data-testid="cart-page">Cart Page</div> },
    ],
  },
];

const mockLessons: Lesson[] = [
  {
    id: '1',
    courseId: 'c1',
    title: 'Lesson 1',
    content: '',
    videoUrl: '',
    duration: 10,
    order: 1,
    type: 'video',
  },
  {
    id: '2',
    courseId: 'c1',
    title: 'Lesson 2',
    content: '',
    videoUrl: '',
    duration: 15,
    order: 2,
    type: 'video',
  },
  {
    id: '3',
    courseId: 'c1',
    title: 'Lesson 3',
    content: '',
    videoUrl: '',
    duration: 20,
    order: 3,
    type: 'video',
  },
  {
    id: '4',
    courseId: 'c1',
    title: 'Lesson 4',
    content: '',
    videoUrl: '',
    duration: 25,
    order: 4,
    type: 'video',
  },
];

describe('Animation Edge Cases', () => {
  describe('6.7.5 Rapid Page Navigation', () => {
    it('handles multiple route changes in quick succession', async () => {
      const router = createMemoryRouter(routes, { initialEntries: ['/'] });
      render(<RouterProvider router={router} />);

      expect(screen.getByTestId('home-page')).toBeInTheDocument();

      const coursesLink = screen.getByRole('link', { name: /^Courses$/i });
      const loginLink = screen.getByRole('link', { name: /^Log in$/i });
      const cartLink = screen.getByTestId('cart-link');

      // Click multiple links rapidly
      fireEvent.click(coursesLink);
      fireEvent.click(loginLink);
      fireEvent.click(cartLink);

      // Should land on the last clicked page eventually without crashing
      await waitFor(() => {
        expect(screen.getByTestId('cart-page')).toBeInTheDocument();
      });

      // Verify layout is still intact
      expect(screen.getByRole('banner')).toBeInTheDocument();
    });
  });

  describe('6.7.5 Interrupt Mid-Animation (Rapid Toggle)', () => {
    it('handles rapid toggling of expandable sections', async () => {
      render(<CurriculumList lessons={mockLessons} />);

      // First section is expanded by default (index 0)
      expect(screen.getByText('Lesson 1')).toBeInTheDocument();

      const sectionHeader = screen.getByRole('button', { name: /Section 1/i });

      // Toggle rapidly
      fireEvent.click(sectionHeader); // Collapse
      fireEvent.click(sectionHeader); // Expand
      fireEvent.click(sectionHeader); // Collapse
      fireEvent.click(sectionHeader); // Expand

      // Should be expanded in the end
      await waitFor(() => {
        expect(screen.getByText('Lesson 1')).toBeInTheDocument();
      });
    });
  });
});
