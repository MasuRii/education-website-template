import { expect,test } from '@playwright/test';

test.describe('Error Handling', () => {
  test('should display 404 page for invalid routes', async ({ page }) => {
    // Relative to baseURL: http://localhost:4321/education-website-template/
    await page.goto('invalid-route-that-does-not-exist');
    
    // Check for 404 heading or specific text
    await expect(page.locator('h1')).toContainText('Page Not Found');
    // Use more specific locator for the big 404 text
    await expect(page.locator('div', { hasText: '404' }).nth(1)).toBeVisible();
    
    // Check navigation buttons on 404 page
    const homeButton = page.locator('text=Back to Home');
    await expect(homeButton).toBeVisible();
    await homeButton.click();
    // After clicking, should be at base URL (with or without trailing slash)
    await expect(page).toHaveURL(/.*\/education-website-template\/?$/);
  });

  test('should handle broken course thumbnails without crashing', async ({ page }) => {
    // Intercept course thumbnail requests and return 404
    await page.route('**/assets/placeholders/courses/course-*.jpg', (route) => {
      route.fulfill({ status: 404 });
    });

    await page.goto('courses');

    // The page should still load and show the course cards
    const courseCard = page.locator('[aria-label*="Course:"]').first();
    await expect(courseCard).toBeVisible();
    
    // The image will be present in the DOM (initially)
    const img = courseCard.locator('img').first();
    await expect(img).toBeVisible();
  });

  test('should handle invalid theme in localStorage gracefully', async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem('education-platform-theme', JSON.stringify({ state: { theme: 'invalid-theme' } }));
    });

    await page.goto('');

    // It should fall back to default (light or dark depending on system)
    // and NOT crash.
    const html = page.locator('html');
    const themeAttr = await html.getAttribute('data-theme');
    expect(['light', 'dark']).toContain(themeAttr);
    
    await expect(page.locator('header')).toBeVisible();
  });

  test('should handle corrupted JSON in localStorage gracefully', async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem('education-platform-theme', 'corrupted-non-json-data');
    });

    await page.goto('');

    // Should still load and not crash
    await expect(page.locator('header')).toBeVisible();
    const html = page.locator('html');
    const themeAttr = await html.getAttribute('data-theme');
    expect(['light', 'dark']).toContain(themeAttr);
  });
});
