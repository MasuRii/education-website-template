import { expect, test } from '@playwright/test';

test.describe('Theme Toggle Functionality', () => {
  test('should toggle theme and persist it across pages', async ({ page }) => {
    // 1. Navigate to Home page
    await page.goto('/');
    
    // Initial theme check
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', /light|dark/);
    
    const initialTheme = await html.getAttribute('data-theme');
    const targetTheme = initialTheme === 'light' ? 'dark' : 'light';
    
    // 2. Toggle theme
    // The button has aria-label="Switch to dark theme" if it's currently light
    const toggleButton = page.getByRole('button', { name: /Switch to (dark|light) theme/i });
    await toggleButton.click();
    
    // Verify theme changed on root element
    await expect(html).toHaveAttribute('data-theme', targetTheme);
    
    // 3. Navigate to Courses page
    await page.click('nav >> text=Courses');
    await expect(page).toHaveURL(/\/courses/);
    
    // Verify theme persists on Courses page
    await expect(html).toHaveAttribute('data-theme', targetTheme);
    
    // 4. Navigate to About page
    await page.click('nav >> text=About');
    await expect(page).toHaveURL(/\/about/);
    
    // Verify theme persists on About page
    await expect(html).toHaveAttribute('data-theme', targetTheme);
    
    // 5. Reload page and verify persistence
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', targetTheme);
  });
});
