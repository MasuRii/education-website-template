import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { CircularProgress } from '../CircularProgress';

describe('CircularProgress', () => {
  it('renders correctly with default props', () => {
    render(<CircularProgress value={50} />);
    const progressbar = screen.getByRole('progressbar');
    expect(progressbar).toBeInTheDocument();
    expect(progressbar).toHaveAttribute('aria-valuenow', '50');
  });

  it('calculates percentage correctly', () => {
    render(<CircularProgress value={25} max={100} />);
    const progressbar = screen.getByRole('progressbar');
    expect(progressbar).toHaveAttribute('aria-valuenow', '25');
  });

  it('applies size classes correctly', () => {
    const { rerender } = render(<CircularProgress size="sm" />);
    expect(screen.getByRole('progressbar')).toHaveClass('h-8 w-8');

    rerender(<CircularProgress size="lg" />);
    expect(screen.getByRole('progressbar')).toHaveClass('h-16 w-16');
  });

  it('renders label and value when requested', () => {
    render(<CircularProgress value={75} label="Progress" showValue />);
    expect(screen.getByLabelText('Progress')).toBeInTheDocument();
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('handles out of bounds values', () => {
    const { rerender } = render(<CircularProgress value={150} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '150'
    );

    rerender(<CircularProgress value={-50} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '-50'
    );
  });

  it('applies variant classes correctly', () => {
    const { container } = render(<CircularProgress variant="success" />);
    const circle = container.querySelector('.stroke-success');
    expect(circle).toBeInTheDocument();
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<CircularProgress ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
