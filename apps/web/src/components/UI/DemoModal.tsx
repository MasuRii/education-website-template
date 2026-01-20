import { ExternalLink } from 'lucide-react';
import React, { useEffect, useId, useRef } from 'react';

import Button from './Button';
import { Modal, ModalContent, ModalFooter, ModalHeader, ModalTitle } from './Modal';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  linkUrl?: string;
}

/**
 * DemoModal component to intercept and explain external links in the demo environment.
 * Includes focus trap, return focus management, and accessible ARIA attributes.
 */
const DemoModal: React.FC<DemoModalProps> = ({
  isOpen,
  onClose,
  title,
  message,
  linkUrl,
}) => {
  const id = useId();
  const descriptionId = `demo-modal-description-${id}`;
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Focus management: Trap focus, set initial focus, and return focus on close
  useEffect(() => {
    if (!isOpen) {
      // Return focus to trigger element when closing
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
        previousFocusRef.current = null;
      }
      return;
    }

    // Capture currently focused element before opening
    previousFocusRef.current = document.activeElement as HTMLElement;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const modalElement = document.querySelector('[role="dialog"]');
      if (!modalElement) return;

      // Select all potentially focusable elements
      const focusableSelector = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
      const focusableElements = Array.from(modalElement.querySelectorAll<HTMLElement>(focusableSelector));

      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Initial focus: prefer the primary action button ("Understood")
    const timerId = setTimeout(() => {
      const modalElement = document.querySelector('[role="dialog"]');
      if (modalElement) {
        const buttons = modalElement.querySelectorAll<HTMLElement>('button');
        // Find the "Understood" button (last one in our footer)
        const primaryButton = buttons[buttons.length - 1];
        if (primaryButton) {
          primaryButton.focus();
        }
      }
    }, 50);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timerId);
    };
  }, [isOpen]);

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
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary-subtle text-brand-primary">
            <ExternalLink className="h-5 w-5" />
          </div>
          <span className="truncate">{title}</span>
        </ModalTitle>
      </ModalHeader>
      
      <ModalContent className="pt-4">
        <div className="space-y-4">
          <p id={descriptionId} className="text-text-secondary leading-relaxed">
            {message}
          </p>
          
          {linkUrl && (
            <div className="group relative rounded-xl bg-surface-secondary p-4 border border-border-primary transition-colors hover:border-brand-primary/30">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-text-tertiary">
                  Target Link
                </span>
              </div>
              <p className="font-mono text-sm text-text-secondary break-all leading-tight">
                {linkUrl}
              </p>
            </div>
          )}
          
          <div role="note" className="rounded-xl bg-brand-primary-subtle p-4 border border-brand-primary/10">
            <div className="flex gap-3">
              <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
              <p className="text-xs text-text-secondary leading-relaxed">
                <span className="font-semibold text-brand-primary">Demo Notice:</span> In a production application, this would redirect you to an external platform. We&apos;ve intercepted it here to maintain the focus on this UI demonstration.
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
        >
          Understood
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default DemoModal;
