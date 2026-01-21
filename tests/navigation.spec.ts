import { expect, test } from '@playwright/test';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to home page before each test
    await page.goto('./', { waitUntil: 'networkidle' });
  });

  test('should navigate to all main pages via header', async ({ page }) => {
    const navLinks = [
      { name: 'Courses', path: '/courses' },
      { name: 'About', path: '/about' },
      { name: 'Contact', path: '/contact' },
    ];

    for (const link of navLinks) {
      // Find the link in the desktop navigation
      const desktopNavLink = page.locator('nav.hidden.lg\\:flex').getByRole('link', { name: link.name, exact: true });
      await expect(desktopNavLink).toBeVisible();
      await desktopNavLink.click();
      
      // Check if the URL is correct
      await expect(page).toHaveURL(new RegExp(`${link.path}$`));
      
      // Go back to home for next iteration
      await page.goto('./', { waitUntil: 'networkidle' });
    }
  });

  test('should navigate to login page', async ({ page }) => {
    const loginLink = page.locator('div.hidden.sm\\:flex').getByRole('link', { name: 'Login' });
    await expect(loginLink).toBeVisible();
    await loginLink.click();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('should toggle theme', async ({ page }) => {
    const themeToggle = page.locator('button[aria-label^="Switch to"]').first();
    await expect(themeToggle).toBeVisible();

    // Check initial theme (usually light or follows system, but let's just toggle)
    const html = page.locator('html');
    const isInitiallyDark = await html.evaluate(el => el.classList.contains('dark'));

    await themeToggle.click();

    // Verify theme changed
    if (isInitiallyDark) {
      await expect(html).not.toHaveClass(/dark/);
    } else {
      await expect(html).toHaveClass(/dark/);
    }

    // Toggle back
    await themeToggle.click();
    if (isInitiallyDark) {
      await expect(html).toHaveClass(/dark/);
    } else {
      await expect(html).not.toHaveClass(/dark/);
    }
  });

  test('should work on mobile responsive menu', async ({ page }) => {
    // Set viewport to mobile
    await page.setViewportSize({ width: 375, height: 667 });

    const openMenuBtn = page.getByRole('button', { name: 'Open menu' });
    await expect(openMenuBtn).toBeVisible();
    
    // Desktop nav should be hidden
    await expect(page.locator('nav.hidden.lg\\:flex')).not.toBeVisible();

    // Open menu
    await openMenuBtn.click();
    
    // Note: Framer motion might render as div, let's use a more robust selector if needed
    // But since it's a React island, it might just be a div.
    
    await expect(page.getByRole('button', { name: 'Close menu' })).toBeVisible();
    
    // Check links in mobile menu
    const coursesLink = page.locator('nav.flex.flex-col.gap-4').getByRole('link', { name: 'Courses' });
    await expect(coursesLink).toBeVisible();
    await coursesLink.click();
    
    await expect(page).toHaveURL(/\/courses$/);
  });

  test('should navigate via footer links', async ({ page }) => {
    const footer = page.locator('footer');
    await footer.scrollIntoViewIfNeeded();

    const pricingLink = footer.getByRole('link', { name: 'Pricing' });
    await expect(pricingLink).toBeVisible();
    await pricingLink.click();
    
    await expect(page).toHaveURL(/\/pricing$/);
  });
});
