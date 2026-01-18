import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import FilterBar, { FilterState } from '../FilterBar';

const mockCategories = [
  { id: '1', name: 'Development' },
  { id: '2', name: 'Design' },
];

const initialFilters: FilterState = {
  categories: [],
  levels: [],
  prices: [],
  ratings: null,
};

describe('FilterBar Component', () => {
  it('renders correctly', () => {
    render(
      <FilterBar
        categories={mockCategories}
        activeFilters={initialFilters}
        currentSort="popular"
        onFilterChange={() => {}}
        onSortChange={() => {}}
        onClearFilters={() => {}}
      />
    );

    expect(screen.getByText('Category')).toBeInTheDocument();
    expect(screen.getByText('Level')).toBeInTheDocument();
    expect(screen.getByText('Price')).toBeInTheDocument();
    expect(screen.getByText('Most Popular')).toBeInTheDocument();
  });

  it('calls onFilterChange when a category is toggled', () => {
    const onFilterChange = vi.fn();
    render(
      <FilterBar
        categories={mockCategories}
        activeFilters={initialFilters}
        currentSort="popular"
        onFilterChange={onFilterChange}
        onSortChange={() => {}}
        onClearFilters={() => {}}
      />
    );

    fireEvent.click(screen.getByText('Category'));
    fireEvent.click(screen.getByText('Development'));

    expect(onFilterChange).toHaveBeenCalledWith({
      ...initialFilters,
      categories: ['1'],
    });
  });

  it('calls onSortChange when sort is changed', () => {
    const onSortChange = vi.fn();
    render(
      <FilterBar
        categories={mockCategories}
        activeFilters={initialFilters}
        currentSort="popular"
        onFilterChange={() => {}}
        onSortChange={onSortChange}
        onClearFilters={() => {}}
      />
    );

    fireEvent.click(screen.getByText('Most Popular'));
    fireEvent.click(screen.getByText('Newest'));

    expect(onSortChange).toHaveBeenCalledWith('newest');
  });

  it('calls onClearFilters when clear all is clicked', () => {
    const onClearFilters = vi.fn();
    const activeFilters = { ...initialFilters, categories: ['1'] };
    render(
      <FilterBar
        categories={mockCategories}
        activeFilters={activeFilters}
        currentSort="popular"
        onFilterChange={() => {}}
        onSortChange={() => {}}
        onClearFilters={onClearFilters}
      />
    );

    fireEvent.click(screen.getByText('Clear all'));
    expect(onClearFilters).toHaveBeenCalled();
  });

  it('toggles mobile filters', () => {
    render(
      <FilterBar
        categories={mockCategories}
        activeFilters={initialFilters}
        currentSort="popular"
        onFilterChange={() => {}}
        onSortChange={() => {}}
        onClearFilters={() => {}}
      />
    );

    const filterButton = screen.getByText(/filters/i);
    fireEvent.click(filterButton);

    expect(screen.getByRole('heading', { name: 'Filters' })).toBeInTheDocument();
  });
});
