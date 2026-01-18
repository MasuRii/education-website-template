import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { ScrollTrigger } from '../ScrollTrigger';

describe('ScrollTrigger', () => {
  it('renders children correctly', () => {
    render(<ScrollTrigger>Reveal me</ScrollTrigger>);
    expect(screen.getByText('Reveal me')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(
      <ScrollTrigger className="custom-scroll">Content</ScrollTrigger>
    );
    expect(container.firstChild).toHaveClass('custom-scroll');
  });

  it('renders with different animation types', () => {
    const { rerender } = render(
      <ScrollTrigger animation="slideUp">Slide Up</ScrollTrigger>
    );
    expect(screen.getByText('Slide Up')).toBeInTheDocument();

    rerender(<ScrollTrigger animation="scale">Scale</ScrollTrigger>);
    expect(screen.getByText('Scale')).toBeInTheDocument();
  });
});
