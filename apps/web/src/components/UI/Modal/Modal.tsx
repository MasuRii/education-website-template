import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import React, { useEffect, useId } from 'react';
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

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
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
