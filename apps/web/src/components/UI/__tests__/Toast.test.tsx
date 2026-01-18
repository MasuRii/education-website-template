import { fireEvent,render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Toast } from '../Toast';

describe('Toast', () => {
  const defaultProps = {
    message: 'Test message',
  };

  it('renders correctly with message', () => {
    render(<Toast {...defaultProps} />);
    expect(screen.getByText('Test message')).toBeDefined();
  });

  it('renders with different variants', () => {
    const { rerender } = render(<Toast {...defaultProps} variant="success" />);
    expect(screen.getByRole('status')).toHaveClass('bg-success-light');

    rerender(<Toast {...defaultProps} variant="error" />);
    expect(screen.getByRole('status')).toHaveClass('bg-error-light');

    rerender(<Toast {...defaultProps} variant="warning" />);
    expect(screen.getByRole('status')).toHaveClass('bg-warning-light');
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(<Toast {...defaultProps} onClose={onClose} />);
    
    const closeButton = screen.getByLabelText('Close');
    fireEvent.click(closeButton);
    
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('renders action button and calls onClick', () => {
    const onActionClick = vi.fn();
    render(
      <Toast 
        {...defaultProps} 
        action={{ label: 'Undo', onClick: onActionClick }} 
      />
    );
    
    const actionButton = screen.getByText('Undo');
    fireEvent.click(actionButton);
    
    expect(onActionClick).toHaveBeenCalledTimes(1);
  });
});
