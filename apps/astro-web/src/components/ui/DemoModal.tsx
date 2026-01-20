import { useStore } from '@nanostores/react';
import { ExternalLink } from 'lucide-react';
import React, { useId } from 'react';

import { closeDemoModal,isDemoModalOpen } from '../../stores/demoModalStore';
import { Button } from './Button';
import { Modal, ModalContent, ModalFooter, ModalHeader, ModalTitle } from './Modal';

/**
 * GlobalDemoModal component that listens to the demoModalStore.
 * Rendered at the top level of the layout.
 */
export const GlobalDemoModal = () => {
  const isOpen = useStore(isDemoModalOpen);
  const id = useId();
  const descriptionId = `demo-modal-description-${id}`;

  const onClose = () => {
    closeDemoModal();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      className="sm:max-w-[480px]"
      ariaDescribedBy={descriptionId}
    >
      <ModalHeader onClose={onClose} className="border-b-0 pb-0">
        <ModalTitle className="flex items-center gap-3 text-xl font-bold">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
            <ExternalLink className="h-5 w-5" />
          </div>
          <span className="truncate">Feature Preview</span>
        </ModalTitle>
      </ModalHeader>

      <ModalContent className="pt-4">
        <div className="space-y-4">
          <p id={descriptionId} className="text-text-secondary leading-relaxed">
            You&apos;ve clicked a link that is part of this UI demonstration. In a full production application, this would take you to the relevant functional page.
          </p>

          <div role="note" className="rounded-xl bg-brand-primary/5 p-4 border border-brand-primary/10">
            <div className="flex gap-3">
              <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
              <p className="text-xs text-text-secondary leading-relaxed">
                <span className="font-semibold text-brand-primary">Demo Notice:</span> This template focuses on UI/UX patterns and design systems. Interactive elements are intercepted to maintain the showcase experience.
              </p>
            </div>
          </div>
        </div>
      </ModalContent>

      <ModalFooter className="border-t-0 pt-2">
        <Button
          variant="outline"
          onClick={onClose}
          className="px-6"
        >
          Cancel
        </Button>
        <Button
          onClick={onClose}
          className="px-6 min-w-[120px]"
          data-modal-autofocus
        >
          Understood
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default GlobalDemoModal;
