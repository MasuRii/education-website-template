import { type VariantProps } from 'class-variance-authority';
import { HTMLMotionProps } from 'framer-motion';

import { cardVariants } from './Card';

export interface CardProps
  extends
    Omit<HTMLMotionProps<'div'>, 'variant'>,
    VariantProps<typeof cardVariants> {}

export type CardVariant = VariantProps<typeof cardVariants>['variant'];
