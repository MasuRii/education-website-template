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

test.describe('Scroll Anchoring Verification (TASK-6.6.4)', () => {
  test('should not have scroll anchoring warnings in console', async ({ page }) => {
    const warnings: string[] = [];

    // Listen for console messages
    page.on('console', (msg) => {
      const text = msg.text();
      // Scroll anchoring warnings usually contain these keywords
      if (
        msg.type() === 'error' || 
        msg.type() === 'warning'
      ) {
        if (
          text.toLowerCase().includes('scroll') || 
          text.toLowerCase().includes('anchoring') ||
          text.toLowerCase().includes('overflow-anchor')
        ) {
          // Exclude known browser/extension warnings if any
          if (!text.includes('chrome-extension')) {
            warnings.push(`[${msg.type()}] ${text}`);
          }
        }
      }
    });

    // Iterate through all major routes
    for (const route of ROUTES) {
      await test.step(`Check scroll anchoring on ${route}`, async () => {
        await page.goto(route);
        await page.waitForLoadState('networkidle');
        
        // Scroll to trigger potential layout shifts/anchoring
        await page.evaluate(() => {
          window.scrollTo(0, document.body.scrollHeight / 2);
        });
        await page.waitForTimeout(200);
        await page.evaluate(() => {
          window.scrollTo(0, document.body.scrollHeight);
        });
        await page.waitForTimeout(200);
        await page.evaluate(() => {
          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(500);
        
        if (warnings.length > 0) {
          console.error(`Scroll warnings found on ${route}:`, warnings);
        }
        expect(warnings, `Found scroll anchoring issues on ${route}`).toHaveLength(0);
      });
    }
  });
});
