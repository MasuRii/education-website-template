/**
 * @vitest-environment jsdom
 */
import { render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { beforeEach, describe, expect, it, Mock, vi } from 'vitest';

import CourseDetail from '../pages/CourseDetail';
import Courses from '../pages/Courses';
import Dashboard from '../pages/Dashboard';
import MyCourses from '../pages/MyCourses';
import { useCourseStore } from '../store';
import { ApiError } from '../utils/errors';

// Mock ToastContext
vi.mock('../context/ToastContext', () => ({
  useToast: () => ({
    addToast: vi.fn(),
    removeToast: vi.fn(),
    toasts: [],
  }),
  ToastProvider: ({ children }: { children: React.ReactNode }) => children,
}));

// Mock services to simulate network failures
vi.mock('../services/courseService', () => ({
  fetchCourses: vi.fn(),
  fetchCourseById: vi.fn(),
}));

// Mock services to simulate network failures
vi.mock('../services/categoryService', () => ({
  fetchCategories: vi.fn(),
}));

vi.mock('../services/lessonService', () => ({
  fetchLessonsByCourse: vi.fn(),
}));

// Mock stores
vi.mock('../store/useUserStore', () => ({
  useUserStore: vi.fn((fn) => {
    const mock = {
      user: { id: '1', name: 'Test User' },
      isAuthenticated: true,
      enrolledCourses: ['1'],
      completedCourses: [],
      hasHydrated: true,
    };
    return fn ? fn(mock) : mock;
  }),
}));

vi.mock('../store/useProgressStore', () => ({
  useProgressStore: vi.fn((fn) => {
    const mock = {
      courseProgress: {},
      lastAccessedLesson: {},
    };
    return fn ? fn(mock) : mock;
  }),
}));

const { fetchCourses, fetchCourseById } =
  await import('../services/courseService');
const { fetchCategories } = await import('../services/categoryService');

describe('Network Failures', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useCourseStore.setState({
      courses: [],
      selectedCourse: null,
      isLoading: false,
      initialized: false,
      error: null,
    });
  });

  describe('6.7.2.1 Courses Page Failure', () => {
    it('displays error alert when courses fail to load', async () => {
      (fetchCourses as Mock).mockRejectedValueOnce(
        new ApiError('Network Error', 500)
      );
      (fetchCategories as Mock).mockResolvedValue([]);

      const router = createMemoryRouter(
        [{ path: '/courses', element: <Courses /> }],
        {
          initialEntries: ['/courses'],
        }
      );
      render(<RouterProvider router={router} />);

      await waitFor(() => {
        expect(screen.getByText(/Failed to load courses/i)).toBeInTheDocument();
        expect(screen.getByText(/Network Error/i)).toBeInTheDocument();
        expect(
          screen.getByRole('button', { name: /retry/i })
        ).toBeInTheDocument();
      });
    });
  });

  describe('6.7.2.2 Course Detail Failure', () => {
    it('displays error alert when course details fail to load', async () => {
      (fetchCourseById as Mock).mockRejectedValueOnce(
        new ApiError('Server Timeout', 504)
      );

      const router = createMemoryRouter(
        [{ path: '/courses/:id', element: <CourseDetail /> }],
        {
          initialEntries: ['/courses/1'],
        }
      );
      render(<RouterProvider router={router} />);

      await waitFor(() => {
        expect(
          screen.getByText(/Failed to load course details/i)
        ).toBeInTheDocument();
        expect(screen.getByText(/Server Timeout/i)).toBeInTheDocument();
      });
    });
  });

  describe('6.7.2.3 Dashboard Failure', () => {
    it('displays error alert when courses fail to load in dashboard', async () => {
      (fetchCourses as Mock).mockRejectedValueOnce(
        new ApiError('Connection Lost', 0)
      );

      const router = createMemoryRouter(
        [{ path: '/dashboard', element: <Dashboard /> }],
        {
          initialEntries: ['/dashboard'],
        }
      );
      render(<RouterProvider router={router} />);

      await waitFor(() => {
        expect(screen.getByText(/Connection Lost/i)).toBeInTheDocument();
      });
    });
  });

  describe('6.7.2.4 My Courses Failure', () => {
    it('displays error alert when enrolled courses fail to load', async () => {
      (fetchCourses as Mock).mockRejectedValueOnce(
        new ApiError('Network Error Detail', 500)
      );

      const router = createMemoryRouter(
        [{ path: '/my-courses', element: <MyCourses /> }],
        {
          initialEntries: ['/my-courses'],
        }
      );
      render(<RouterProvider router={router} />);

      await waitFor(() => {
        expect(
          screen.getByText(/Failed to load your courses/i)
        ).toBeInTheDocument();
        expect(screen.getByText(/Network Error Detail/i)).toBeInTheDocument();
      });
    });
  });
});
