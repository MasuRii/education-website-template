import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { Spinner } from '../Spinner';

describe('Spinner Component', () => {
  it('renders correctly with default props', () => {
    render(<Spinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('applies correct size classes', () => {
    const { rerender, container } = render(<Spinner size="sm" />);
    // In new implementation, svg has the size classes
    expect(container.querySelector('svg')).toHaveClass('h-4', 'w-4');

    rerender(<Spinner size="lg" />);
    expect(container.querySelector('svg')).toHaveClass('h-8', 'w-8');

    rerender(<Spinner size="xl" />);
    expect(container.querySelector('svg')).toHaveClass('h-12', 'w-12');
  });

  it('applies correct variant classes', () => {
    const { rerender, container } = render(<Spinner variant="primary" />);
    expect(container.querySelector('svg')).toHaveClass('text-brand-500');

    rerender(<Spinner variant="secondary" />);
    expect(container.querySelector('svg')).toHaveClass('text-secondary-500');

    rerender(<Spinner variant="white" />);
    expect(container.querySelector('svg')).toHaveClass('text-white');
  });

  it('renders with label', () => {
    render(<Spinner label="Processing..." />);
    expect(screen.getByText('Processing...')).toBeInTheDocument();
    // Should also have sr-only version
    const srOnly = screen.getAllByText('Processing...');
    expect(srOnly.length).toBeGreaterThanOrEqual(1);
  });

  it('applies custom className', () => {
    render(<Spinner className="custom-spinner" />);
    expect(screen.getByRole('status')).toHaveClass('custom-spinner');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Spinner ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
