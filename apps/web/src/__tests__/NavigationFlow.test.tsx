import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import MainLayout from '../components/Layout/MainLayout';

// Mock the components that might use hooks or stores
vi.mock('../components/Features', () => ({
  SearchBar: () => <div data-testid="search-bar" />,
}));

vi.mock('../components/Layout/Sidebar', () => ({
  default: () => <div data-testid="sidebar" />,
}));

vi.mock('../components/Layout/TopLoadingBar', () => ({
  default: () => <div data-testid="top-loading-bar" />,
}));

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
        path: 'categories',
        element: <div data-testid="categories-page">Categories Page</div>,
      },
      {
        path: 'about',
        element: <div data-testid="about-page">About Page</div>,
      },
      {
        path: 'contact',
        element: <div data-testid="contact-page">Contact Page</div>,
      },
      { path: 'cart', element: <div data-testid="cart-page">Cart Page</div> },
      {
        path: 'login',
        element: <div data-testid="login-page">Login Page</div>,
      },
      {
        path: 'register',
        element: <div data-testid="register-page">Register Page</div>,
      },
      {
        path: 'privacy',
        element: <div data-testid="privacy-page">Privacy Policy Page</div>,
      },
      {
        path: 'terms',
        element: <div data-testid="terms-page">Terms of Service Page</div>,
      },
      {
        path: '404',
        element: <div data-testid="not-found-page">Not Found Page</div>,
      },
    ],
  },
];

describe('Navigation Flow', () => {
  it('navigates to all main pages from the header', async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ['/'] });
    render(<RouterProvider router={router} />);

    const header = screen.getByRole('banner');

    // Verify home page
    expect(screen.getByTestId('home-page')).toBeInTheDocument();

    // Navigate to Courses
    await user.click(within(header).getByRole('link', { name: /^courses$/i }));
    await waitFor(() =>
      expect(screen.getByTestId('courses-page')).toBeInTheDocument()
    );

    // Navigate to Categories
    await user.click(
      within(header).getByRole('link', { name: /^categories$/i })
    );
    await waitFor(() =>
      expect(screen.getByTestId('categories-page')).toBeInTheDocument()
    );

    // Navigate back to Home using logo
    await user.click(within(header).getByText('EduPlatform'));
    await waitFor(() =>
      expect(screen.getByTestId('home-page')).toBeInTheDocument()
    );

    // Navigate to About
    await user.click(within(header).getByRole('link', { name: /^about$/i }));
    await waitFor(() =>
      expect(screen.getByTestId('about-page')).toBeInTheDocument()
    );

    // Navigate to Contact
    await user.click(within(header).getByRole('link', { name: /^contact$/i }));
    await waitFor(() =>
      expect(screen.getByTestId('contact-page')).toBeInTheDocument()
    );

    // Navigate to Cart
    const cartLink = screen.getByTestId('cart-link');
    await user.click(cartLink);
    await waitFor(() =>
      expect(screen.getByTestId('cart-page')).toBeInTheDocument()
    );

    // Navigate to Login
    await user.click(within(header).getByText('Log in'));
    await waitFor(() =>
      expect(screen.getByTestId('login-page')).toBeInTheDocument()
    );

    // Navigate to Register
    await user.click(within(header).getByText('Sign up'));
    await waitFor(() =>
      expect(screen.getByTestId('register-page')).toBeInTheDocument()
    );
  });

  it('navigates to pages from the footer', async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ['/'] });
    render(<RouterProvider router={router} />);

    const footer = screen.getByRole('contentinfo');

    // Navigate to Privacy Policy from Footer
    await user.click(within(footer).getByText('Privacy Policy'));
    await waitFor(() =>
      expect(screen.getByTestId('privacy-page')).toBeInTheDocument()
    );

    // Navigate to Terms of Service from Footer
    await user.click(within(footer).getByText('Terms of Service'));
    await waitFor(() =>
      expect(screen.getByTestId('terms-page')).toBeInTheDocument()
    );

    // Navigate to Browse Courses from Footer
    await user.click(within(footer).getByText('Browse Courses'));
    await waitFor(() =>
      expect(screen.getByTestId('courses-page')).toBeInTheDocument()
    );
  });
});
