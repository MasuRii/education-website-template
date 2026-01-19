import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { CountUp } from '../CountUp';

// Mock framer-motion's useInView to always return true
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual('framer-motion');
  return {
    ...(actual as any),
    useInView: () => true,
    animate: (from: number, to: number, options: any) => {
      // Immediate update for testing
      if (options.onUpdate) {
        options.onUpdate(to);
      }
      return { stop: () => {} };
    },
  };
});

describe('CountUp', () => {
  it('renders start value initially', () => {
    render(<CountUp from={0} to={100} />);
    expect(screen.getByText('100')).toBeInTheDocument();
  });

  it('handles precision', () => {
    render(<CountUp from={0} to={100.55} precision={2} />);
    expect(screen.getByText('100.55')).toBeInTheDocument();
  });

  it('applies className', () => {
    render(<CountUp from={0} to={100} className="custom-class" />);
    expect(screen.getByText('100')).toHaveClass('custom-class');
  });
});
