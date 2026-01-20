import { act, render, screen, waitFor } from '@testing-library/react';
import React, { Suspense } from 'react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { DemoModalProvider } from '../components/Layout/DemoModalProvider';
import { router } from '../router';
import { useCourseStore, useDemoModalStore, useUserStore } from '../store';

// Mock services to avoid actual data fetching
vi.mock('../services/courseService', () => ({
  fetchCourses: vi.fn().mockResolvedValue([]),
  fetchCourseById: vi.fn().mockResolvedValue(null),
}));

vi.mock('../services/categoryService', () => ({
  fetchCategories: vi.fn().mockResolvedValue([]),
}));

vi.mock('../services/userService', () => ({
  fetchInstructors: vi.fn().mockResolvedValue([]),
  fetchInstructorById: vi.fn().mockResolvedValue(null),
  fetchUsers: vi.fn().mockResolvedValue([]),
}));

vi.mock('../services/reviewService', () => ({
  fetchReviews: vi.fn().mockResolvedValue([]),
}));

vi.mock('../services/lessonService', () => ({
  fetchLessonsByCourse: vi.fn().mockResolvedValue([]),
  fetchLessonById: vi.fn().mockResolvedValue(null),
}));

describe('DemoModal Transition Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    
    // Reset stores
    useDemoModalStore.setState({
      isOpen: false,
      title: '',
      message: '',
      linkUrl: undefined,
    });
    
    useUserStore.setState({
      user: null,
      isAuthenticated: false,
      hasHydrated: true,
    });
    
    useCourseStore.setState({
      courses: [],
      initialized: true,
      isLoading: false,
    });
  });

  const renderWithAppStructure = (initialPath: string) => {
    // Clone routes to avoid modifying global router config if vitest doesn't isolate well
    const routes = (router as any).routes;
    const testRouter = createMemoryRouter(routes, {
      initialEntries: [initialPath],
    });

    return {
      testRouter,
      ...render(
        <DemoModalProvider>
          <Suspense fallback={<div>Loading...</div>}>
            <RouterProvider router={testRouter} />
          </Suspense>
        </DemoModalProvider>
      )
    };
  };

  it('6.5.5 should persist DemoModal when navigating between pages', async () => {
    const { testRouter } = renderWithAppStructure('/');

    // 1. Verify we are on Landing page
    await waitFor(() => {
      expect(screen.getAllByText(/Master New Skills/i).length).toBeGreaterThan(0);
    });

    // 2. Open the DemoModal via store
    act(() => {
      useDemoModalStore.getState().openModal({
        title: 'Transition Test',
        message: 'This modal should survive page navigation',
        linkUrl: 'https://demo.example.com'
      });
    });

    // 3. Verify modal is visible
    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Transition Test')).toBeInTheDocument();

    // 4. Trigger navigation to /about
    await act(async () => {
      testRouter.navigate('/about');
    });

    // 5. Verify the target page has loaded
    await waitFor(() => {
      expect(screen.getAllByText(/Our Mission/i).length).toBeGreaterThan(0);
    });

    // 6. Verify the modal is STILL visible
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Transition Test')).toBeInTheDocument();
    expect(screen.getByText('This modal should survive page navigation')).toBeInTheDocument();
  });

  it('6.5.5 should allow closing the modal after a page transition', async () => {
    const { testRouter } = renderWithAppStructure('/');

    // 1. Open modal
    act(() => {
      useDemoModalStore.getState().openModal({
        title: 'Closable Modal',
        message: 'Close me after navigation',
      });
    });

    expect(await screen.findByRole('dialog')).toBeInTheDocument();

    // 2. Navigate
    await act(async () => {
      testRouter.navigate('/courses');
    });

    await waitFor(() => {
      expect(screen.getByText(/Explore Courses/i)).toBeInTheDocument();
    });

    // 3. Close modal
    const closeButton = screen.getByText('Understood');
    await act(async () => {
      closeButton.click();
    });

    // 4. Verify modal is gone
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    
    expect(useDemoModalStore.getState().isOpen).toBe(false);
  });
});
