import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';

import Badge from '../Badge';

describe('Badge', () => {
  it('renders children correctly', () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('applies default classes', () => {
    const { container } = render(<Badge>Default</Badge>);
    const badge = container.firstChild as HTMLElement;
    expect(badge).toHaveClass('bg-surface-tertiary');
    expect(badge).toHaveClass('px-2.5');
    expect(badge).toHaveClass('rounded-full');
  });

  it('applies variant classes correctly', () => {
    const { rerender, container } = render(
      <Badge variant="primary">Primary</Badge>
    );
    expect(container.firstChild).toHaveClass('bg-brand-primary-subtle');

    rerender(<Badge variant="success">Success</Badge>);
    expect(container.firstChild).toHaveClass('bg-success-light');

    rerender(<Badge variant="warning">Warning</Badge>);
    expect(container.firstChild).toHaveClass('bg-warning-light');

    rerender(<Badge variant="error">Error</Badge>);
    expect(container.firstChild).toHaveClass('bg-error-light');

    rerender(<Badge variant="outline">Outline</Badge>);
    expect(container.firstChild).toHaveClass('border-border-primary');
  });

  it('applies size classes correctly', () => {
    const { rerender, container } = render(<Badge size="sm">Small</Badge>);
    expect(container.firstChild).toHaveClass('px-2');
    expect(container.firstChild).toHaveClass('text-[10px]');

    rerender(<Badge size="lg">Large</Badge>);
    expect(container.firstChild).toHaveClass('px-3');
    expect(container.firstChild).toHaveClass('text-sm');
  });

  it('handles pill variant', () => {
    const { rerender, container } = render(<Badge pill={true}>Pill</Badge>);
    expect(container.firstChild).toHaveClass('rounded-full');

    rerender(<Badge pill={false}>Rounded</Badge>);
    expect(container.firstChild).toHaveClass('rounded-md');
  });

  it('renders dot correctly', () => {
    const { container } = render(<Badge showDot>With Dot</Badge>);
    const dot = container.querySelector('span');
    expect(dot).toBeInTheDocument();
    expect(dot).toHaveClass('h-1.5');
    expect(dot).toHaveClass('w-1.5');
    expect(dot).toHaveClass('rounded-full');
  });

  it('applies custom className', () => {
    const { container } = render(
      <Badge className="custom-class">Custom</Badge>
    );
    expect(container.firstChild).toHaveClass('custom-class');
  });
});
