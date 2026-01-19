import { describe, expect, it } from 'vitest';

import { cn } from '../cn';

describe('cn utility', () => {
  it('should merge class names correctly', () => {
    expect(cn('class1', 'class2')).toBe('class1 class2');
  });

  it('should handle conditional class names', () => {
    expect(cn('class1', true && 'class2', false && 'class3')).toBe(
      'class1 class2'
    );
  });

  it('should merge tailwind classes correctly (tailwind-merge)', () => {
    // tailwind-merge should resolve conflicts
    expect(cn('px-2 py-2', 'p-4')).toBe('p-4');
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
  });

  it('should handle arrays and objects', () => {
    expect(cn(['class1', 'class2'], { class3: true, class4: false })).toBe(
      'class1 class2 class3'
    );
  });

  it('should handle empty or undefined inputs', () => {
    expect(cn()).toBe('');
    expect(cn(undefined, null, false, '')).toBe('');
  });
});
