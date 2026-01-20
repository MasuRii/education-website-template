import { expect, test } from '@playwright/test';

test.describe('Demo Modal Interception (TASK-6.4.2)', () => {
  test('should show demo modal when clicking social links in footer', async ({ page }) => {
    await page.goto('/');
    
    // Scroll to footer to make sure links are visible/interactable
    const footer = page.locator('footer');
    await footer.scrollIntoViewIfNeeded();

    // Find a social link in the footer - Facebook is usually there
    // Based on diagnostics, social links are in Footer.tsx line 50
    const socialLinks = page.locator('footer a[href*="facebook.com"], footer a[href*="twitter.com"], footer a[href*="linkedin.com"], footer a[href*="instagram.com"]');
    
    const count = await socialLinks.count();
    expect(count).toBeGreaterThan(0);

    const firstLink = socialLinks.first();
    const href = await firstLink.getAttribute('href');
    
    // Click the link
    await firstLink.click();

    // Verify Demo Modal appears
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible();
    await expect(modal).toContainText(/Demo Notice/i);
    await expect(modal).toContainText(href!);

    // Close the modal
    const closeButton = modal.getByRole('button', { name: /Understood/i });
    await closeButton.click();

    // Verify modal is gone
    await expect(modal).not.toBeVisible();
  });

  test('should show demo modal for instructor social links', async ({ page }) => {
    // Navigate directly to a course detail page
    const courseId = '1d8faef5-c80c-46f1-9247-a6e4d3f51c8d';
    await page.goto(`/courses/${courseId}`);
    
    // Wait for the page to load
    await expect(page.locator('h1')).toBeVisible({ timeout: 15000 });
    
    // Find the instructor section
    const instructorSection = page.locator('section').filter({ has: page.getByRole('heading', { name: /Instructor/i }) });
    await instructorSection.scrollIntoViewIfNeeded();
    
    // Find instructor social links within THAT section specifically
    const instructorSocialLink = instructorSection.locator('a[href*="linkedin.com"], a[href*="twitter.com"], a[href*="youtube.com"]').first();
    
    // Wait for it to be visible - this also handles the scroll trigger animation
    await expect(instructorSocialLink).toBeVisible({ timeout: 15000 });
    
    const href = await instructorSocialLink.getAttribute('href');
    await instructorSocialLink.click();

    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible();
    await expect(modal).toContainText(/External Link Notice/i);
    await expect(modal).toContainText(href!);

    await modal.getByRole('button', { name: /Understood/i }).click();
    await expect(modal).not.toBeVisible();
  });

  test('should show demo modal for share button in course detail', async ({ page }) => {
    const courseId = '1d8faef5-c80c-46f1-9247-a6e4d3f51c8d';
    await page.goto(`/courses/${courseId}`);

    // Wait for the page to load
    await expect(page.locator('h1')).toBeVisible({ timeout: 15000 });

    // Find the share button - it's an ExternalLink with text "Share"
    const shareButton = page.locator('a').filter({ hasText: /^Share$/i }).first();
    
    await shareButton.scrollIntoViewIfNeeded();
    await expect(shareButton).toBeVisible({ timeout: 15000 });
    await shareButton.click();

    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible();
    await expect(modal).toContainText(/External Link Notice/i);
    await expect(modal).toContainText(/Demo Notice/i);

    await modal.getByRole('button', { name: /Understood/i }).click();
    await expect(modal).not.toBeVisible();
  });

});
