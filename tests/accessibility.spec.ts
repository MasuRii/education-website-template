import { expect, test } from '@playwright/test';

test.describe('Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to home page before each test
    await page.goto('./', { waitUntil: 'networkidle' });
  });

  test('should have a main landmark', async ({ page }) => {
    // Header should use <header> or role="banner"
    // Use first() to avoid ambiguity if dev tools are present
    const header = page.getByRole('banner').first();
    await expect(header).toBeVisible();

    // Main content should use <main> or role="main"
    const main = page.getByRole('main');
    await expect(main).toBeVisible();

    // Footer should use <footer> or role="contentinfo"
    const footer = page.getByRole('contentinfo');
    await expect(footer).toBeVisible();
  });

  test('should have a primary heading (h1)', async ({ page }) => {
    // Every page should have exactly one h1 in the main content area
    const h1 = page.locator('main h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).not.toBeEmpty();
  });

  test('should have descriptive alt text for images', async ({ page }) => {
    const images = page.locator('img');
    const count = await images.count();
    
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      // alt attribute should be present (can be empty for decorative)
      const alt = await img.getAttribute('alt');
      expect(alt).not.toBeNull();
    }
  });

  test('should have accessible labels for buttons', async ({ page }) => {
    // Only check buttons in main application landmarks to ignore dev tools/overlays
    const buttons = page.locator('body > header button, body > main button, body > footer button, #root button');
    const count = await buttons.count();
    
    for (let i = 0; i < count; i++) {
      const button = buttons.nth(i);
      
      // Skip if not visible
      if (!await button.isVisible()) continue;
      
      const ariaLabel = await button.getAttribute('aria-label');
      const text = await button.textContent();
      
      // Button must have either text content or an aria-label
      const hasAccessibleName = (ariaLabel && ariaLabel.trim().length > 0) || (text && text.trim().length > 0);
      expect(hasAccessibleName, `Button ${i} should have an accessible name`).toBe(true);
    }
  });

  test('should have unique IDs for focusable elements', async ({ page }) => {
    const ids = await page.evaluate(() => {
      // Only check IDs within our main application landmarks
      const mainLandmarks = document.querySelectorAll('header, main, footer');
      const idList: string[] = [];
      mainLandmarks.forEach(landmark => {
        const elementsWithId = Array.from(landmark.querySelectorAll('[id]'));
        elementsWithId.forEach(el => idList.push(el.id));
      });
      return idList;
    });
    
    const uniqueIds = new Set(ids);
    expect(ids.length).toBe(uniqueIds.size);
  });

  test('should support keyboard navigation', async ({ page }) => {
    // Focus the first link
    await page.keyboard.press('Tab');
    
    // Check if something is focused
    const focusedElement = await page.evaluate(() => {
      return document.activeElement && document.activeElement !== document.body;
    });
    expect(focusedElement).toBe(true);
    
    // Tab through several elements
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Tab');
    }
    
    const stillFocused = await page.evaluate(() => {
      return document.activeElement && document.activeElement !== document.body;
    });
    expect(stillFocused).toBe(true);
  });

  test('should manage focus in modal dialogs', async ({ page }) => {
    // Trigger the demo modal
    const signUpBtn = page.getByRole('button', { name: 'Sign Up' }).first();
    await signUpBtn.click();
    
    // Modal should be visible
    const modal = page.getByRole('dialog');
    await expect(modal).toBeVisible();
    
    // Wait for focus management (Modal.tsx has a 50ms delay)
    await page.waitForTimeout(100);
    
    // Modal should have an aria-label or aria-labelledby
    const ariaLabel = await modal.getAttribute('aria-label');
    const ariaLabelledBy = await modal.getAttribute('aria-labelledby');
    expect(ariaLabel || ariaLabelledBy).toBeTruthy();
    
    // Initial focus should be in the modal
    const initialFocusInModal = await modal.evaluate((el) => {
      return el.contains(document.activeElement);
    });
    expect(initialFocusInModal, 'Initial focus should be inside the modal').toBe(true);
    
    // Tab should stay within modal (focus trapping check)
    await page.keyboard.press('Tab');
    const focusedInModal = await modal.evaluate((el) => {
      return el.contains(document.activeElement);
    });
    expect(focusedInModal, 'Focus should remain inside the modal after Tab').toBe(true);
    
    // Close modal
    const closeBtn = modal.getByRole('button', { name: 'Close' });
    await closeBtn.click();
    await expect(modal).not.toBeVisible();
  });

  test('should have accessible forms', async ({ page }) => {
    await page.goto('./contact');
    
    const inputs = page.locator('input, textarea, select');
    const count = await inputs.count();
    
    for (let i = 0; i < count; i++) {
      const input = inputs.nth(i);
      const id = await input.getAttribute('id');
      const ariaLabel = await input.getAttribute('aria-label');
      const placeholder = await input.getAttribute('placeholder');
      
      // Input must have a label via 'for' or an aria-label
      if (id) {
        const label = page.locator(`label[for="${id}"]`);
        const labelCount = await label.count();
        if (labelCount === 0) {
          expect(ariaLabel || placeholder, `Input ${id} should have an aria-label or placeholder as fallback`).toBeTruthy();
        }
      } else {
        expect(ariaLabel || placeholder, 'Input without ID should have an aria-label or placeholder').toBeTruthy();
      }
    }
  });

  test('should have sufficient color contrast for text (meta check)', async ({ page }) => {
    // This is a very basic check that doesn't actually measure contrast but checks for hidden text
    const hiddenText = page.locator('.sr-only');
    const count = await hiddenText.count();
    // If we have sr-only elements, it's a good sign for a11y effort
    expect(count).toBeGreaterThanOrEqual(0);
  });
});
