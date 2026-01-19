import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { HoverCard } from '../Card';

describe('HoverCard', () => {
  it('renders children correctly', () => {
    render(<HoverCard>Hover Card Content</HoverCard>);
    expect(screen.getByText('Hover Card Content')).toBeInTheDocument();
  });

  it('applies hover shadow classes', () => {
    render(<HoverCard>Hover Card</HoverCard>);
    const card = screen.getByText('Hover Card');
    expect(card).toHaveClass('hover:shadow-xl');
  });

  it('passes other props to Card', () => {
    render(<HoverCard variant="glass">Glass Hover Card</HoverCard>);
    expect(screen.getByText('Glass Hover Card')).toHaveClass('bg-surface-primary/70');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<HoverCard ref={ref}>Ref Hover Card</HoverCard>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
