import React, { useCallback, useEffect, useRef, useState } from 'react';

import { cn } from '../../utils/cn';

interface DropdownProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  align?: 'left' | 'right';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * Dropdown component for menus and select-like interfaces.
 */
const Dropdown = ({
  trigger,
  children,
  className,
  align = 'left',
  open: controlledOpen,
  onOpenChange,
}: DropdownProps) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isOpen = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;
  const setIsOpen = useCallback(
    (value: boolean) => {
      if (onOpenChange) onOpenChange(value);
      setUncontrolledOpen(value);
    },
    [onOpenChange]
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, setIsOpen]);

  const toggle = () => setIsOpen(!isOpen);

  return (
    <div className={cn('relative inline-block text-left', className)} ref={containerRef}>
      <div onClick={toggle} className="cursor-pointer">
        {trigger}
      </div>

      {isOpen && (
        <div
          className={cn(
            'absolute z-50 mt-2 w-56 origin-top rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none animate-in fade-in zoom-in duration-150',
            align === 'right' ? 'right-0' : 'left-0'
          )}
        >
          <div className="py-1" onClick={() => setIsOpen(false)}>
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

interface DropdownItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  disabled?: boolean;
}

const DropdownItem = ({ children, disabled, className, onClick, ...props }: DropdownItemProps) => (
  <div
    className={cn(
      'block w-full cursor-pointer px-4 py-2 text-left text-sm text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900',
      disabled && 'pointer-events-none opacity-50',
      className
    )}
    onClick={(e) => {
      if (disabled) return;
      onClick?.(e);
    }}
    {...props}
  >
    {children}
  </div>
);

const DropdownDivider = () => <div className="my-1 h-px bg-gray-100" />;

export { Dropdown, DropdownDivider, DropdownItem };
export default Dropdown;
