import React, { useState } from 'react';

import { Button } from './ui/Button';
import { Modal, ModalContent, ModalFooter, ModalHeader, ModalTitle } from './ui/Modal';

export const TestModalTrigger = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
        Open Test Modal
      </Button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} size="md">
        <ModalHeader onClose={() => setIsOpen(false)}>
          <ModalTitle>Test Modal</ModalTitle>
        </ModalHeader>
        <ModalContent>
          <p className="text-text-secondary">
            This is a custom modal for testing the migration. It features:
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-text-secondary">
            <li>Framer Motion animations</li>
            <li>Focus trapping (Tab / Shift+Tab)</li>
            <li>Escape key to close</li>
            <li>Scroll locking on body</li>
            <li>Return focus on close</li>
          </ul>
        </ModalContent>
        <ModalFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Close
          </Button>
          <Button onClick={() => setIsOpen(false)} data-modal-autofocus>
            Confirm
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};
