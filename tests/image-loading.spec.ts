import { expect, test } from '@playwright/test';

/**
 * tests/image-loading.spec.ts
 * 
 * Verifies that all images across main pages load successfully without 404 errors.
 * Also checks for duplicate base path patterns in image URLs.
 * 
 * Refs: TASK-3.1, TASK-3.2
 */

const pages = [
  { path: './', name: 'Home' },
  { path: './courses', name: 'Courses' },
  { path: './instructors', name: 'Instructors' },
  { path: './testimonials', name: 'Testimonials' },
  { path: './dashboard', name: 'Dashboard' },
];

test.describe('Image Loading Tests', () => {
  for (const pageInfo of pages) {
    test(`should load all images on ${pageInfo.name} page without 404s`, async ({ page }) => {
      const failedRequests: string[] = [];
      const fourOhFourErrors: string[] = [];

      // Monitor network requests for images
      page.on('requestfailed', (request) => {
        const url = request.url();
        if (url.match(/\.(png|jpg|jpeg|gif|svg|webp)$/i)) {
          failedRequests.push(`${url}: ${request.failure()?.errorText}`);
        }
      });

      page.on('response', (response) => {
        const url = response.url();
        if (url.match(/\.(png|jpg|jpeg|gif|svg|webp)$/i) && response.status() === 404) {
          fourOhFourErrors.push(url);
        }
      });

      await page.goto(pageInfo.path, { waitUntil: 'networkidle' });

      // Find all images
      const images = page.locator('img');
      const count = await images.count();
      
      console.log(`Found ${count} images on ${pageInfo.name} page`);
      
      for (let i = 0; i < count; i++) {
        const img = images.nth(i);
        const src = await img.getAttribute('src');
        
        // Skip base64 images or empty src (though empty src is usually an error)
        if (!src || src.startsWith('data:')) continue;
        
        // Ensure no image has double base path in URL
        expect(src, `Image ${src} on ${pageInfo.name} has duplicate base path`).not.toMatch(/\/education-website-template\/education-website-template\//);

        // Verify image is actually loaded and visible
        const isLoaded = await img.evaluate((element: HTMLImageElement) => {
          return element.complete && element.naturalWidth > 0;
        });
        
        // We don't fail immediately on !isLoaded because some images might be lazy loaded 
        // or background images, but for <img> tags we expect them to load if they are in viewport or after networkidle.
        if (!isLoaded) {
          // Scroll into view to trigger lazy loading if applicable
          await img.scrollIntoViewIfNeeded();
          // Wait a bit for lazy loading
          await page.waitForTimeout(500);
          
          const isLoadedAfterScroll = await img.evaluate((element: HTMLImageElement) => {
            return element.complete && element.naturalWidth > 0;
          });
          
          if (!isLoadedAfterScroll) {
            console.warn(`Warning: Image ${src} on ${pageInfo.name} is not loaded/visible after scroll`);
          }
        }
      }

      expect(failedRequests, `Found failed image requests on ${pageInfo.name}: ${failedRequests.join(', ')}`).toHaveLength(0);
      expect(fourOhFourErrors, `Found 404 image responses on ${pageInfo.name}: ${fourOhFourErrors.join(', ')}`).toHaveLength(0);
    });
  }
});
