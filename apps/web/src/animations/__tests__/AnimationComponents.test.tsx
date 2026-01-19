import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import {
  FadeIn,
  PresenceChild,
  PressAnimation,
  Shimmer,
  SlideIn,
  StaggerContainer,
} from '../index';

describe('Animation Components', () => {
  describe('FadeIn', () => {
    it('renders children correctly', () => {
      render(<FadeIn>Fade me in</FadeIn>);
      expect(screen.getByText('Fade me in')).toBeInTheDocument();
    });

    it('applies custom className', () => {
      const { container } = render(
        <FadeIn className="custom-fade">Content</FadeIn>
      );
      expect(container.firstChild).toHaveClass('custom-fade');
    });
  });

  describe('SlideIn', () => {
    it('renders children correctly', () => {
      render(<SlideIn>Slide me in</SlideIn>);
      expect(screen.getByText('Slide me in')).toBeInTheDocument();
    });

    it('applies custom className', () => {
      const { container } = render(
        <SlideIn className="custom-slide">Content</SlideIn>
      );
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
      const { container } = render(
        <StaggerContainer className="custom-stagger">Content</StaggerContainer>
      );
      expect(container.firstChild).toHaveClass('custom-stagger');
    });
  });

  describe('PresenceChild', () => {
    it('renders children correctly', () => {
      render(<PresenceChild>Present me</PresenceChild>);
      expect(screen.getByText('Present me')).toBeInTheDocument();
    });

    it('applies custom className', () => {
      const { container } = render(
        <PresenceChild className="custom-presence">Content</PresenceChild>
      );
      expect(container.firstChild).toHaveClass('custom-presence');
    });

    it('accepts different variants', () => {
      const { rerender } = render(
        <PresenceChild variant="layout">Layout</PresenceChild>
      );
      expect(screen.getByText('Layout')).toBeInTheDocument();

      rerender(<PresenceChild variant="list">List</PresenceChild>);
      expect(screen.getByText('List')).toBeInTheDocument();
    });
  });

  describe('PressAnimation', () => {
    it('renders children correctly', () => {
      render(<PressAnimation>Press me</PressAnimation>);
      expect(screen.getByText('Press me')).toBeInTheDocument();
    });

    it('applies custom className', () => {
      const { container } = render(
        <PressAnimation className="custom-press">Content</PressAnimation>
      );
      expect(container.firstChild).toHaveClass('custom-press');
    });
  });

  describe('Shimmer', () => {
    it('renders correctly', () => {
      const { container } = render(<Shimmer />);
      expect(container.firstChild).toBeInTheDocument();
      expect(container.firstChild).toHaveClass('absolute', 'inset-0');
    });

    it('applies custom className', () => {
      const { container } = render(<Shimmer className="custom-shimmer" />);
      expect(container.firstChild).toHaveClass('custom-shimmer');
    });
  });
});
