import { createBrowserRouter, Navigate } from 'react-router-dom';

import MainLayout from './components/Layout/MainLayout';
import { HydrateFallback } from './components/UI';

// Placeholder components for routes that don't have pages yet
const Placeholder = ({ title }: { title: string }) => (
  <div className="p-8 text-center">
    <h1 className="text-4xl font-bold">{title} Page</h1>
    <p className="mt-4">This page is under construction.</p>
  </div>
);

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <MainLayout />,
      hydrateFallbackElement: <HydrateFallback />,
      children: [
        {
          index: true,
          lazy: () =>
            import('./pages/Landing').then((m) => ({ Component: m.default })),
        },
        {
          path: 'courses',
          lazy: () =>
            import('./pages/Courses').then((m) => ({ Component: m.default })),
        },
        {
          path: 'courses/:id',
          lazy: () =>
            import('./pages/CourseDetail').then((m) => ({
              Component: m.default,
            })),
        },
        {
          path: 'courses/:id/learn',
          lazy: () =>
            import('./pages/Learning').then((m) => ({ Component: m.default })),
        },
        {
          path: 'categories',
          lazy: () =>
            import('./pages/Categories').then((m) => ({
              Component: m.default,
            })),
        },

        {
          path: 'categories/:slug',
          element: <Placeholder title="Category Detail" />,
        },
        {
          path: 'my-courses',
          lazy: () =>
            import('./pages/MyCourses').then((m) => ({ Component: m.default })),
        },

        {
          path: 'cart',
          lazy: () =>
            import('./pages/Cart').then((m) => ({ Component: m.default })),
        },
        {
          path: 'login',
          lazy: () =>
            import('./pages/Login').then((m) => ({ Component: m.default })),
        },
        {
          path: 'register',
          lazy: () =>
            import('./pages/Register').then((m) => ({ Component: m.default })),
        },

        {
          path: 'profile',
          lazy: () =>
            import('./pages/Profile').then((m) => ({ Component: m.default })),
        },

        {
          path: 'dashboard',
          lazy: () =>
            import('./pages/Dashboard').then((m) => ({ Component: m.default })),
        },
        {
          path: 'admin',
          lazy: () =>
            import('./pages/Admin').then((m) => ({ Component: m.default })),
        },
        {
          path: 'about',
          lazy: () =>
            import('./pages/About').then((m) => ({ Component: m.default })),
        },
        {
          path: 'contact',
          lazy: () =>
            import('./pages/Contact').then((m) => ({ Component: m.default })),
        },
        {
          path: 'privacy',
          lazy: () =>
            import('./pages/PrivacyPolicy').then((m) => ({
              Component: m.default,
            })),
        },
        {
          path: 'terms',
          lazy: () =>
            import('./pages/TermsOfService').then((m) => ({
              Component: m.default,
            })),
        },
        {
          path: '404',
          lazy: () =>
            import('./pages/NotFound').then((m) => ({ Component: m.default })),
        },
      ],
    },
    {
      path: '*',
      element: <Navigate to="/404" replace />,
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  }
);
