import { expect,test } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Education Website Template/);
});

test('navigation works', async ({ page }) => {
  await page.goto('/');
  // Click on Courses link using a more robust selector
  await page.getByRole('link', { name: 'Courses', exact: true }).first().click();
  await expect(page).toHaveURL(/\/courses/);
  // Match "Explore Courses"
  await expect(page.locator('h1')).toContainText(/Explore Courses/i);
});

test('search works', async ({ page }) => {
  await page.goto('/courses');
  // Use a more specific selector for the search input on the courses page
  const searchInput = page.getByPlaceholder(/Search by title or description/i);
  await searchInput.fill('Banking');
  await searchInput.press('Enter');
  // Check if some results are displayed (titles are h3)
  const courseTitles = page.locator('h3');
  await expect(courseTitles.first()).toBeVisible();
  await expect(courseTitles.first()).toContainText(/Banking/i);
});
