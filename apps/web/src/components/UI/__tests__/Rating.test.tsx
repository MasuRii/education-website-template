import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import Rating from '../Rating';

describe('Rating', () => {
  it('renders correctly with default maxRating', () => {
    const { container } = render(<Rating rating={3} />);
    // Total stars should be 5
    const svgs = container.querySelectorAll('svg');
    expect(svgs.length).toBe(5);
    
    // 3 full stars (yellow), 2 empty stars (gray)
    const fullStars = container.querySelectorAll('.fill-yellow-400');
    const emptyStars = container.querySelectorAll('.fill-gray-300');
    
    expect(fullStars.length).toBe(3);
    expect(emptyStars.length).toBe(2);
  });

  it('renders correctly with custom maxRating', () => {
    const { container } = render(<Rating rating={4} maxRating={10} />);
    const svgs = container.querySelectorAll('svg');
    expect(svgs.length).toBe(10);
    
    const fullStars = container.querySelectorAll('.fill-yellow-400');
    const emptyStars = container.querySelectorAll('.fill-gray-300');
    
    expect(fullStars.length).toBe(4);
    expect(emptyStars.length).toBe(6);
  });

  it('renders half stars correctly', () => {
    const { container } = render(<Rating rating={3.5} />);
    // 3 full stars + 1 half star (which consists of 2 stars) + 1 empty star
    // Wait, let's look at the implementation of half star again.
    /*
    {hasHalfStar && (
      <div className="relative">
        <Star className={cn(starSize, 'text-gray-300 fill-gray-300', starClassName)} />
        <div className="absolute inset-0 overflow-hidden w-1/2">
          <Star className={cn(starSize, 'fill-yellow-400 text-yellow-400', starClassName)} />
        </div>
      </div>
    )}
    */
    // So half star adds 2 svgs.
    // fullStars = 3 -> 3 svgs
    // emptyStars = 5 - 3 - 1 = 1 -> 1 svg
    // halfStar -> 2 svgs
    // Total svgs = 3 + 1 + 2 = 6
    
    const svgs = container.querySelectorAll('svg');
    expect(svgs.length).toBe(6);

    const yellowStars = container.querySelectorAll('.fill-yellow-400');
    const grayStars = container.querySelectorAll('.fill-gray-300');
    
    // 3 full yellow + 1 half yellow = 4 yellow
    expect(yellowStars.length).toBe(4);
    // 1 empty gray + 1 half gray = 2 gray
    expect(grayStars.length).toBe(2);
  });

  it('shows rating text when showText is true', () => {
    render(<Rating rating={4.2} showText />);
    expect(screen.getByText('4.2')).toBeInTheDocument();
  });

  it('hides rating text when showText is false', () => {
    render(<Rating rating={4.2} showText={false} />);
    expect(screen.queryByText('4.2')).not.toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<Rating rating={5} className="custom-rating" />);
    expect(container.firstChild).toHaveClass('custom-rating');
  });

  it('applies size classes correctly', () => {
    const { container, rerender } = render(<Rating rating={5} size="sm" />);
    expect(container.querySelector('svg')).toHaveClass('w-3');
    
    rerender(<Rating rating={5} size="md" />);
    expect(container.querySelector('svg')).toHaveClass('w-4');
    
    rerender(<Rating rating={5} size="lg" />);
    expect(container.querySelector('svg')).toHaveClass('w-5');
  });

  it('handles ratings greater than maxRating by capping full stars', () => {
    const { container } = render(<Rating rating={10} maxRating={5} />);
    const fullStars = container.querySelectorAll('.fill-yellow-400');
    expect(fullStars.length).toBe(5);
  });

  it('handles negative ratings by rendering only empty stars', () => {
    const { container } = render(<Rating rating={-1} />);
    const fullStars = container.querySelectorAll('.fill-yellow-400');
    const emptyStars = container.querySelectorAll('.fill-gray-300');
    expect(fullStars.length).toBe(0);
    expect(emptyStars.length).toBe(5);
  });
});
