import { expect,test } from '@playwright/test';

test('basic smoke test', async ({ page }) => {
  await page.goto('./');
  // Just check if the page loads for now
  await expect(page).toBeDefined();
});
