import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { X } from 'lucide-react';
import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';

import { useAccessibility } from '../../hooks/useAccessibility';
import { cn } from '../../utils/cn';


export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  ariaDescribedBy?: string;
}

const sizeClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-[95%] h-[95%]',
};

export const ModalTitle = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3
    className={cn('text-lg font-semibold text-text-primary', className)}
    {...props}
  />
);

export const ModalHeader = ({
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
      <button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        className="ml-auto -mr-2 h-9 w-9 inline-flex items-center justify-center text-text-tertiary hover:text-text-primary hover:bg-surface-tertiary rounded-full transition-colors"
      >
        <X className="h-5 w-5" />
      </button>
    )}
  </div>
);

export const ModalContent = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn('flex-1 overflow-y-auto p-4 sm:p-6', className)}
    {...props}
  />
);

export const ModalFooter = ({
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

export const Modal = ({
  isOpen,
  onClose,
  children,
  className,
  size = 'md',
  ariaDescribedBy,
}: ModalProps) => {
  const { isReducedMotion } = useAccessibility();
  const id = useId();
  const titleId = `modal-title-${id}`;

  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      previousFocusRef.current = document.activeElement as HTMLElement;

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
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

          if (firstElement && lastElement) {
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

        }
      };

      window.addEventListener('keydown', handleKeyDown);

      // Set initial focus
      const timerId = setTimeout(() => {
        if (modalRef.current) {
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
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
        clearTimeout(timerId);
        if (previousFocusRef.current) {
          previousFocusRef.current.focus();
        }
      };
    }
  }, [isOpen, onClose]);

  // Handle portal target - in Astro we can just use document.body
  // because it's client-side only anyway (client:load)
  const [mounted, setMounted] = React.useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <MotionConfig reducedMotion={isReducedMotion ? 'always' : 'user'}>
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
              onClick={onClose}
            />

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
                    { titleId }
                  );
                }
                return child;
              })}
            </motion.div>
          </div>
        </MotionConfig>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default Modal;
