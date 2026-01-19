import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import {
  Modal,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from '../Modal';

describe('Modal', () => {
  const onClose = vi.fn();

  it('should render when isOpen is true', () => {
    render(
      <Modal isOpen={true} onClose={onClose}>
        <div>Modal Content</div>
      </Modal>
    );

    expect(screen.getByText('Modal Content')).toBeInTheDocument();
  });

  it('should not render when isOpen is false', () => {
    render(
      <Modal isOpen={false} onClose={onClose}>
        <div>Modal Content</div>
      </Modal>
    );

    expect(screen.queryByText('Modal Content')).not.toBeInTheDocument();
  });

  it('should call onClose when clicking the backdrop', () => {
    render(
      <Modal isOpen={true} onClose={onClose}>
        <div>Modal Content</div>
      </Modal>
    );

    // The backdrop is the first child of the portal container's first child
    const backdrop = document.querySelector('.bg-black\\/40');
    if (backdrop) {
      fireEvent.click(backdrop);
    }
    expect(onClose).toHaveBeenCalled();
  });

  it('should call onClose when pressing the Escape key', () => {
    render(
      <Modal isOpen={true} onClose={onClose}>
        <div>Modal Content</div>
      </Modal>
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });

  it('should render sub-components correctly', () => {
    render(
      <Modal isOpen={true} onClose={onClose}>
        <ModalHeader onClose={onClose}>
          <ModalTitle>Modal Title</ModalTitle>
        </ModalHeader>
        <ModalContent>Modal Body</ModalContent>
        <ModalFooter>
          <button onClick={onClose}>Close</button>
        </ModalFooter>
      </Modal>
    );

    expect(screen.getByText('Modal Title')).toBeInTheDocument();
    expect(screen.getByText('Modal Body')).toBeInTheDocument();
    expect(screen.getByText('Close')).toBeInTheDocument();
  });

  it('should call onClose when clicking the close button in ModalHeader', () => {
    render(
      <Modal isOpen={true} onClose={onClose}>
        <ModalHeader onClose={onClose}>
          <ModalTitle>Title</ModalTitle>
        </ModalHeader>
      </Modal>
    );

    const closeButton = screen.getByRole('button');
    fireEvent.click(closeButton);
    expect(onClose).toHaveBeenCalled();
  });

  it('should apply size classes correctly', () => {
    const { rerender } = render(
      <Modal isOpen={true} onClose={onClose} size="sm">
        <div>Content</div>
      </Modal>
    );

    // Find the modal dialog element (the parent of the content)
    const content = screen.getByText('Content');
    const modalDialog = content.closest('.relative.z-10');
    expect(modalDialog).toHaveClass('max-w-sm');

    // Check lg
    rerender(
      <Modal isOpen={true} onClose={onClose} size="lg">
        <div>Content</div>
      </Modal>
    );
    expect(modalDialog).toHaveClass('max-w-lg');

    // Check full
    rerender(
      <Modal isOpen={true} onClose={onClose} size="full">
        <div>Content</div>
      </Modal>
    );
    expect(modalDialog).toHaveClass('max-w-[95%]');
    expect(modalDialog).toHaveClass('h-[95%]');
  });

  it('should disable body scroll when open and enable when closed', () => {
    const { rerender } = render(
      <Modal isOpen={true} onClose={onClose}>
        <div>Content</div>
      </Modal>
    );
    expect(document.body.style.overflow).toBe('hidden');

    rerender(
      <Modal isOpen={false} onClose={onClose}>
        <div>Content</div>
      </Modal>
    );
    expect(document.body.style.overflow).toBe('unset');
  });
});
