import { expect, test } from '@playwright/test';

test.describe('Element Stability & Interaction (TASK-6.4.4)', () => {
  
  test('courses page: elements should remain stable during filtering and searching', async ({ page }) => {
    await page.goto('/courses');
    
    // Wait for initial load
    const courseGrid = page.locator('.grid').first();
    await expect(courseGrid).toBeVisible();
    await expect(page.locator('.grid h3').first()).toBeVisible();
    
    const initialCourseCount = await page.locator('.grid h3').count();
    expect(initialCourseCount).toBeGreaterThan(0);

    // 1. Test Search Interaction
    const searchInput = page.getByPlaceholder(/Search by title or description/i);
    await searchInput.fill('React');
    
    // Results should update
    // We expect the grid to still be visible and not crash
    await expect(courseGrid).toBeVisible();
    
    // 2. Test Category Filter Interaction
    await page.click('button:has-text("Category")');
    const categoryOption = page.locator('role=menuitemcheckbox').first();
    const categoryName = await categoryOption.innerText();
    await categoryOption.click();
    
    // Verify badge appears
    await expect(page.locator('.hidden.lg\\:block').locator(`text=${categoryName}`)).toBeVisible();
    await expect(courseGrid).toBeVisible();

    // 3. Test Level Filter Interaction
    await page.click('button:has-text("Level")');
    await page.click('role=menuitemcheckbox[name="Beginner"]');
    
    await expect(page.locator('.hidden.lg\\:block').locator('text=Beginner')).toBeVisible();
    await expect(courseGrid).toBeVisible();

    // 4. Test Clear Filters
    await page.click('button:has-text("Clear all filters")');
    await expect(page.locator('.hidden.lg\\:block').locator('text=Beginner')).not.toBeVisible();
    await expect(courseGrid).toBeVisible();
    
    // Ensure course count returned to something reasonable (not 0)
    const finalCourseCount = await page.locator('h3').count();
    expect(finalCourseCount).toBeGreaterThan(0);
  });

  test('dashboard page: elements should be visible after hydration', async ({ page }) => {
    // Login first
    await page.goto('/login');
    await page.fill('input[type="email"]', 'student@example.com');
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');
    
    // Should be redirected to dashboard
    await page.waitForURL(/\/dashboard/);
    await expect(page).toHaveURL(/\/dashboard/);
    
    // Verify main sections are visible after hydration
    await expect(page.locator('h1:has-text("Dashboard")')).toBeVisible();
    await expect(page.locator('text=Enrolled Courses')).toBeVisible();
    await expect(page.locator('text=In Progress')).toBeVisible();
    await expect(page.getByText('Completed', { exact: true })).toBeVisible();
    
    // Scroll and check for stability (no layout shifts that hide elements)
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(page.locator('h2:has-text("Recently Enrolled")')).toBeVisible();
    await expect(page.locator('h3:has-text("Recommended for You")')).toBeVisible();
  });

  test('admin page: elements should remain stable during tab switching', async ({ page }) => {
    // Login as admin
    await page.goto('/login');
    await page.fill('input[type="email"]', 'alice.johnson@example.com');
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');
    
    // Ensure login finished
    await page.waitForURL(/\/dashboard/);
    
    // Navigate to admin
    await page.goto('/admin');
    
    // Verify overview tab is active and visible
    await expect(page.locator('h1:has-text("Admin Panel")')).toBeVisible();
    await expect(page.locator('text=Total Revenue')).toBeVisible();
    await expect(page.locator('h3:has-text("Recent Course Activity")')).toBeVisible();
    
    // 1. Switch to Course Management
    await page.click('role=tab[name="Course Management"]');
    await expect(page.locator('h3:has-text("Platform Courses")')).toBeVisible();
    await expect(page.getByRole('tabpanel').filter({ visible: true }).locator('table')).toBeVisible();
    
    // 2. Switch to User Management
    await page.click('role=tab[name="User Management"]');
    await expect(page.locator('h3:has-text("User Directory")')).toBeVisible();
    await expect(page.getByRole('tabpanel').filter({ visible: true }).locator('table')).toBeVisible();
    
    // 3. Switch to Analytics
    await page.click('role=tab[name="Analytics"]');
    await expect(page.locator('h3:has-text("Advanced Analytics")')).toBeVisible();
    
    // 4. Switch back to Overview and verify state (Overview has forceMount)
    await page.click('role=tab[name="Overview"]');
    await expect(page.locator('text=Total Revenue')).toBeVisible();
  });

});
