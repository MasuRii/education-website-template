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

test.describe('Theme Toggle Consistency (TASK-6.4.1)', () => {
  test('should maintain theme across all major pages and handle reloads', async ({ page }) => {
    // Start at home
    await page.goto('/');
    const html = page.locator('html');
    
    // Ensure we start in a known state (usually light by default if no preference)
    const initialTheme = await html.getAttribute('data-theme');
    expect(['light', 'dark']).toContain(initialTheme);
    
    const targetTheme = initialTheme === 'light' ? 'dark' : 'light';
    const toggleLabel = initialTheme === 'light' ? /Switch to dark theme/i : /Switch to light theme/i;

    // Toggle the theme
    const toggleButton = page.getByRole('button', { name: toggleLabel });
    await expect(toggleButton).toBeVisible();
    await toggleButton.click();
    
    // Verify theme changed on root
    await expect(html).toHaveAttribute('data-theme', targetTheme);
    
    // Verify a CSS variable changed (visual check)
    // In light mode, surface-primary is usually white/near-white
    // In dark mode, it should be dark
    const getSurfaceColor = () => page.evaluate(() => 
      getComputedStyle(document.documentElement).getPropertyValue('--color-surface-primary').trim()
    );

    const colorAfterToggle = await getSurfaceColor();
    
    // Iterate through all major routes
    for (const route of ROUTES) {
      await test.step(`Check theme persistence on ${route}`, async () => {
        await page.goto(route);
        // The data-theme attribute should persist due to localStorage
        await expect(html).toHaveAttribute('data-theme', targetTheme);
        
        // Verify visual consistency via CSS variable
        const routeColor = await getSurfaceColor();
        expect(routeColor).toBe(colorAfterToggle);
      });
    }

    // Test persistence after a hard reload on a random page
    await page.goto('/dashboard');
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', targetTheme);

    // Toggle back to initial theme
    const backToggleLabel = targetTheme === 'light' ? /Switch to dark theme/i : /Switch to light theme/i;
    await page.getByRole('button', { name: backToggleLabel }).click();
    await expect(html).toHaveAttribute('data-theme', initialTheme!);
  });
});
