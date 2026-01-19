import { AnimatePresence, motion, Variants } from 'framer-motion';
import { Check } from 'lucide-react';
import React, { useCallback, useEffect, useId, useRef, useState } from 'react';

import { scaleIn } from '../../../theme/animations';
import { cn } from '../../../utils/cn';

interface DropdownProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  align?: 'left' | 'right';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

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
  const [activeIndex, setActiveIndex] = useState(-1);
  const id = useId();
  const triggerId = `dropdown-trigger-${id}`;
  const menuId = `dropdown-menu-${id}`;

  const isOpen =
    controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;
  const setIsOpen = useCallback(
    (value: boolean) => {
      if (onOpenChange) onOpenChange(value);
      setUncontrolledOpen(value);
      if (!value) setActiveIndex(-1);
    },
    [onOpenChange]
  );

  const items = React.Children.toArray(children).filter(
    (child) => React.isValidElement(child) && child.type !== DropdownDivider
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, setIsOpen]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!isOpen) {
      if (
        event.key === 'Enter' ||
        event.key === ' ' ||
        event.key === 'ArrowDown'
      ) {
        event.preventDefault();
        setIsOpen(true);
        if (event.key === 'ArrowDown') {
          setActiveIndex(0);
        }
      }
      return;
    }

    switch (event.key) {
      case 'Escape':
        event.preventDefault();
        setIsOpen(false);
        break;
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(items.length - 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (activeIndex >= 0) {
          const activeItem = items[activeIndex] as React.ReactElement<{
            disabled?: boolean;
            onClick?: React.MouseEventHandler;
          }>;
          if (!activeItem.props.disabled) {
            if (activeItem.props.onClick) {
              activeItem.props.onClick(event as unknown as React.MouseEvent);
            }
            setIsOpen(false);
          }
        }
        break;
    }
  };

  return (
    <div
      className={cn('relative inline-block text-left', className)}
      ref={containerRef}
      onKeyDown={handleKeyDown}
    >
      {React.isValidElement(trigger) ? (
        React.cloneElement(
          trigger as React.ReactElement<{
            id?: string;
            onClick?: React.MouseEventHandler;
            'aria-haspopup'?: string | boolean;
            'aria-expanded'?: boolean;
            'aria-controls'?: string;
          }>,
          {
            id: triggerId,
            onClick: (e: React.MouseEvent) => {
              const originalOnClick = (
                trigger.props as { onClick?: React.MouseEventHandler }
              ).onClick;
              if (originalOnClick) originalOnClick(e);
              setIsOpen(!isOpen);
            },
            'aria-haspopup': 'true',
            'aria-expanded': isOpen,
            'aria-controls': isOpen ? menuId : undefined,
          }
        )
      ) : (
        <button
          id={triggerId}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="cursor-pointer bg-transparent border-none p-0"
          aria-haspopup="true"
          aria-expanded={isOpen}
          aria-controls={isOpen ? menuId : undefined}
        >
          {trigger}
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="dropdown-menu"
            id={menuId}
            variants={scaleIn as Variants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className={cn(
              'absolute z-50 mt-2 w-56 origin-top rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none',
              align === 'right' ? 'right-0' : 'left-0'
            )}
            role="menu"
            aria-orientation="vertical"
            aria-labelledby={triggerId}
          >
            <div className="py-1">
              {(() => {
                let itemCounter = 0;
                return React.Children.map(children, (child) => {
                  if (React.isValidElement(child)) {
                    if (child.type === DropdownDivider) return child;

                    const currentIndex = itemCounter++;
                    const childElement = child as React.ReactElement<{
                      active?: boolean;
                      onClick?: React.MouseEventHandler;
                    }>;
                    return React.cloneElement(childElement, {
                      active: currentIndex === activeIndex,
                      onClick: (e: React.MouseEvent) => {
                        if (childElement.props.onClick)
                          childElement.props.onClick(e);
                        setIsOpen(false);
                      },
                    });
                  }
                  return child;
                });
              })()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface DropdownItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  disabled?: boolean;
  icon?: React.ReactNode;
  active?: boolean;
}

const DropdownItem = ({
  children,
  disabled,
  className,
  icon,
  active,
  onClick,
  ...props
}: DropdownItemProps) => (
  <div
    role="menuitem"
    className={cn(
      'flex w-full cursor-pointer items-center px-4 py-2 text-left text-sm text-gray-700 transition-colors',
      active
        ? 'bg-gray-100 text-gray-900'
        : 'hover:bg-gray-100 hover:text-gray-900',
      disabled && 'pointer-events-none opacity-50',
      className
    )}
    onClick={(e) => {
      if (disabled) return;
      onClick?.(e);
    }}
    {...props}
  >
    {icon && (
      <span className="mr-3 flex h-4 w-4 items-center justify-center">
        {icon}
      </span>
    )}
    {children}
  </div>
);

interface DropdownCheckboxItemProps extends DropdownItemProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const DropdownCheckboxItem = ({
  children,
  checked,
  onCheckedChange,
  onClick,
  ...props
}: DropdownCheckboxItemProps) => (
  <DropdownItem
    {...props}
    role="menuitemcheckbox"
    aria-checked={checked}
    onClick={(e) => {
      onCheckedChange?.(!checked);
      onClick?.(e);
    }}
  >
    <span className="mr-3 flex h-4 w-4 items-center justify-center">
      {checked && <Check className="h-4 w-4" />}
    </span>
    {children}
  </DropdownItem>
);

const DropdownDivider = () => (
  <div className="my-1 h-px bg-gray-100" role="separator" />
);

export { Dropdown, DropdownCheckboxItem, DropdownDivider, DropdownItem };
export default Dropdown;
