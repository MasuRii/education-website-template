import { render, screen, waitFor } from '@testing-library/react';
import React, { Suspense } from 'react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

// Import the router config
import { router } from '../router';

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
}));

vi.mock('../services/reviewService', () => ({
  fetchReviews: vi.fn().mockResolvedValue([]),
}));

describe('Router Integration', () => {
  const renderWithRouter = (path: string) => {
    const routes = (router as any).routes;
    const testRouter = createMemoryRouter(routes, {
      initialEntries: [path],
    });

    return render(
      <Suspense fallback={<div>Loading...</div>}>
        <RouterProvider router={testRouter} />
      </Suspense>
    );
  };

  it('renders Landing page for /', async () => {
    renderWithRouter('/');
    await waitFor(() => {
      // Use getAllByText because "Master New Skills" might appear in h1 and p
      expect(screen.getAllByText(/Master New Skills/i).length).toBeGreaterThan(
        0
      );
    });
  });

  it('renders Courses page for /courses', async () => {
    renderWithRouter('/courses');
    await waitFor(() => {
      expect(screen.getByText(/Explore Courses/i)).toBeInTheDocument();
    });
  });

  it('renders Categories page for /categories', async () => {
    renderWithRouter('/categories');
    await waitFor(() => {
      expect(screen.getByText(/Explore Categories/i)).toBeInTheDocument();
    });
  });

  it('renders Cart page for /cart', async () => {
    renderWithRouter('/cart');
    await waitFor(() => {
      // Cart page says "Shopping Cart" or "Your cart is empty"
      expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
    });
  });

  it('renders About page for /about', async () => {
    renderWithRouter('/about');
    await waitFor(() => {
      expect(screen.getAllByText(/Our Mission/i).length).toBeGreaterThan(0);
    });
  });

  it('renders Contact page for /contact', async () => {
    renderWithRouter('/contact');
    await waitFor(() => {
      expect(screen.getAllByText(/Contact Us/i).length).toBeGreaterThan(0);
    });
  });

  it('renders 404 page for non-existent routes', async () => {
    renderWithRouter('/this-route-does-not-exist');
    await waitFor(() => {
      expect(screen.getByText(/Page Not Found/i)).toBeInTheDocument();
    });
  });
});
