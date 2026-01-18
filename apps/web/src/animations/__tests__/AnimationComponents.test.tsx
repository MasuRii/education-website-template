import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import { FadeIn, SlideIn, StaggerContainer } from '../index';

describe('Animation Components', () => {
  describe('FadeIn', () => {
    it('renders children correctly', () => {
      render(<FadeIn>Fade me in</FadeIn>);
      expect(screen.getByText('Fade me in')).toBeInTheDocument();
    });

    it('applies custom className', () => {
      const { container } = render(<FadeIn className="custom-fade">Content</FadeIn>);
      expect(container.firstChild).toHaveClass('custom-fade');
    });
  });

  describe('SlideIn', () => {
    it('renders children correctly', () => {
      render(<SlideIn>Slide me in</SlideIn>);
      expect(screen.getByText('Slide me in')).toBeInTheDocument();
    });

    it('applies custom className', () => {
      const { container } = render(<SlideIn className="custom-slide">Content</SlideIn>);
      expect(container.firstChild).toHaveClass('custom-slide');
    });
  });

  describe('StaggerContainer', () => {
    it('renders children correctly', () => {
      render(
        <StaggerContainer>
          <div>Item 1</div>
          <div>Item 2</div>
        </StaggerContainer>
      );
      expect(screen.getByText('Item 1')).toBeInTheDocument();
      expect(screen.getByText('Item 2')).toBeInTheDocument();
    });

    it('applies custom className', () => {
      const { container } = render(<StaggerContainer className="custom-stagger">Content</StaggerContainer>);
      expect(container.firstChild).toHaveClass('custom-stagger');
    });
  });
});
