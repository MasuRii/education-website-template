import { expect, test } from '@playwright/test';

test.describe('Regression - Critical User Flows', () => {
  
  test('Flow: Login -> Dashboard -> Course -> Lesson -> Progress', async ({ page }) => {
    // 1. Login with demo account
    await page.goto('./login');
    await expect(page.locator('h2')).toContainText('Welcome Back');
    
    // Click demo login button
    await page.getByRole('button', { name: 'Use Demo Account' }).click();
    
    // 2. Verify Dashboard
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('heading', { name: /Welcome back/i })).toBeVisible();
    await expect(page.locator('text=Alice Johnson')).toBeVisible();

    // 3. Navigate to a course from dashboard
    // Looking for a course card in the "Continue Learning" or "Enrolled Courses" section
    const firstCourseCard = page.locator('[aria-label^="Course:"]').first();
    await expect(firstCourseCard).toBeVisible({ timeout: 10000 });
    const courseTitle = await firstCourseCard.locator('h3, h4').first().textContent();
    await firstCourseCard.click();

    // 4. Verify Course Detail Page
    await expect(page.locator('h1')).toContainText(courseTitle?.trim() || '', { timeout: 10000 });
    const startLearningBtn = page.getByRole('button', { name: 'Start Learning' });
    await expect(startLearningBtn).toBeVisible();
    await startLearningBtn.click();

    // 5. Verify Lesson Page
    await expect(page).toHaveURL(/\/lessons\//);
    await expect(page.locator('h1').first()).toBeVisible();
    
    // 6. Test Lesson Navigation & Completion
    const markCompleteBtn = page.getByRole('button', { name: /Mark Complete|Completed/i });
    await expect(markCompleteBtn).toBeVisible();
    
    const initialState = await markCompleteBtn.textContent();
    await markCompleteBtn.click();
    
    // Verify state changed
    await expect(async () => {
      const toggledState = await markCompleteBtn.textContent();
      expect(toggledState).not.toBe(initialState);
    }).toPass();
  });

  test('Flow: Course Enrollment and Discovery', async ({ page }) => {
    await page.goto('./courses');
    await expect(page.locator('h1')).toContainText('Explore Our Courses');
    
    // Search for a course
    const searchInput = page.getByPlaceholder(/Search by title or description/i);
    await expect(searchInput).toBeVisible();
    await searchInput.fill('Investment');
    
    // Verify results filtered
    await page.waitForTimeout(1000);
    
    const courseCards = page.locator('[aria-label^="Course:"]').filter({ hasText: /Investment/i });
    await expect(courseCards.first()).toBeVisible({ timeout: 10000 });
    
    // Click on the first result
    await courseCards.first().click();
    await expect(page.locator('h1')).toContainText(/Investment/i, { timeout: 10000 });
    
    // Check curriculum tabs
    const curriculumTab = page.getByRole('tab', { name: 'Curriculum' });
    await curriculumTab.click();
    await expect(page.locator('text=Course Content').first()).toBeVisible();
  });

  test('Flow: Theme Consistency across Navigation', async ({ page }) => {
    await page.goto('./');
    
    const themeToggle = page.locator('button[aria-label^="Switch to"]').first();
    const html = page.locator('html');
    
    // Set to dark mode (or just toggle)
    const initialTheme = await html.getAttribute('data-theme');
    await themeToggle.click();
    const toggledTheme = await html.getAttribute('data-theme');
    expect(toggledTheme).not.toBe(initialTheme);
    
    // Navigate to another page - use exact: true for header links
    await page.locator('nav.hidden.lg\\:flex').getByRole('link', { name: 'About', exact: true }).click();
    await expect(page).toHaveURL(/about/);
    
    // Verify theme persisted
    const persistedTheme = await html.getAttribute('data-theme');
    expect(persistedTheme).toBe(toggledTheme);
  });

  test('Flow: Global Navigation and Breadcrumbs', async ({ page }) => {
    await page.goto('./pricing');
    
    // Check breadcrumbs
    const breadcrumbs = page.locator('nav[aria-label="Breadcrumb"]');
    await expect(breadcrumbs).toBeVisible();
    await expect(breadcrumbs).toContainText('Home');
    await expect(breadcrumbs).toContainText('Pricing');
    
    // Navigate back home via breadcrumb
    await breadcrumbs.getByRole('link', { name: 'Home' }).click();
    await expect(page).toHaveURL(/education-website-template\/?$/);
  });

  test('Flow: Mobile Menu Navigation', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('./');
    
    const openMenuBtn = page.getByRole('button', { name: 'Open menu' });
    await openMenuBtn.click();
    
    // Use a more specific locator for the mobile menu link
    const mobileMenu = page.locator('nav.flex.flex-col.gap-4');
    const coursesLink = mobileMenu.getByRole('link', { name: 'Courses', exact: true });
    await expect(coursesLink).toBeVisible();
    
    await coursesLink.click();
    await expect(page).toHaveURL(/courses/);
  });

  test('Flow: Image Asset Integrity in High-Impact Areas', async ({ page }) => {
    // 1. Check Dashboard course thumbnails (Student View)
    // Go to dashboard directly - it has a fallback mock user for demo
    await page.goto('./dashboard');
    
    // Wait for the dashboard content to load
    await expect(page.getByText('Continue Learning')).toBeVisible({ timeout: 10000 });
    
    // Check course thumbnails in "Continue Learning" and "Recommended for You"
    // CourseCard has aria-label starting with "Course:"
    const courseCards = page.locator('[aria-label^="Course:"]');
    const cardCount = await courseCards.count();
    expect(cardCount, 'No course cards found on dashboard').toBeGreaterThan(0);
    
    for (let i = 0; i < cardCount; i++) {
      const card = courseCards.nth(i);
      const img = card.locator('img').first();
      
      // Ensure image is visible
      await expect(img).toBeVisible();
      
      const isLoaded = await img.evaluate((element: HTMLImageElement) => {
        return element.complete && element.naturalWidth > 0;
      });
      const src = await img.getAttribute('src');
      expect(isLoaded, `Course thumbnail ${src} failed to load on dashboard (card ${i})`).toBe(true);
    }

    // 2. Check Instructor avatars on Instructors page
    await page.goto('./instructors');
    await expect(page.locator('h1')).toContainText('Learn from the');
    
    const instructorAvatars = page.locator('img[alt$="Profile"]'); 
    const avatarCount = await instructorAvatars.count();
    expect(avatarCount).toBeGreaterThan(0);
    
    for (let i = 0; i < Math.min(avatarCount, 8); i++) {
      const img = instructorAvatars.nth(i);
      await expect(img).toBeVisible();
      
      const isLoaded = await img.evaluate((element: HTMLImageElement) => {
        return element.complete && element.naturalWidth > 0;
      });
      const src = await img.getAttribute('src');
      expect(isLoaded, `Instructor avatar ${src} failed to load`).toBe(true);
    }

    // 3. Navigate through course cards and verify images
    await page.goto('./courses');
    await expect(page.locator('h1')).toContainText('Explore Our Courses');
    
    const exploreCourseCards = page.locator('[aria-label^="Course:"]');
    const exploreCardCount = await exploreCourseCards.count();
    expect(exploreCardCount).toBeGreaterThan(0);

    for (let i = 0; i < Math.min(exploreCardCount, 2); i++) {
      const card = exploreCourseCards.nth(i);
      const thumbnail = card.locator('img').first();
      
      await expect(thumbnail).toBeVisible();
      const isLoaded = await thumbnail.evaluate((element: HTMLImageElement) => {
        return element.complete && element.naturalWidth > 0;
      });
      expect(isLoaded, `Course card ${i} thumbnail failed to load`).toBe(true);
      
      // Navigate to detail
      await card.click();
      
      // On detail page, check for images
      await page.waitForLoadState('networkidle');
      const detailImages = page.locator('img');
      const detailImageCount = await detailImages.count();
      expect(detailImageCount).toBeGreaterThan(0);
      
      // Check the first image (usually hero)
      const firstImg = detailImages.first();
      await expect(firstImg).toBeVisible();
      const isHeroLoaded = await firstImg.evaluate((element: HTMLImageElement) => {
        return element.complete && element.naturalWidth > 0;
      });
      expect(isHeroLoaded, `Course detail image failed to load for card ${i}`).toBe(true);
      
      await page.goBack();
      await expect(page.locator('h1')).toContainText('Explore Our Courses');
    }
  });
});

