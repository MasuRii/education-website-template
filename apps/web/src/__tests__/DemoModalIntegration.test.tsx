import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';

import { DemoModalProvider } from '../components/Layout/DemoModalProvider';
import { useDemoModalStore } from '../store/useDemoModalStore';

describe('DemoModal Integration', () => {
  beforeEach(() => {
    useDemoModalStore.setState({
      isOpen: false,
      title: '',
      message: '',
      linkUrl: undefined,
    });
  });

  describe('6.3.3 DemoModal Store Connection', () => {
    it('should open and close the modal via the store', async () => {
      const user = userEvent.setup();
      
      render(
        <DemoModalProvider>
          <div data-testid="app-content">App Content</div>
        </DemoModalProvider>
      );

      // 1. Initially modal is closed
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(screen.getByTestId('app-content')).toBeInTheDocument();

      // 2. Open modal via store
      act(() => {
        useDemoModalStore.getState().openModal({
          title: 'Test Modal',
          message: 'This is a test message',
          linkUrl: 'https://test.com',
        });
      });

      // 3. Verify modal is visible
      expect(await screen.findByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText('Test Modal')).toBeInTheDocument();
      expect(screen.getByText('This is a test message')).toBeInTheDocument();
      expect(screen.getByText('https://test.com')).toBeInTheDocument();

      // 4. Close modal via "Understood" button
      const closeButton = screen.getByText('Understood');
      await user.click(closeButton);

      // 5. Verify modal is hidden
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
      
      // 6. Verify store state
      expect(useDemoModalStore.getState().isOpen).toBe(false);
    });
    
    it('should clear content when modal is closed', async () => {
      const user = userEvent.setup();
      
      render(
        <DemoModalProvider>
          <div />
        </DemoModalProvider>
      );

      // Open
      act(() => {
        useDemoModalStore.getState().openModal({
          title: 'Temp Title',
          message: 'Temp Message',
        });
      });

      expect(screen.getByText('Temp Title')).toBeInTheDocument();

      // Close
      await user.click(screen.getByText('Understood'));

      // Wait for it to close
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });

      // Verify store content is cleared
      const state = useDemoModalStore.getState();
      expect(state.title).toBe('');
      expect(state.message).toBe('');
    });
  });
});
