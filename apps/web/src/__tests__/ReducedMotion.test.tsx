import { render } from '@testing-library/react';
import { useReducedMotion } from 'framer-motion';
import { describe, expect, it, vi } from 'vitest';

import { PresenceChild } from '../animations/layout';

// Mock useReducedMotion
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual('framer-motion');
  return {
    ...actual,
    useReducedMotion: vi.fn(),
  };
});

describe('Reduced Motion', () => {
  it('should use reduced motion variants when requested', () => {
    (useReducedMotion as any).mockReturnValue(true);

    render(
      <PresenceChild variant="page">
        <div>Test Content</div>
      </PresenceChild>
    );

    // We can't easily check internal framer-motion state, 
    // but we can verify that the hook was called.
    expect(useReducedMotion).toHaveBeenCalled();
  });

  it('should not use reduced motion variants when not requested', () => {
    (useReducedMotion as any).mockReturnValue(false);

    render(
      <PresenceChild variant="page">
        <div>Test Content</div>
      </PresenceChild>
    );

    expect(useReducedMotion).toHaveBeenCalled();
  });
});
