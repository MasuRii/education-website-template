import { animate, useInView, useIsomorphicLayoutEffect } from 'framer-motion';
import React, { useRef } from 'react';

interface CountUpProps {
  /** The value to count up to */
  to: number;
  /** The value to start counting from. Defaults to 0. */
  from?: number;
  /** The duration of the animation in seconds. Defaults to 1. */
  duration?: number;
  /** The delay before starting the animation in seconds. Defaults to 0. */
  delay?: number;
  /** Whether to start the animation once it enters the viewport. Defaults to true. */
  once?: boolean;
  /** Precision of the number (decimal places). Defaults to 0. */
  precision?: number;
  /** Optional class name for the wrapper element */
  className?: string;
}

/**
 * CountUp component that animates a numeric value from a start value to an end value.
 * Useful for stats, counters, and progress indicators.
 */
export const CountUp: React.FC<CountUpProps> = ({
  to,
  from = 0,
  duration = 1,
  delay = 0,
  once = true,
  precision = 0,
  className = '',
}) => {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once });

  useIsomorphicLayoutEffect(() => {
    if (!isInView) return;

    const node = nodeRef.current;
    if (!node) return;

    const controls = animate(from, to, {
      duration,
      delay,
      onUpdate(value) {
        node.textContent = value.toFixed(precision);
      },
      ease: 'easeOut',
    });

    return () => controls.stop();
  }, [from, to, duration, delay, precision, isInView]);

  return (
    <span ref={nodeRef} className={className}>
      {from.toFixed(precision)}
    </span>
  );
};
