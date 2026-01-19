import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { ToastContainer } from '../Toast';

describe('ToastContainer', () => {
  const toasts = [
    { id: '1', message: 'Message 1', type: 'success' as const },
    { id: '2', message: 'Message 2', type: 'error' as const },
  ];

  it('renders multiple toasts', () => {
    render(<ToastContainer toasts={toasts} onRemove={vi.fn()} />);

    expect(screen.getByText('Message 1')).toBeDefined();
    expect(screen.getByText('Message 2')).toBeDefined();
  });

  it('renders in different positions', () => {
    const { container } = render(
      <ToastContainer
        toasts={toasts}
        onRemove={vi.fn()}
        position="bottom-right"
      />
    );

    const div = container.firstChild as HTMLElement;
    expect(div).toHaveClass('bottom-4');
    expect(div).toHaveClass('right-4');
  });

  it('renders with top position classes', () => {
    const { container } = render(
      <ToastContainer toasts={toasts} onRemove={vi.fn()} position="top-left" />
    );

    const div = container.firstChild as HTMLElement;
    expect(div).toHaveClass('top-4');
    expect(div).toHaveClass('left-4');
  });
});
