import { render, screen } from '@testing-library/react';
import { Search } from 'lucide-react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { EmptyState } from '../EmptyState';

describe('EmptyState', () => {
  const defaultProps = {
    title: 'No results found',
    description:
      'Try adjusting your search or filters to find what you are looking for.',
  };

  it('renders title and description correctly', () => {
    render(<EmptyState {...defaultProps} />);
    expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
    expect(screen.getByText(defaultProps.description)).toBeInTheDocument();
  });

  it('renders icon when provided', () => {
    render(
      <EmptyState
        {...defaultProps}
        icon={<Search data-testid="search-icon" />}
      />
    );
    expect(screen.getByTestId('search-icon')).toBeInTheDocument();
  });

  it('renders illustration when provided', () => {
    const Illustration = (
      <div data-testid="custom-illustration">Illustration</div>
    );
    render(<EmptyState {...defaultProps} illustration={Illustration} />);
    expect(screen.getByTestId('custom-illustration')).toBeInTheDocument();
  });

  it('prioritizes illustration over icon', () => {
    const Illustration = (
      <div data-testid="custom-illustration">Illustration</div>
    );
    render(
      <EmptyState
        {...defaultProps}
        icon={<Search data-testid="search-icon" />}
        illustration={Illustration}
      />
    );
    expect(screen.getByTestId('custom-illustration')).toBeInTheDocument();
    expect(screen.queryByTestId('search-icon')).not.toBeInTheDocument();
  });

  it('renders action when provided', () => {
    const Action = <button>Clear Filters</button>;
    render(<EmptyState {...defaultProps} action={Action} />);
    expect(
      screen.getByRole('button', { name: /clear filters/i })
    ).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const customClass = 'mt-10';
    const { container } = render(
      <EmptyState {...defaultProps} className={customClass} />
    );
    expect(container.firstChild).toHaveClass(customClass);
  });
});
