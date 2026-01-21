import { useStore } from '@nanostores/react';

import { reducedMotionStore } from '../stores/accessibilityStore';

/**
 * Hook to access accessibility settings.
 * Returns whether reduced motion is enabled (either via system preference or manual toggle).
 */
export function useAccessibility() {
  const isReducedMotion = useStore(reducedMotionStore);
  
  return {
    isReducedMotion
  };
}
