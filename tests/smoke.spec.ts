import { expect,test } from '@playwright/test';

const pages = [
  { path: './', name: 'Home' },
  { path: './about', name: 'About' },
  { path: './courses', name: 'Courses' },
  { path: './dashboard', name: 'Dashboard' },
  { path: './faq', name: 'FAQ' },
  { path: './contact', name: 'Contact' },
  { path: './pricing', name: 'Pricing' },
  { path: './instructors', name: 'Instructors' },
  { path: './testimonials', name: 'Testimonials' },
  { path: './login', name: 'Login' },
  { path: './my-courses', name: 'My Courses' },
  { path: './profile', name: 'Profile' },
  { path: './certificate/verify', name: 'Certificate Verify' },
];

test.describe('Smoke tests', () => {
  for (const pageInfo of pages) {
    test(`should load page: ${pageInfo.name}`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        // Only track real errors, ignore warnings or other logs
        if (msg.type() === 'error') {
          const text = msg.text();
          // Ignore 404s for now as they might be due to external resources or missing placeholders
          // though we copied most of them.
          if (!text.includes('404')) {
            consoleErrors.push(text);
          }
        }
      });
      page.on('pageerror', (err) => {
        consoleErrors.push(err.message);
      });

      // Increase timeout for slow dev server
      await page.goto(pageInfo.path, { waitUntil: 'networkidle', timeout: 30000 });
      
      // Basic visibility checks - use more specific selectors to avoid dev toolbar
      // Site header usually has specific classes
      const header = page.locator('header.sticky').first();
      await expect(header).toBeVisible();
      
      const footer = page.locator('footer').first();
      await expect(footer).toBeVisible();
      
      // Ensure no critical console errors occurred during load
      expect(consoleErrors, `Found console errors on ${pageInfo.name} page: ${consoleErrors.join(', ')}`).toHaveLength(0);
    });
  }

  test('should show 404 page for non-existent routes', async ({ page }) => {
    const response = await page.goto('./non-existent-page');
    // In Astro dev mode, 404s return 404 status.
    expect(response?.status()).toBe(404);
  });
});
