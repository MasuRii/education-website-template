import { expect,test } from '@playwright/test';

test.describe('Certificate Verification', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('./certificate/verify');
    // Wait for hydration
    await expect(page.locator('button:has-text("Verify")')).toBeVisible();
    await page.waitForTimeout(500); // Give React a moment to hydrate
  });

  test('should display verification form', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Certificate Verification');
    await expect(page.locator('input[placeholder*="CERT-"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Verify' })).toBeVisible();
  });

  test('should verify a valid certificate ID', async ({ page }) => {
    const validId = 'CERT-REACT-2026-001';
    await page.fill('input[placeholder*="CERT-"]', validId);
    await page.getByRole('button', { name: 'Verify' }).click();

    // Should show verified certificate
    await expect(page.locator('text=Verified Authentic Certificate')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('h3:text("Alice Johnson")')).toBeVisible();
    await expect(page.locator('h4:text("Advanced React 19 Patterns")')).toBeVisible();
    await expect(page.locator('span:text("CERT-REACT-2026-001")')).toBeVisible();
  });

  test('should show error for invalid certificate ID', async ({ page }) => {
    const invalidId = 'INVALID-ID-999';
    await page.fill('input[placeholder*="CERT-"]', invalidId);
    await page.getByRole('button', { name: 'Verify' }).click();

    await expect(page.locator('text=Certificate not found')).toBeVisible({ timeout: 10000 });
  });

  test('should verify automatically from URL parameter', async ({ page }) => {
    const validId = 'CERT-ASTRO-2026-002';
    await page.goto(`./certificate/verify?id=${validId}`);

    await expect(page.locator('text=Verified Authentic Certificate')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('h4:text("Astro 5.0 Performance Optimization")')).toBeVisible();
  });
});
