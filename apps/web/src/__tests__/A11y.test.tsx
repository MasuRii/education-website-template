import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';

import { Button } from '../components/UI/Button';
import { Card } from '../components/UI/Card';
import { Input } from '../components/UI/Input';
import Courses from '../pages/Courses';
import Landing from '../pages/Landing';
import Login from '../pages/Login';
import Register from '../pages/Register';

// Mock api to prevent network errors
vi.mock('../services/api', () => ({
  default: {
    get: vi.fn(() => Promise.resolve({ data: [] })),
    interceptors: {
      response: { use: vi.fn() },
    },
  },
  fetchWithCache: vi.fn(() => Promise.resolve([])),
}));

// Mock hooks
vi.mock('../hooks/useCourses', () => ({
  useCourses: vi.fn(() => ({
    courses: [],
    loading: false,
    error: null,
    totalCount: 0,
  })),
}));

vi.mock('../hooks/useFetch', () => ({
  useFetch: vi.fn(() => ({
    data: [],
    loading: false,
    error: null,
    refetch: vi.fn(),
  })),
}));

vi.mock('../hooks/useCategories', () => ({
  useCategories: vi.fn(() => ({
    categories: [],
    loading: false,
    error: null,
  })),
}));

vi.mock('../services/categoryService', () => ({
  fetchCategories: vi.fn(async () => []),
  default: {
    fetchCategories: vi.fn(async () => []),
  },
}));

vi.mock('../store/useCourseStore', () => ({
  useCourseStore: vi.fn(() => ({
    courses: [],
    isLoading: false,
    initialized: true,
    error: null,
    loadCourses: vi.fn(),
    searchQuery: '',
    setSearchQuery: vi.fn(),
    filters: {
      categoryId: null,
      level: null,
      priceTypes: [],
      rating: null,
    },
    setFilters: vi.fn(),
  })),
}));

vi.mock('../store/useCartStore', () => {
  const mock = {
    addItem: vi.fn(),
    items: [],
  };
  return {
    useCartStore: vi.fn((fn) => (fn ? fn(mock) : mock)),
  };
});

vi.mock('../store/useUserStore', () => {
  const mock = {
    user: null,
    login: vi.fn(),
    hasHydrated: true,
  };
  return {
    useUserStore: vi.fn((fn) => (fn ? fn(mock) : mock)),
  };
});

describe('Accessibility tests', () => {
  it('Landing page should have no a11y violations', async () => {
    const { container } = render(
      <MemoryRouter>
        <Landing />
      </MemoryRouter>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('Login page should have no a11y violations', async () => {
    const { container } = render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('Register page should have no a11y violations', async () => {
    const { container } = render(
      <MemoryRouter>
        <Register />
      </MemoryRouter>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('Courses page should have no a11y violations', async () => {
    const { container } = render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  describe('UI Components', () => {
    it('Button should have no a11y violations', async () => {
      const { container } = render(<Button>Click me</Button>);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('Card should have no a11y violations', async () => {
      const { container } = render(
        <Card>
          <div>Card content</div>
        </Card>
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('Input should have no a11y violations', async () => {
      const { container } = render(
        <Input label="Email" placeholder="Enter email" id="email" />
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });
});
