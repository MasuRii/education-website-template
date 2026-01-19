import { useState } from 'react';

/**
 * Hook to manage will-change property for performance.
 * It enables will-change at the start of an animation and disables it at the end
 * to save memory while providing GPU acceleration during motion.
 */
export const useWillChange = (properties: string = 'transform, opacity') => {
  const [isAnimating, setIsAnimating] = useState(false);

  const onAnimationStart = () => setIsAnimating(true);
  const onAnimationComplete = () => setIsAnimating(false);

  const style = isAnimating ? { willChange: properties } : {};

  return {
    onAnimationStart,
    onAnimationComplete,
    style,
    isAnimating,
  };
};

export default useWillChange;
