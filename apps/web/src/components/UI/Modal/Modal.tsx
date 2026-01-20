import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';

import { cn } from '../../../utils/cn';
import Button from '../Button';
import { ModalProps } from './types';

const sizeClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-[95%] h-[95%]',
};

/**
 * Modal component using React Portal and Framer Motion for animations.
 * Includes focus trap, return focus management, and accessible ARIA attributes.
 */
const Modal = ({
  isOpen,
  onClose,
  children,
  className,
  size = 'md',
  ariaDescribedBy,
}: ModalProps) => {
  const id = useId();
  const titleId = `modal-title-${id}`;
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      document.body.style.overflow = 'hidden';
      const activeElement = document.activeElement as HTMLElement;
      // Only capture if the active element is not the body or the modal itself
      if (activeElement && activeElement !== document.body) {
        previousFocusRef.current = activeElement;
      }
      wasOpenRef.current = true;
    } else if (!isOpen && wasOpenRef.current) {
      document.body.style.overflow = 'unset';
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
        previousFocusRef.current = null;
      }
      wasOpenRef.current = false;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusableSelector =
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
        const focusableElements = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(focusableSelector)
        );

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
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      // Set initial focus to the modal container or the first focusable element
      const timerId = setTimeout(() => {
        if (modalRef.current) {
          // Check if there is an element with custom autoFocus first
          const autoFocusElement = modalRef.current.querySelector<HTMLElement>('[data-modal-autofocus]');
          
          if (autoFocusElement) {
            autoFocusElement.focus();
          } else {
            const firstFocusable = modalRef.current.querySelector<HTMLElement>(
              'button:not([disabled]), [href], input:not([disabled])'
            );
            if (firstFocusable) {
              firstFocusable.focus();
            } else {
              modalRef.current.focus();
            }
          }
        }
      }, 50);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        clearTimeout(timerId);
      };
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="modal-wrapper"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={ariaDescribedBy}
            tabIndex={-1}
            className={cn(
              'relative z-10 w-full overflow-hidden rounded-xl bg-surface-primary shadow-2xl flex flex-col focus:outline-none',
              sizeClasses[size],
              className
            )}
          >
            {React.Children.map(children, (child) => {
              if (React.isValidElement(child) && child.type === ModalHeader) {
                return React.cloneElement(
                  child as React.ReactElement<{ titleId: string }>,
                  {
                    titleId,
                  }
                );
              }
              return child;
            })}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

const ModalHeader = ({
  className,
  children,
  onClose,
  titleId,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  onClose?: () => void;
  titleId?: string;
}) => (
  <div
    className={cn(
      'flex items-center justify-between border-b border-border-primary px-4 py-4 sm:px-6',
      className
    )}
    {...props}
  >
    {React.Children.map(children, (child) => {
      if (React.isValidElement(child) && child.type === ModalTitle) {
        return React.cloneElement(child as React.ReactElement<{ id: string }>, {
          id: titleId,
        });
      }
      return child;
    })}
    {onClose && (
      <Button
        variant="ghost"
        size="icon"
        onClick={onClose}
        aria-label="Close modal"
        className="ml-auto -mr-2 h-9 w-9 text-text-tertiary hover:text-text-primary hover:bg-surface-tertiary rounded-full"
      >
        <X className="h-5 w-5" />
      </Button>
    )}
  </div>
);

const ModalTitle = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3
    className={cn('text-lg font-semibold text-text-primary', className)}
    {...props}
  />
);

const ModalContent = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn('flex-1 overflow-y-auto p-4 sm:p-6', className)}
    {...props}
  />
);

const ModalFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex items-center justify-end gap-3 border-t border-border-primary px-4 py-4 sm:px-6',
      className
    )}
    {...props}
  />
);

export { Modal, ModalContent, ModalFooter, ModalHeader, ModalTitle };
export default Modal;
