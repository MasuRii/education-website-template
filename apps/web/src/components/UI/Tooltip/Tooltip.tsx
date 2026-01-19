import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useId, useRef, useState } from 'react';

import { cn } from '../../../utils/cn';

interface TooltipProps {
  children: React.ReactElement;
  content: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  className?: string;
  showArrow?: boolean;
}

const Tooltip = ({
  children,
  content,
  position = 'top',
  delay = 300,
  className,
  showArrow = true,
}: TooltipProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const id = useId();
  const tooltipId = `tooltip-${id}`;

  const showTooltip = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsVisible(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const positionClasses = {
    top: 'bottom-full left-1/2 mb-2 -translate-x-1/2',
    bottom: 'top-full left-1/2 mt-2 -translate-x-1/2',
    left: 'right-full top-1/2 mr-2 -translate-y-1/2',
    right: 'left-full top-1/2 ml-2 -translate-y-1/2',
  };

  const arrowClasses = {
    top: 'bottom-[-4px] left-1/2 -translate-x-1/2 border-b-0 border-r-0',
    bottom: 'top-[-4px] left-1/2 -translate-x-1/2 border-t-0 border-l-0',
    left: 'right-[-4px] top-1/2 -translate-y-1/2 border-b-0 border-l-0',
    right: 'left-[-4px] top-1/2 -translate-y-1/2 border-t-0 border-r-0',
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
    >
      {React.cloneElement(
        children as React.ReactElement<{ 'aria-describedby'?: string }>,
        {
          'aria-describedby': isVisible ? tooltipId : undefined,
        }
      )}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            key="tooltip-content"
            id={tooltipId}
            initial={{
              opacity: 0,
              scale: 0.95,
              y: position === 'top' ? 4 : position === 'bottom' ? -4 : 0,
              x: position === 'left' ? 4 : position === 'right' ? -4 : 0,
            }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className={cn(
              'absolute z-[100] w-max max-w-xs rounded-md bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white shadow-lg pointer-events-none',
              positionClasses[position],
              className
            )}
            role="tooltip"
          >
            {content}
            {showArrow && (
              <div
                className={cn(
                  'absolute h-2 w-2 rotate-45 bg-neutral-900',
                  arrowClasses[position]
                )}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Tooltip;
