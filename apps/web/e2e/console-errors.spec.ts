import { expect, test } from '@playwright/test';

const ROUTES = [
  '/',
  '/courses',
  '/categories',
  '/my-courses',
  '/dashboard',
  '/profile',
  '/admin',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/cart',
];

test.describe('Console Verification - CSS Errors (TASK-6.6.1)', () => {
  test('should not have CSS parsing errors in console', async ({ page }) => {
    const errors: string[] = [];

    // Listen for console messages
    page.on('console', (msg) => {
      const text = msg.text();
      // Browser CSS parsing errors usually contain 'CSS' or specific property names
      // that were identified in diagnostics (opacity, text-size-adjust, column-gap)
      if (
        msg.type() === 'error' || 
        msg.type() === 'warning'
      ) {
        if (
          text.toLowerCase().includes('css') || 
          text.toLowerCase().includes('parsing error') ||
          text.toLowerCase().includes('invalid property') ||
          text.toLowerCase().includes('unknown property') ||
          text.toLowerCase().includes('text-size-adjust') ||
          text.toLowerCase().includes('column-gap')
        ) {
          errors.push(`[${msg.type()}] ${text}`);
        }
      }
    });

    // Iterate through all major routes
    for (const route of ROUTES) {
      await test.step(`Check CSS errors on ${route}`, async () => {
        await page.goto(route);
        // Wait for a bit to ensure all CSS is processed
        await page.waitForTimeout(500);
        
        if (errors.length > 0) {
          console.error(`CSS errors found on ${route}:`, errors);
        }
        expect(errors, `Found CSS errors on ${route}`).toHaveLength(0);
      });
    }
  });
});
