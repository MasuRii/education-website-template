import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Spinner from '../Spinner';

describe('Spinner Component', () => {
  it('renders correctly with default props', () => {
    render(<Spinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('applies correct size classes', () => {
    const { rerender } = render(<Spinner size="sm" />);
    // Check if the icon has the sm class. Loader2 is the first child.
    expect(document.querySelector('.w-4.h-4')).toBeInTheDocument();

    rerender(<Spinner size="lg" />);
    expect(document.querySelector('.w-8.h-8')).toBeInTheDocument();

    rerender(<Spinner size="xl" />);
    expect(document.querySelector('.w-12.h-12')).toBeInTheDocument();
  });

  it('applies correct variant classes', () => {
    const { rerender } = render(<Spinner variant="primary" />);
    expect(document.querySelector('.text-primary-600')).toBeInTheDocument();

    rerender(<Spinner variant="secondary" />);
    expect(document.querySelector('.text-secondary-600')).toBeInTheDocument();

    rerender(<Spinner variant="white" />);
    expect(document.querySelector('.text-white')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<Spinner className="custom-spinner" />);
    expect(screen.getByRole('status')).toHaveClass('custom-spinner');
  });
});
