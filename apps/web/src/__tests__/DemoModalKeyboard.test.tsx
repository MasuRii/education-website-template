import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';

import { DemoModalProvider } from '../components/Layout/DemoModalProvider';
import { useDemoModalStore } from '../store/useDemoModalStore';

describe('DemoModal Keyboard Navigation Integration', () => {
  beforeEach(() => {
    useDemoModalStore.setState({
      isOpen: false,
      title: '',
      message: '',
      linkUrl: undefined,
    });
  });

  it('6.3.5 should handle keyboard navigation and focus management', async () => {
    const user = userEvent.setup();
    
    // Create a component that can trigger the modal
    const TestApp = () => {
      const openModal = useDemoModalStore((state) => state.openModal);
      return (
        <DemoModalProvider>
          <button 
            onClick={() => openModal({
              title: 'Keyboard Test',
              message: 'Testing keyboard navigation',
              linkUrl: 'https://test.com'
            })}
          >
            Open Modal
          </button>
        </DemoModalProvider>
      );
    };

    render(<TestApp />);

    const triggerButton = screen.getByText('Open Modal');
    triggerButton.focus();
    expect(triggerButton).toHaveFocus();

    // 1. Open modal
    await user.click(triggerButton);

    // 2. Verify modal is visible
    const dialog = await screen.findByRole('dialog');
    expect(dialog).toBeInTheDocument();

    // 3. Verify initial focus is on the primary button (Understood)
    // The Modal component has a 50ms timeout for setting initial focus
    await waitFor(() => {
      expect(screen.getByText('Understood')).toHaveFocus();
    }, { timeout: 1000 });

    const understoodButton = screen.getByText('Understood');
    const cancelButton = screen.getByText('Cancel');
    const closeButton = screen.getByLabelText('Close modal');

    // 4. Tab forward from Understood (last) -> should wrap to Close modal (first)
    await user.tab();
    expect(closeButton).toHaveFocus();

    // 5. Tab forward from Close modal -> Cancel
    await user.tab();
    expect(cancelButton).toHaveFocus();

    // 6. Tab forward from Cancel -> Understood
    await user.tab();
    expect(understoodButton).toHaveFocus();

    // 7. Shift+Tab backward from Understood -> Cancel
    await user.tab({ shift: true });
    expect(cancelButton).toHaveFocus();

    // 8. Press Escape to close modal
    await user.keyboard('{Escape}');

    // 9. Verify modal is hidden
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    // 10. Verify focus returns to trigger button
    await waitFor(() => {
      expect(triggerButton).toHaveFocus();
    });
  });
});
