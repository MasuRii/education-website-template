import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import PageTransition from '../PageTransition';

describe('PageTransition', () => {
  it('renders children correctly', () => {
    render(
      <PageTransition>
        <div data-testid="page-content">Hello World</div>
      </PageTransition>
    );
    
    expect(screen.getByTestId('page-content')).toBeInTheDocument();
    expect(screen.getByText('Hello World')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(
      <PageTransition className="custom-class">
        <div>Content</div>
      </PageTransition>
    );
    
    const container = screen.getByText('Content').parentElement;
    expect(container).toHaveClass('custom-class');
  });
});
