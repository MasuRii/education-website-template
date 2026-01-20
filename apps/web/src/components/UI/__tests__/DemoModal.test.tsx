import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import DemoModal from '../DemoModal';

describe('DemoModal', () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    title: 'External Link',
    message: 'This is a demo message.',
    linkUrl: 'https://example.com',
  };

  it('renders correctly when open', () => {
    render(<DemoModal {...defaultProps} />);

    expect(screen.getByText('External Link')).toBeInTheDocument();
    expect(screen.getByText('This is a demo message.')).toBeInTheDocument();
    expect(screen.getByText('https://example.com')).toBeInTheDocument();
    expect(screen.getByText('Demo Notice:')).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    render(<DemoModal {...defaultProps} isOpen={false} />);

    expect(screen.queryByText('External Link')).not.toBeInTheDocument();
  });

  it('renders without linkUrl', () => {
    render(<DemoModal {...defaultProps} linkUrl={undefined} />);

    expect(screen.getByText('External Link')).toBeInTheDocument();
    expect(screen.queryByText('https://example.com')).not.toBeInTheDocument();
  });

  it('calls onClose when Understood button is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<DemoModal {...defaultProps} onClose={onClose} />);

    await user.click(screen.getByText('Understood'));
    expect(onClose).toHaveBeenCalled();
  });

  it('calls onClose when Cancel button is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<DemoModal {...defaultProps} onClose={onClose} />);

    await user.click(screen.getByText('Cancel'));
    expect(onClose).toHaveBeenCalled();
  });

  it('sets initial focus to the primary button', async () => {
    render(<DemoModal {...defaultProps} />);

    // Initial focus happens after a small timeout in the component (50ms)
    await waitFor(() => {
      expect(screen.getByText('Understood')).toHaveFocus();
    }, { timeout: 500 });
  });

  it('traps focus within the modal', async () => {
    const user = userEvent.setup();
    render(<DemoModal {...defaultProps} />);

    const understoodButton = screen.getByText('Understood');
    const cancelButton = screen.getByText('Cancel');
    const closeButton = screen.getByLabelText('Close modal');

    // Wait for initial focus
    await waitFor(() => expect(understoodButton).toHaveFocus());

    // Tab forward from Understood (last) -> should go to Close modal (first)
    await user.tab();
    expect(closeButton).toHaveFocus();

    // Tab forward from Close modal -> Cancel
    await user.tab();
    expect(cancelButton).toHaveFocus();

    // Tab forward from Cancel -> Understood
    await user.tab();
    expect(understoodButton).toHaveFocus();

    // Shift+Tab backward from Understood -> Cancel
    await user.tab({ shift: true });
    expect(cancelButton).toHaveFocus();

    // Shift+Tab backward from Cancel -> Close modal
    await user.tab({ shift: true });
    expect(closeButton).toHaveFocus();

    // Shift+Tab backward from Close modal -> Understood
    await user.tab({ shift: true });
    expect(understoodButton).toHaveFocus();
  });

  it('returns focus to the previously focused element on close', async () => {
    const trigger = document.createElement('button');
    trigger.textContent = 'Trigger';
    document.body.appendChild(trigger);
    trigger.focus();
    expect(document.activeElement).toBe(trigger);

    const { rerender } = render(<DemoModal {...defaultProps} />);

    // Wait for modal to take focus
    await waitFor(() => expect(screen.getByText('Understood')).toHaveFocus());

    // Close modal
    rerender(<DemoModal {...defaultProps} isOpen={false} />);

    // Focus should return to trigger
    await waitFor(() => expect(document.activeElement).toBe(trigger));

    document.body.removeChild(trigger);
  });

  it('has correct ARIA attributes', () => {
    render(<DemoModal {...defaultProps} />);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('aria-labelledby');
    expect(dialog).toHaveAttribute('aria-describedby');

    const description = screen.getByText('This is a demo message.');
    expect(dialog.getAttribute('aria-describedby')).toBe(description.id);
  });

  it('handles extremely long content gracefully', () => {
    const longTitle = 'A'.repeat(100);
    const longMessage = 'B'.repeat(1000);
    const longLink = 'https://' + 'C'.repeat(500) + '.com';

    render(
      <DemoModal
        {...defaultProps}
        title={longTitle}
        message={longMessage}
        linkUrl={longLink}
      />
    );

    // Verify all content is present in the DOM
    expect(screen.getByText(longTitle)).toBeInTheDocument();
    expect(screen.getByText(longMessage)).toBeInTheDocument();
    expect(screen.getByText(longLink)).toBeInTheDocument();

    // Verify visual truncation/breaking via classes
    const titleElement = screen.getByText(longTitle);
    expect(titleElement).toHaveClass('truncate');

    const linkElement = screen.getByText(longLink);
    expect(linkElement).toHaveClass('break-all');
  });
});
