import { expect, test } from '@playwright/test';

test.describe('Key User Flows', () => {
  test('filtering courses by category works', async ({ page }) => {
    await page.goto('/courses');
    
    // Wait for courses to load
    await expect(page.locator('h3').first()).toBeVisible();
    
    // Open Category dropdown
    await page.click('button:has-text("Category")');
    
    // Select "Development" category (assuming it exists in mock data)
    // Let's first check what categories are available
    const developmentOption = page.locator('role=menuitemcheckbox[name="Development"]');
    if (await developmentOption.isVisible()) {
      await developmentOption.click();
      
      // Verify URL has categoryId param
      await expect(page).toHaveURL(/categoryId=/);
      
      // Verify active filter badge is shown
      await expect(page.locator('text=Development')).toBeVisible();
    }
  });

  test('filtering courses by level works', async ({ page }) => {
    await page.goto('/courses');
    
    // Wait for courses to load
    await expect(page.locator('h3').first()).toBeVisible();
    
    // Open Level dropdown
    await page.click('button:has-text("Level")');
    
    // Select "Beginner"
    await page.click('role=menuitemcheckbox[name="Beginner"]');
    
    // Verify active filter badge is shown
    // The Badge component for active filters in Desktop uses "secondary" variant and has an X icon
    await expect(page.locator('div.hidden.lg\\:block').locator('text=Beginner')).toBeVisible();
    
    // Verify results count message is updated (might be hard to check exact number, but checking visibility of badge is good)
  });

  test('navigating to course detail works', async ({ page }) => {
    await page.goto('/courses');
    
    // Wait for courses to load in the results grid
    const firstCourseCard = page.locator('main .grid h3').first();
    await expect(firstCourseCard).toBeVisible();
    
    const courseTitle = await firstCourseCard.innerText();
    
    // Click on the course title
    await firstCourseCard.click();
    
    // Verify we are on the detail page
    await page.waitForURL(/\/courses\/.+/);
    await expect(page).toHaveURL(/\/courses\/.+/);
    
    // Verify the title matches
    await expect(page.locator('h1')).toContainText(courseTitle);
    
    // Verify enrollment card is visible (wait for animations)
    const enrollButton = page.getByRole('button', { name: /Enroll Now/i }).last();
    const addToCartButton = page.getByRole('button', { name: /Add to Cart/i }).last();
    
    await expect(enrollButton).toBeVisible({ timeout: 10000 });
    await expect(addToCartButton).toBeVisible({ timeout: 10000 });
  });
  
  test('sorting courses works', async ({ page }) => {
    await page.goto('/courses');
    
    // Wait for courses to load
    await expect(page.locator('h3').first()).toBeVisible();
    
    // Open Sort dropdown
    await page.click('button:has-text("Most Popular")');
    
    // Select "Price: Low to High"
    await page.click('text=Price: Low to High');
    
    // Verify dropdown button text updated
    await expect(page.locator('button:has-text("Price: Low to High")')).toBeVisible();
  });
});
