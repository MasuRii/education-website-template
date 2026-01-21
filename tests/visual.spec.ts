import { expect, test } from '@playwright/test';

const pages = [
  { path: './', name: 'Home' },
  { path: './about', name: 'About' },
  { path: './courses', name: 'Courses' },
  { path: './pricing', name: 'Pricing' },
  { path: './contact', name: 'Contact' },
  { path: './faq', name: 'FAQ' },
];

test.describe('Visual regression tests', () => {
  for (const pageInfo of pages) {
    test(`should match snapshot for ${pageInfo.name} page`, async ({ page }) => {
      // Increase timeout for slow dev server
      await page.goto(pageInfo.path, { waitUntil: 'networkidle', timeout: 60000 });
      
      // Wait for any animations or images to settle
      await page.waitForTimeout(2000);
      
      // We use mask to ignore dynamic content or things that might cause flakiness
      // e.g. the theme toggle which has an animation
      await expect(page).toHaveScreenshot(`${pageInfo.name.toLowerCase()}-page.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0.05,
        mask: [page.locator('button[aria-label*="theme"]')],
      });
    });
  }

  test('should match snapshot for Home page in dark mode', async ({ page }) => {
    await page.goto('./', { waitUntil: 'networkidle', timeout: 60000 });
    
    // Toggle theme to dark
    const themeToggle = page.locator('button[aria-label*="theme"]').first();
    await themeToggle.click();
    
    // Ensure dark attribute is applied to html
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    
    // Wait for theme transition and animations
    await page.waitForTimeout(2000);
    
    await expect(page).toHaveScreenshot('home-page-dark.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.05,
      mask: [themeToggle],
    });
  });

  test('should match snapshot for mobile view of Home page', async ({ page }) => {
    // Set viewport to mobile size
    await page.setViewportSize({ width: 375, height: 667 });
    
    await page.goto('./', { waitUntil: 'networkidle', timeout: 60000 });
    
    // Wait for animations
    await page.waitForTimeout(2000);
    
    await expect(page).toHaveScreenshot('home-page-mobile.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.05,
      mask: [page.locator('button[aria-label*="theme"]')],
    });
  });
});
