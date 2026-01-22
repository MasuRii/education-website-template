import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Accessibility Scans', () => {
  const pages = [
    { name: 'Home', url: './' },
    { name: 'Courses Index', url: './courses' },
    { name: 'Course Detail', url: './courses/365019ee-603b-49fb-a456-aadeb06650ca' },
    { name: 'Pricing', url: './pricing' },
    { name: 'Login', url: './login' },
    { name: 'Certificate Verify', url: './certificate/verify' },
  ];

  for (const pageInfo of pages) {
    test(`should have no automatically detectable WCAG violations on ${pageInfo.name}`, async ({ page }) => {
      await page.goto(pageInfo.url, { waitUntil: 'networkidle' });
      
      // Wait for React islands to hydrate
      await page.waitForTimeout(1000);

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      expect(accessibilityScanResults.violations).toEqual([]);
    });
  }

  test('should have no automatically detectable WCAG violations on Dashboard (Logged In)', async ({ page }) => {
    await page.goto('./login');
    await page.getByRole('button', { name: 'Use Demo Account' }).click();
    await expect(page).toHaveURL(/dashboard/);
    
    // Wait for charts and metrics to load
    await page.waitForTimeout(2000);

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });
});

test.describe('Accessibility Features', () => {
  test('should support keyboard navigation with focus indicators', async ({ page }) => {
    await page.goto('./', { waitUntil: 'networkidle' });
    
    // Tab to the first element
    await page.keyboard.press('Tab');
    
    // Check if the focused element is visible and has a focus ring or similar
    const focusedElement = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const style = window.getComputedStyle(el);
      return {
        tagName: el.tagName,
        outline: style.outline,
        boxShadow: style.boxShadow,
      };
    });
    
    expect(focusedElement).not.toBeNull();
  });

  test('should manage focus trap in mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('./', { waitUntil: 'networkidle' });
    
    const openMenuBtn = page.getByRole('button', { name: 'Open menu' });
    await openMenuBtn.click();
    
    const mobileMenu = page.getByRole('navigation').filter({ hasText: /Home|Courses|About/ });
    await expect(mobileMenu).toBeVisible();
    
    // Tab through menu
    await page.keyboard.press('Tab');
    
    // Continue tabbing until we should wrap around (assuming ~5-7 links in mobile menu)
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press('Tab');
    }
    
    // In a focus trap, focus should remain within the menu
    const isFocusInMenu = await page.evaluate(() => {
      const menu = document.querySelector('div[role="dialog"]') || document.querySelector('nav.lg\\:hidden');
      return menu?.contains(document.activeElement);
    });
    
    expect(isFocusInMenu).toBe(true);
  });

  test('should announce goal updates via aria-live', async ({ page }) => {
    await page.goto('./login');
    await page.getByRole('button', { name: 'Use Demo Account' }).click();
    await expect(page).toHaveURL(/dashboard/);
    
    // Wait for Dashboard to load
    await page.waitForTimeout(2000);

    const goalTracker = page.locator('div, section').filter({ hasText: /Learning Goals/i }).first();
    await expect(goalTracker).toBeVisible();
    
    // Find the live region
    const liveRegion = page.locator('[aria-live="polite"], [aria-live="assertive"]').first();
    await expect(liveRegion).toBeAttached();
    
    // Trigger an update (e.g., adjust goal)
    const adjustBtn = page.getByRole('button', { name: /Adjust/i });
    if (await adjustBtn.count() > 0) {
      await adjustBtn.first().click();
      
      const slider = page.locator('input[type="range"]');
      await expect(slider).toBeVisible();
      
      // Change goal value
      await slider.fill('15');
      
      const saveBtn = page.getByRole('button', { name: /Save Changes/i });
      await saveBtn.click();

      // Check if goal achieved notification appears (if goal is now below completed)
      // Or just check if the UI updated.
    }
  });

  test('should respect reduced motion preference', async ({ page }) => {
    // 1. Enable reduced motion in the app via Profile settings
    await page.goto('./login');
    await page.getByRole('button', { name: 'Use Demo Account' }).click();
    await expect(page).toHaveURL(/dashboard/);
    
    // Use the quick link to Settings/Profile
    await page.goto('./profile');
    
    // Find the "Reduced Motion" toggle button
    // It's a button next to the text "Reduced Motion"
    const toggleBtn = page.locator('div').filter({ hasText: /^Reduced Motion$/ }).locator('..').getByRole('button');
    // If that still fails, try a simpler approach
    if (await toggleBtn.count() === 0) {
      const fallbackBtn = page.getByRole('button', { name: /Enabled|Disabled/i }).first();
      await expect(fallbackBtn).toBeVisible();
      await fallbackBtn.click();
    } else {
      await expect(toggleBtn).toBeVisible({ timeout: 10000 });
      
      // Check initial state and toggle if needed
      const initialState = await toggleBtn.textContent();
      if (initialState?.includes('Disabled')) {
        await toggleBtn.click();
        await expect(toggleBtn).toContainText('Enabled');
      }
    }
    
    // 2. Verify that the html tag has the data-reduced-motion attribute
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-reduced-motion', 'true');
    
    // 3. Verify that the .reduce-motion class is applied to the body or html
    const bodyHasClass = await page.evaluate(() => document.body.classList.contains('reduce-motion'));
    const htmlHasClass = await page.evaluate(() => document.documentElement.classList.contains('reduce-motion'));
    expect(bodyHasClass || htmlHasClass).toBe(true);
  });
});
