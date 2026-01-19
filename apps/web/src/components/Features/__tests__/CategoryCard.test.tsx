import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { Category } from '../../../types';
import CategoryCard from '../CategoryCard';

const mockCategory: Category = {
  id: '1',
  name: 'Web Development',
  slug: 'web-development',
  description: 'Learn to build modern websites.',
  icon: 'code',
  color: 'blue',
  courseCount: 10,
};

describe('CategoryCard Component', () => {
  it('renders correctly', () => {
    render(
      <MemoryRouter>
        <CategoryCard category={mockCategory} />
      </MemoryRouter>
    );

    expect(screen.getByText('Web Development')).toBeInTheDocument();
    expect(
      screen.getByText('Learn to build modern websites.')
    ).toBeInTheDocument();
    expect(screen.getByText('10 Courses')).toBeInTheDocument();
  });

  it('links to the correct categoryId', () => {
    render(
      <MemoryRouter>
        <CategoryCard category={mockCategory} />
      </MemoryRouter>
    );

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/courses?categoryId=1');
  });

  it('uses default icon and color if not provided or invalid', () => {
    const invalidCategory: Category = {
      ...mockCategory,
      icon: 'invalid-icon',
      color: 'invalid-color',
    };

    render(
      <MemoryRouter>
        <CategoryCard category={invalidCategory} />
      </MemoryRouter>
    );

    // Should still render without crashing.
    // We can check if it uses the default blue color class.
    const iconContainer =
      screen.getByText('Web Development').previousElementSibling;
    expect(iconContainer).toHaveClass('bg-blue-50');
  });
});
