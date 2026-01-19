import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { Progress } from '../Progress';

describe('Progress', () => {
  it('renders correctly with default props', () => {
    render(<Progress value={50} />);
    const progressbar = screen.getByRole('progressbar');
    expect(progressbar).toBeInTheDocument();
    expect(progressbar).toHaveAttribute('aria-valuenow', '50');
  });

  it('calculates percentage correctly', () => {
    render(<Progress value={25} max={100} />);
    const progressbar = screen.getByRole('progressbar');
    expect(progressbar).toHaveAttribute('aria-valuenow', '25');
  });

  it('applies size classes correctly', () => {
    const { rerender } = render(<Progress size="sm" />);
    expect(screen.getByRole('progressbar')).toHaveClass('h-1');

    rerender(<Progress size="lg" />);
    expect(screen.getByRole('progressbar')).toHaveClass('h-4');
  });

  it('renders label and value when requested', () => {
    render(<Progress value={75} label="Loading..." showValue />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('handles out of bounds values', () => {
    const { rerender } = render(<Progress value={150} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '150'
    );

    rerender(<Progress value={-50} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '-50'
    );
  });

  it('applies striped and animated classes', () => {
    // Note: animated requires striped to be true in our implementation
    const { container } = render(<Progress striped animated />);
    const indicator = container.querySelector('.animate-progress-stripe');
    expect(indicator).toBeInTheDocument();
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Progress ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
