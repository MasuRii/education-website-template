import { render } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { CardSkeleton,Skeleton } from '../Skeleton';

describe('Skeleton Component', () => {
  it('renders correctly with default props', () => {
    const { container } = render(<Skeleton />);
    const skeleton = container.firstChild;
    expect(skeleton).toHaveClass('animate-pulse', 'rounded-md', 'bg-neutral-200');
  });

  it('renders correctly with circle variant', () => {
    const { container } = render(<Skeleton variant="circle" />);
    const skeleton = container.firstChild;
    expect(skeleton).toHaveClass('rounded-full');
  });

  it('renders correctly with text variant', () => {
    const { container } = render(<Skeleton variant="text" />);
    const skeleton = container.firstChild;
    expect(skeleton).toHaveClass('rounded-sm', 'h-[1em]');
  });

  it('renders correctly with wave animation', () => {
    const { container } = render(<Skeleton animation="wave" />);
    const skeleton = container.firstChild as HTMLElement;
    // Wave animation doesn't use animate-pulse in our implementation
    expect(skeleton).not.toHaveClass('animate-pulse');
    // It should have a child motion.div for the wave effect
    expect(skeleton.querySelector('div')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<Skeleton className="custom-skeleton" />);
    expect(container.firstChild).toHaveClass('custom-skeleton');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Skeleton ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe('CardSkeleton Component', () => {
  it('renders correctly', () => {
    const { container } = render(<CardSkeleton />);
    expect(container.firstChild).toHaveClass('rounded-xl', 'border');
    // CardSkeleton uses wave by default, which creates motion.divs
    const waveDivs = container.querySelectorAll('div[style*="background: linear-gradient"]');
    // There are 7 skeletons in CardSkeleton
    expect(waveDivs.length).toBeGreaterThanOrEqual(1);
  });

  it('applies custom className', () => {
    const { container } = render(<CardSkeleton className="custom-card-skeleton" />);
    expect(container.firstChild).toHaveClass('custom-card-skeleton');
  });
});
