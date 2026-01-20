import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import MainLayout from '../components/Layout/MainLayout';
import CourseDetail from '../pages/CourseDetail';
import Login from '../pages/Login';

// Create stable mocks
const { mockAddToast, mockLogin, mockAddToCart } = vi.hoisted(() => ({
  mockAddToast: vi.fn(),
  mockLogin: vi.fn(() => Promise.resolve()),
  mockAddToCart: vi.fn(),
}));

// Mock ToastContext
vi.mock('../context/ToastContext', () => ({
  useToast: () => ({
    addToast: mockAddToast,
    removeToast: vi.fn(),
    toasts: [],
  }),
  ToastProvider: ({ children }: any) => children,
}));

// Mock scroll restoration
vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-router-dom')>();
  return {
    ...actual,
    ScrollRestoration: () => null,
  };
});

// Mock some complex components to simplify integration tests
vi.mock('../components/Features', () => ({
  SearchBar: () => <div data-testid="search-bar" />,
  CurriculumList: () => <div data-testid="curriculum-list" />,
  InstructorCard: () => <div data-testid="instructor-card" />,
  RelatedCourses: () => <div data-testid="related-courses" />,
  ReviewList: () => <div data-testid="review-list" />,
  VideoPlayer: () => <div data-testid="video-player" />,
}));

// Mock hooks to avoid network errors
vi.mock('../hooks/useCourse', () => ({
  useCourse: () => ({
    course: {
      id: '1',
      title: 'Test Course',
      description: 'Test Description',
      price: 9.99,
      level: 'Beginner',
      rating: 4.5,
      reviewCount: 100,
      enrollmentCount: 1000,
      instructorId: 'inst1',
      createdAt: new Date().toISOString(),
      thumbnail: 'test.jpg',
      tags: ['React'],
      categoryId: 'cat1',
      duration: 3600,
    },
    loading: false,
    error: null,
  }),
}));

vi.mock('../hooks/useLessons', () => ({
  useLessons: () => ({
    lessons: [{ id: 'l1', title: 'Lesson 1', videoUrl: 'test.mp4' }],
    loading: false,
    error: null,
  }),
}));

vi.mock('../services/userService', () => ({
  fetchInstructorById: vi.fn(() =>
    Promise.resolve({ id: 'inst1', name: 'Test Instructor' })
  ),
}));

vi.mock('../services/reviewService', () => ({
  fetchReviewsByCourse: vi.fn(() => Promise.resolve([])),
}));

// Mock stores directly where they are imported from
vi.mock('../store/useUserStore', () => {
  const userStore = {
    login: mockLogin,
    loginWithSocial: vi.fn(() => Promise.resolve()),
    isLoading: false,
    hasHydrated: true,
    error: null,
    setError: vi.fn(),
    isAuthenticated: false,
    enrolledCourses: [],
    enrollInCourse: vi.fn(),
    logout: vi.fn(),
    user: null,
  };
  return {
    useUserStore: vi.fn((fn) => (fn ? fn(userStore) : userStore)),
  };
});

vi.mock('../store/useCartStore', () => {
  const cartStore = {
    items: [],
    addToCart: mockAddToCart,
    isInCart: vi.fn(() => false),
  };
  return {
    useCartStore: vi.fn((fn) => (fn ? fn(cartStore) : cartStore)),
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
      { path: 'courses/:id', element: <CourseDetail /> },
      { path: 'login', element: <Login /> },
      { path: 'cart', element: <div data-testid="cart-page">Cart Page</div> },
      {
        path: 'dashboard',
        element: <div data-testid="dashboard-page">Dashboard</div>,
      },
    ],
  },
];

describe('Integration Tests', () => {
  describe('6.3.1 Page Transitions', () => {
    it('navigates between pages and maintains layout structure', async () => {
      const user = userEvent.setup();
      const router = createMemoryRouter(routes, { initialEntries: ['/'] });
      render(<RouterProvider router={router} />);

      expect(screen.getByTestId('home-page')).toBeInTheDocument();

      const coursesLink = screen.getByRole('link', { name: /^courses$/i });
      await user.click(coursesLink);

      await waitFor(() => {
        expect(screen.getByTestId('courses-page')).toBeInTheDocument();
      });

      expect(screen.getByRole('banner')).toBeInTheDocument();
      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });
  });

  describe('6.3.2 Toast Notifications', () => {
    it('triggers a toast when adding a course to cart', async () => {
      const user = userEvent.setup();
      mockAddToast.mockClear();

      const router = createMemoryRouter(routes, {
        initialEntries: ['/courses/1'],
      });
      render(<RouterProvider router={router} />);

      await waitFor(() => {
        expect(screen.getAllByText(/Add to Cart/i).length).toBeGreaterThan(0);
      });

      const addToCartButton = screen.getAllByText(/Add to Cart/i)[0]!;
      await user.click(addToCartButton);

      expect(mockAddToast).toHaveBeenCalledWith(
        'Course added to cart!',
        'success'
      );
    });
  });

  describe('6.3.3 Form Submissions & Loading States', () => {
    it('triggers toast on successful login', async () => {
      const user = userEvent.setup();
      mockAddToast.mockClear();
      mockLogin.mockClear();

      const router = createMemoryRouter(routes, { initialEntries: ['/login'] });
      render(<RouterProvider router={router} />);

      const emailInput = screen.getByLabelText(/Email Address/i);
      const passwordInput = screen.getByLabelText(/Password/i);

      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'password123');

      const submitButton = screen.getByRole('button', { name: /Sign In/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockLogin).toHaveBeenCalledWith(
          'test@example.com',
          'password123'
        );
      });

      await waitFor(() => {
        expect(mockAddToast).toHaveBeenCalledWith(
          'Successfully logged in!',
          'success'
        );
      });
    });
  });
});
