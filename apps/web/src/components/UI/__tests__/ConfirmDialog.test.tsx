import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { ConfirmDialog } from '../Modal/ConfirmDialog';

describe('ConfirmDialog', () => {
  const onClose = vi.fn();
  const onConfirm = vi.fn();

  it('should render correct title and message', () => {
    render(
      <ConfirmDialog
        isOpen={true}
        onClose={onClose}
        onConfirm={onConfirm}
        title="Confirm Delete"
        message="Are you sure you want to delete this item?"
      />
    );

    expect(screen.getByText('Confirm Delete')).toBeInTheDocument();
    expect(
      screen.getByText('Are you sure you want to delete this item?')
    ).toBeInTheDocument();
  });

  it('should call onConfirm when confirm button is clicked', () => {
    render(
      <ConfirmDialog
        isOpen={true}
        onClose={onClose}
        onConfirm={onConfirm}
        title="Title"
        message="Message"
        confirmText="Yes, delete"
      />
    );

    const confirmButton = screen.getByText('Yes, delete');
    fireEvent.click(confirmButton);
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('should call onClose when cancel button is clicked', () => {
    render(
      <ConfirmDialog
        isOpen={true}
        onClose={onClose}
        onConfirm={onConfirm}
        title="Title"
        message="Message"
        cancelText="No, keep it"
      />
    );

    const cancelButton = screen.getByText('No, keep it');
    fireEvent.click(cancelButton);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('should show loading state on confirm button', () => {
    render(
      <ConfirmDialog
        isOpen={true}
        onClose={onClose}
        onConfirm={onConfirm}
        title="Title"
        message="Message"
        isLoading={true}
      />
    );

    const confirmButton = screen.getByText('Confirm');
    expect(confirmButton).toBeDisabled();
    // Check for spinner - SVG is present when isLoading is true in Button component
    const spinner = confirmButton.querySelector('svg.animate-spin');
    expect(spinner).toBeInTheDocument();
  });

  it('should use danger variant for confirm button when variant is danger', () => {
    render(
      <ConfirmDialog
        isOpen={true}
        onClose={onClose}
        onConfirm={onConfirm}
        title="Title"
        message="Message"
        variant="danger"
      />
    );

    const confirmButton = screen.getByText('Confirm');
    expect(confirmButton).toHaveClass('bg-error');
  });
});
