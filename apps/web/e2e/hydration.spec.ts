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

test.describe('Hydration Consistency (TASK-6.4.3)', () => {
  test('should not have hydration warnings in console on major pages', async ({ page }) => {
    const warnings: string[] = [];

    // Listen for console messages
    page.on('console', (msg) => {
      const text = msg.text();
      // React hydration warnings usually contain these strings
      if (
        msg.type() === 'error' || 
        msg.type() === 'warning'
      ) {
        if (
          text.toLowerCase().includes('hydration') || 
          text.toLowerCase().includes('did not match') ||
          text.toLowerCase().includes('text content did not match')
        ) {
          warnings.push(`[${msg.type()}] ${text}`);
        }
      }
    });

    // Iterate through all major routes
    for (const route of ROUTES) {
      await test.step(`Check hydration on ${route}`, async () => {
        await page.goto(route);
        // Wait for a bit to ensure all effects have run
        await page.waitForTimeout(500);
        
        // We expect zero hydration warnings
        if (warnings.length > 0) {
          console.error(`Hydration warnings found on ${route}:`, warnings);
        }
        expect(warnings, `Found hydration warnings on ${route}`).toHaveLength(0);
      });
    }
  });
});
