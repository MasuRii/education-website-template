import { cva, type VariantProps } from 'class-variance-authority';
import { AnimatePresence, motion } from 'framer-motion';
import React, { createContext, useContext, useId, useState } from 'react';

import { cn } from '../../../utils/cn';

const tabsListVariants = cva(
  'inline-flex items-center justify-center rounded-lg bg-surface-secondary p-1 text-text-tertiary',
  {
    variants: {
      orientation: {
        horizontal: 'flex-row w-full sm:w-auto',
        vertical: 'flex-col h-full items-stretch',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  }
);

const tabsTriggerVariants = cva(
  'relative inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 z-10',
  {
    variants: {
      orientation: {
        horizontal: 'w-full sm:w-auto min-w-[80px]',
        vertical: 'w-full justify-start',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  }
);

interface TabsContextType {
  value: string;
  onValueChange: (value: string) => void;
  orientation: 'horizontal' | 'vertical';
  baseId: string;
}

const TabsContext = createContext<TabsContextType | undefined>(undefined);

export interface TabsProps extends VariantProps<typeof tabsListVariants> {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export const Tabs: React.FC<TabsProps> = ({
  defaultValue,
  value: controlledValue,
  onValueChange,
  orientation = 'horizontal',
  children,
  className,
}) => {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const activeValue = isControlled ? controlledValue : uncontrolledValue;
  const baseId = useId();

  const handleValueChange = (newValue: string) => {
    if (!isControlled) {
      setUncontrolledValue(newValue);
    }
    onValueChange?.(newValue);
  };

  return (
    <TabsContext.Provider
      value={{
        value: activeValue,
        onValueChange: handleValueChange,
        orientation: orientation || 'horizontal',
        baseId,
      }}
    >
      <div
        className={cn(
          orientation === 'vertical'
            ? 'flex flex-row gap-8'
            : 'flex flex-col gap-4',
          'w-full',
          className
        )}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
};

export interface TabsListProps extends VariantProps<typeof tabsListVariants> {
  children: React.ReactNode;
  className?: string;
}

export const TabsList: React.FC<TabsListProps> = ({
  children,
  className,
  orientation: listOrientation,
}) => {
  const context = useContext(TabsContext);
  const orientation = listOrientation || context?.orientation || 'horizontal';

  return (
    <div
      role="tablist"
      aria-orientation={orientation}
      className={cn(tabsListVariants({ orientation }), 'h-auto', className)}
    >
      {children}
    </div>
  );
};

export interface TabsTriggerProps extends VariantProps<
  typeof tabsTriggerVariants
> {
  value: string;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

export const TabsTrigger: React.FC<TabsTriggerProps> = ({
  value,
  children,
  className,
  disabled,
  orientation: triggerOrientation,
}) => {
  const context = useContext(TabsContext);
  if (!context) throw new Error('TabsTrigger must be used within Tabs');

  const isActive = context.value === value;
  const orientation = triggerOrientation || context.orientation;
  const triggerId = `${context.baseId}-trigger-${value}`;
  const contentId = `${context.baseId}-content-${value}`;

  return (
    <button
      type="button"
      id={triggerId}
      role="tab"
      aria-selected={isActive}
      aria-controls={contentId}
      disabled={disabled}
      onClick={() => context.onValueChange(value)}
        className={cn(
        tabsTriggerVariants({ orientation }),
        isActive
          ? 'text-text-primary'
          : 'hover:text-text-secondary hover:bg-surface-primary/50',
        className
      )}
    >
      {isActive && (
        <motion.div
          layoutId="activeTab"
          className="absolute inset-0 z-0 rounded-md bg-surface-primary shadow-sm"
          transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
};

export interface TabsContentProps {
  value: string;
  children: React.ReactNode;
  className?: string;
  forceMount?: boolean;
}

export const TabsContent: React.FC<TabsContentProps> = ({
  value,
  children,
  className,
  forceMount = false,
}) => {
  const context = useContext(TabsContext);
  if (!context) throw new Error('TabsContent must be used within Tabs');

  const triggerId = `${context.baseId}-trigger-${value}`;
  const contentId = `${context.baseId}-content-${value}`;
  const isActive = context.value === value;

  if (forceMount) {
    return (
      <motion.div
        id={contentId}
        role="tabpanel"
        aria-labelledby={triggerId}
        animate={{
          opacity: isActive ? 1 : 0,
          y: isActive ? 0 : 8,
        }}
        style={{
          display: isActive ? 'block' : 'none',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className={cn(
          'flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
          className
        )}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          key={value}
          id={contentId}
          role="tabpanel"
          aria-labelledby={triggerId}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className={cn(
            'flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2',
            className
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
