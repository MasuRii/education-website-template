import { X } from 'lucide-react';
import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

import { cn } from '../../utils/cn';
import Button from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

/**
 * Modal component using React Portal.
 */
const Modal = ({ isOpen, onClose, children, className, size = 'md' }: ModalProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    full: 'max-w-[95%] h-[95%]',
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="fixed inset-0 bg-black/50 transition-opacity animate-in fade-in duration-200" 
        onClick={onClose}
      />
      <div 
        className={cn(
          'relative z-10 w-full overflow-hidden rounded-lg bg-white shadow-xl transition-all flex flex-col animate-in fade-in zoom-in duration-200',
          sizeClasses[size],
          className
        )}
      >
        {children}
      </div>
    </div>,
    document.body
  );
};

const ModalHeader = ({ className, children, onClose, ...props }: React.HTMLAttributes<HTMLDivElement> & { onClose?: () => void }) => (
  <div className={cn('flex items-center justify-between border-b px-4 py-3 sm:px-6', className)} {...props}>
    {children}
    {onClose && (
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={onClose} 
        className="ml-auto -mr-2 h-8 w-8"
      >
        <X className="h-4 w-4" />
      </Button>
    )}
  </div>
);

const ModalTitle = ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={cn('text-lg font-semibold text-gray-900', className)} {...props} />
);

const ModalContent = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex-1 overflow-y-auto p-4 sm:p-6', className)} {...props} />
);

const ModalFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex items-center justify-end space-x-2 border-t px-4 py-3 sm:px-6', className)} {...props} />
);

export { Modal, ModalContent, ModalFooter,ModalHeader, ModalTitle };
export default Modal;
