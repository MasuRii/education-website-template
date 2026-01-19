import { motion, Variants } from 'framer-motion';
import React from 'react';

import { fadeIn, slideUp } from '../../../theme/animations';
import { cn } from '../../../utils/cn';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  illustration?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
  headingLevel?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  illustration,
  title,
  description,
  action,
  className,
  headingLevel = 'h3',
}) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const TitleTag = (motion as any)[headingLevel];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeIn as Variants}
      className={cn(
        'flex min-h-[400px] flex-col items-center justify-center p-8 text-center',
        className
      )}
    >
      <motion.div variants={slideUp as Variants} className="mb-6">
        {illustration ? (
          <div className="mx-auto max-w-[240px]">{illustration}</div>
        ) : icon && React.isValidElement(icon) ? (
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {React.cloneElement(icon as React.ReactElement<any>, {
              size: 40,
              strokeWidth: 1.5,
            })}
          </div>
        ) : null}
      </motion.div>

      <TitleTag
        variants={slideUp as Variants}
        className="mb-2 text-xl font-semibold text-text-primary md:text-2xl"
      >
        {title}
      </TitleTag>

      <motion.p
        variants={slideUp as Variants}
        className="mx-auto mb-8 max-w-md text-text-secondary"
      >
        {description}
      </motion.p>

      {action && (
        <motion.div variants={slideUp as Variants}>{action}</motion.div>
      )}
    </motion.div>
  );
};

export { EmptyState };
