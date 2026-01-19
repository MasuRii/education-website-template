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
    fireEvent.click(screen.getAllByText('Development')[0]!);

    expect(onFilterChange).toHaveBeenCalledWith({
      ...initialFilters,
      categories: ['1'],
    });
  });

  it('calls onFilterChange when a category is removed', () => {
    const onFilterChange = vi.fn();
    const activeFilters = { ...initialFilters, categories: ['1'] };
    render(
      <FilterBar
        categories={mockCategories}
        activeFilters={activeFilters}
        currentSort="popular"
        onFilterChange={onFilterChange}
        onSortChange={() => {}}
        onClearFilters={() => {}}
      />
    );

    fireEvent.click(screen.getByText('Category'));
    fireEvent.click(screen.getAllByText('Development')[0]!);

    expect(onFilterChange).toHaveBeenCalledWith({
      ...initialFilters,
      categories: [],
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
    const onClearFilters = vi.fn();
    render(
      <FilterBar
        categories={mockCategories}
        activeFilters={{ ...initialFilters, categories: ['1'] }}
        currentSort="popular"
        onFilterChange={() => {}}
        onSortChange={() => {}}
        onClearFilters={onClearFilters}
      />
    );

    const filterButton = screen.getByText(/filters/i);
    fireEvent.click(filterButton);

    expect(
      screen.getByRole('heading', { name: 'Filters' })
    ).toBeInTheDocument();
    expect(screen.getByText('Apply Filters')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Reset'));
    expect(onClearFilters).toHaveBeenCalled();

    fireEvent.click(screen.getByText('Apply Filters'));
  });

  it('calls onFilterChange when a level is toggled', () => {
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

    fireEvent.click(screen.getByText('Level'));
    fireEvent.click(screen.getAllByText('Beginner')[0]!);

    expect(onFilterChange).toHaveBeenCalledWith({
      ...initialFilters,
      levels: ['beginner'],
    });
  });

  it('calls onFilterChange when a level is removed', () => {
    const onFilterChange = vi.fn();
    const activeFilters = { ...initialFilters, levels: ['beginner'] };
    render(
      <FilterBar
        categories={mockCategories}
        activeFilters={activeFilters}
        currentSort="popular"
        onFilterChange={onFilterChange}
        onSortChange={() => {}}
        onClearFilters={() => {}}
      />
    );

    fireEvent.click(screen.getByText('Level'));
    fireEvent.click(screen.getAllByText('Beginner')[0]!);

    expect(onFilterChange).toHaveBeenCalledWith({
      ...initialFilters,
      levels: [],
    });
  });

  it('calls onFilterChange when a price range is toggled', () => {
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

    fireEvent.click(screen.getByText('Price'));
    fireEvent.click(screen.getAllByText('Free')[0]!);

    expect(onFilterChange).toHaveBeenCalledWith({
      ...initialFilters,
      prices: ['free'],
    });
  });

  it('calls onFilterChange when a price range is removed', () => {
    const onFilterChange = vi.fn();
    const activeFilters = { ...initialFilters, prices: ['free'] };
    render(
      <FilterBar
        categories={mockCategories}
        activeFilters={activeFilters}
        currentSort="popular"
        onFilterChange={onFilterChange}
        onSortChange={() => {}}
        onClearFilters={() => {}}
      />
    );

    fireEvent.click(screen.getByText('Price'));
    fireEvent.click(screen.getAllByText('Free')[0]!);

    expect(onFilterChange).toHaveBeenCalledWith({
      ...initialFilters,
      prices: [],
    });
  });

  it('calls onFilterChange when a rating is selected', () => {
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

    fireEvent.click(screen.getByText('Ratings'));
    fireEvent.click(screen.getByText('4.5+ Stars'));

    expect(onFilterChange).toHaveBeenCalledWith({
      ...initialFilters,
      ratings: 4.5,
    });
  });

  it('displays labels for level and price in summary', () => {
    const activeFilters = {
      ...initialFilters,
      levels: ['beginner'],
      prices: ['free'],
    };
    render(
      <FilterBar
        categories={mockCategories}
        activeFilters={activeFilters}
        currentSort="popular"
        onFilterChange={() => {}}
        onSortChange={() => {}}
        onClearFilters={() => {}}
      />
    );

    // Filter labels appear in the active summary on desktop
    expect(screen.getAllByText('Beginner').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Free').length).toBeGreaterThan(0);
  });

  it('allows removing category filter from the summary', () => {
    const onFilterChange = vi.fn();
    const activeFilters = {
      ...initialFilters,
      categories: ['1'],
    };
    const { container } = render(
      <FilterBar
        categories={mockCategories}
        activeFilters={activeFilters}
        currentSort="popular"
        onFilterChange={onFilterChange}
        onSortChange={() => {}}
        onClearFilters={() => {}}
      />
    );

    const xButton = container.querySelector('.lucide-x.cursor-pointer');
    fireEvent.click(xButton!);
    expect(onFilterChange).toHaveBeenCalledWith(
      expect.objectContaining({ categories: [] })
    );
  });

  it('allows removing level and price filters from the summary', () => {
    const onFilterChange = vi.fn();
    const activeFilters = {
      ...initialFilters,
      levels: ['beginner'],
      prices: ['free'],
    };
    const { container } = render(
      <FilterBar
        categories={mockCategories}
        activeFilters={activeFilters}
        currentSort="popular"
        onFilterChange={onFilterChange}
        onSortChange={() => {}}
        onClearFilters={() => {}}
      />
    );

    const xButtons = container.querySelectorAll('.lucide-x.cursor-pointer');

    // Index 0 is level (since categories is empty in this test)
    fireEvent.click(xButtons[0]!);
    expect(onFilterChange).toHaveBeenCalledWith(
      expect.objectContaining({ levels: [] })
    );

    // Index 1 is price
    fireEvent.click(xButtons[1]!);
    expect(onFilterChange).toHaveBeenCalledWith(
      expect.objectContaining({ prices: [] })
    );
  });
});
