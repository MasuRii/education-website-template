import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import Rating from '../Rating';

describe('Rating', () => {
  it('renders correctly with default maxRating', () => {
    const { container } = render(<Rating rating={3} />);
    // Total star containers should be 5
    const stars = container.querySelectorAll('.relative');
    expect(stars.length).toBe(5);

    // Each star container should have 2 svgs (background and foreground)
    const svgs = container.querySelectorAll('svg');
    expect(svgs.length).toBe(10);
  });

  it('renders correctly with custom maxRating', () => {
    const { container } = render(<Rating rating={4} maxRating={10} />);
    const stars = container.querySelectorAll('.relative');
    expect(stars.length).toBe(10);
  });

  it('shows rating text when showText is true', () => {
    render(<Rating rating={4.2} showText precision={0.5} />);
    expect(screen.getByText('4.2')).toBeInTheDocument();
  });

  it('hides rating text when showText is false', () => {
    render(<Rating rating={4.2} showText={false} />);
    expect(screen.queryByText('4.2')).not.toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(
      <Rating rating={5} className="custom-rating" />
    );
    expect(container.firstChild).toHaveClass('custom-rating');
  });

  it('applies size classes correctly', () => {
    const { container, rerender } = render(<Rating rating={5} size="sm" />);
    // Check background star size
    const firstSvg = container.querySelector('svg');
    if (!firstSvg) throw new Error('Svg not found');
    expect(firstSvg).toHaveClass('w-4');

    rerender(<Rating rating={5} size="md" />);
    const secondSvg = container.querySelector('svg');
    if (!secondSvg) throw new Error('Svg not found');
    expect(secondSvg).toHaveClass('w-5');

    rerender(<Rating rating={5} size="lg" />);
    const thirdSvg = container.querySelector('svg');
    if (!thirdSvg) throw new Error('Svg not found');
    expect(thirdSvg).toHaveClass('w-6');
  });

  describe('Interactive mode', () => {
    it('calls onChange when a star is clicked', () => {
      const onChange = vi.fn();
      const { container } = render(
        <Rating rating={0} readOnly={false} onChange={onChange} />
      );

      const stars = container.querySelectorAll('[role="button"]');
      const targetStar = stars[2];
      if (!targetStar) throw new Error('Target star not found');
      fireEvent.click(targetStar); // Click 3rd star

      expect(onChange).toHaveBeenCalledWith(3);
    });

    it('handles half-star precision clicking', () => {
      const onChange = vi.fn();
      const { container } = render(
        <Rating
          rating={0}
          readOnly={false}
          onChange={onChange}
          precision={0.5}
        />
      );

      const stars = container.querySelectorAll('[role="button"]');
      const thirdStar = stars[2] as HTMLElement;
      if (!thirdStar) throw new Error('Third star not found');

      // Mock getBoundingClientRect for the star
      thirdStar.getBoundingClientRect = vi.fn(() => ({
        left: 0,
        width: 40,
        top: 0,
        height: 40,
        bottom: 40,
        right: 40,
        x: 0,
        y: 0,
        toJSON: () => {},
      }));

      // Click on the left half
      fireEvent.click(thirdStar, { clientX: 10 });
      expect(onChange).toHaveBeenCalledWith(2.5);

      // Click on the right half
      fireEvent.click(thirdStar, { clientX: 30 });
      expect(onChange).toHaveBeenCalledWith(3);
    });

    it('updates hover value on mouse move with 0.5 precision', () => {
      const onChange = vi.fn();
      render(
        <Rating
          rating={0}
          readOnly={false}
          onChange={onChange}
          precision={0.5}
          showText
        />
      );

      const stars = screen.getAllByRole('button');
      const secondStar = stars[1] as HTMLElement;
      if (!secondStar) throw new Error('Second star not found');

      secondStar.getBoundingClientRect = vi.fn(() => ({
        left: 0,
        width: 40,
        top: 0,
        height: 40,
        bottom: 40,
        right: 40,
        x: 0,
        y: 0,
        toJSON: () => {},
      }));

      // Hover over left half of 2nd star
      fireEvent.mouseMove(secondStar, { clientX: 10 });
      expect(screen.getByText('1.5')).toBeInTheDocument();

      // Hover over right half of 2nd star
      fireEvent.mouseMove(secondStar, { clientX: 30 });
      expect(screen.getByText('2.0')).toBeInTheDocument();

      // Mouse leave resets to original rating
      const ratingContainer = screen.getByText('2.0').parentElement;
      if (!ratingContainer) throw new Error('Rating container not found');
      fireEvent.mouseLeave(ratingContainer);
      expect(screen.getByText('0.0')).toBeInTheDocument();
    });

    it('is not interactive when readOnly is true', () => {
      const onChange = vi.fn();
      const { container } = render(
        <Rating rating={2} readOnly={true} onChange={onChange} />
      );

      const stars = container.querySelectorAll('.relative');
      const targetStar = stars[3];
      if (!targetStar) throw new Error('Target star not found');
      fireEvent.click(targetStar);

      expect(onChange).not.toHaveBeenCalled();
      expect(
        container.querySelector('[role="button"]')
      ).not.toBeInTheDocument();
    });

    it('handles keyboard interaction (Enter/Space)', () => {
      const onChange = vi.fn();
      render(<Rating rating={0} readOnly={false} onChange={onChange} />);

      const stars = screen.getAllByRole('button');
      const targetStar = stars[2];
      if (!targetStar) throw new Error('Target star not found');

      fireEvent.keyDown(targetStar, { key: 'Enter' });
      expect(onChange).toHaveBeenCalledWith(3);

      fireEvent.keyDown(targetStar, { key: ' ', code: 'Space' });
      expect(onChange).toHaveBeenCalledWith(3);
    });

    it('handles arrow key navigation', () => {
      const onChange = vi.fn();
      render(<Rating rating={3} readOnly={false} onChange={onChange} />);

      const stars = screen.getAllByRole('button');
      const targetStar = stars[2];
      if (!targetStar) throw new Error('Target star not found');

      fireEvent.keyDown(targetStar, { key: 'ArrowRight' });
      expect(onChange).toHaveBeenCalledWith(4);

      fireEvent.keyDown(targetStar, { key: 'ArrowLeft' });
      expect(onChange).toHaveBeenCalledWith(2);
    });
  });
});
