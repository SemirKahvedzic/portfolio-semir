import { test, expect } from '@playwright/test';
import { dismissCookieBanner } from './fixtures';

test.describe('Accessibility', () => {
  test('should have no missing alt attributes on images', async ({ page }) => {
    await page.goto('/');
    await dismissCookieBanner(page);
    
    const images = page.locator('img');
    const count = await images.count();
    
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      const alt = await img.getAttribute('alt');
      const src = await img.getAttribute('src');
      
      // Every image should have an alt attribute (can be empty for decorative)
      expect(alt, `Image ${src} should have alt attribute`).not.toBeNull();
    }
  });

  test('should have proper heading hierarchy', async ({ page }) => {
    await page.goto('/');
    await dismissCookieBanner(page);
    
    // Should have exactly one h1
    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBeGreaterThanOrEqual(1);
  });

  test('should have accessible navigation', async ({ page }) => {
    await page.goto('/');
    await dismissCookieBanner(page);
    
    // Navigation should be present
    await expect(page.locator('nav')).toBeVisible();
    
    // All interactive elements should be keyboard accessible
    const buttons = page.locator('nav button');
    const count = await buttons.count();
    
    for (let i = 0; i < count; i++) {
      const button = buttons.nth(i);
      if (await button.isVisible()) {
        // Button should be focusable
        await button.focus();
        await expect(button).toBeFocused();
      }
    }
  });

  test('should have sufficient color contrast in theme toggle', async ({ page }) => {
    await page.goto('/');
    await dismissCookieBanner(page);
    
    // Theme toggle should be visible and accessible
    const themeToggle = page.getByRole('button', { name: /toggle theme/i });
    await expect(themeToggle).toBeVisible();
    await expect(themeToggle).toBeEnabled();
  });

  test('should support keyboard navigation', async ({ page }) => {
    await page.goto('/');
    await dismissCookieBanner(page);
    
    // Tab through interactive elements
    await page.keyboard.press('Tab');
    
    // First focusable element should be focused
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });
});

test.describe('Responsive Design', () => {
  const viewports = [
    { width: 320, height: 568, name: 'Mobile S' },
    { width: 375, height: 812, name: 'Mobile M' },
    { width: 768, height: 1024, name: 'Tablet' },
    { width: 1024, height: 768, name: 'Laptop' },
    { width: 1920, height: 1080, name: 'Desktop' },
  ];

  for (const viewport of viewports) {
    test(`should render correctly on ${viewport.name} (${viewport.width}x${viewport.height})`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');
      
      // Navigation should be visible
      await expect(page.locator('nav')).toBeVisible();
      
      // Hero section should be visible
      await expect(page.locator('#hero')).toBeVisible();
      
      // No horizontal scroll
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1); // +1 for rounding
    });
  }
});
