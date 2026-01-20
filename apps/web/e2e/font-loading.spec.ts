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

test.describe('Font Loading Verification (TASK-6.6.3)', () => {
  test('should not have font loading warnings or errors in console', async ({ page }) => {
    const warnings: string[] = [];

    // Listen for console messages
    page.on('console', (msg) => {
      const text = msg.text();
      // Font-related warnings usually contain these keywords
      if (
        msg.type() === 'error' || 
        msg.type() === 'warning'
      ) {
        if (
          text.toLowerCase().includes('font') || 
          text.toLowerCase().includes('preload') ||
          text.toLowerCase().includes('layout shift') ||
          text.toLowerCase().includes('slow network')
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
      await test.step(`Check font loading on ${route}`, async () => {
        await page.goto(route);
        // Wait for fonts to potentially load/fail
        await page.waitForLoadState('networkidle');
        
        if (warnings.length > 0) {
          console.error(`Font warnings found on ${route}:`, warnings);
        }
        expect(warnings, `Found font loading issues on ${route}`).toHaveLength(0);
      });
    }
  });

  test('fonts should be correctly preloaded', async ({ page }) => {
    const responses: string[] = [];
    page.on('response', response => {
      if (response.request().resourceType() === 'font') {
        responses.push(response.url());
      }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Verify at least one font was loaded (Inter or Plus Jakarta Sans)
    const hasInter = responses.some(url => url.includes('inter'));
    const hasPlusJakarta = responses.some(url => url.includes('plus-jakarta-sans') || url.includes('Plus_Jakarta_Sans'));
    
    expect(hasInter || hasPlusJakarta).toBe(true);
  });
});
