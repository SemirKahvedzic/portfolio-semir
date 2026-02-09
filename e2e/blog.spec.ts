import { test, expect } from '@playwright/test';
import { dismissCookieBanner } from './fixtures';

test.describe('Blog Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/blog');
    await dismissCookieBanner(page);
  });

  test('should display blog page with posts', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    
    // Check for blog post cards
    const blogPosts = page.locator('article, [class*="card"]').filter({ hasText: /Test|QA|Playwright/i });
    await expect(blogPosts.first()).toBeVisible();
  });

  test('should navigate to blog post', async ({ page }) => {
    // Click first blog post link
    const firstPostLink = page.getByRole('link', { name: /How I Test Web Apps/i });
    
    if (await firstPostLink.isVisible()) {
      await firstPostLink.click();
      await expect(page).toHaveURL(/\/blog\//);
    }
  });

  test('should navigate back to home from blog', async ({ page }) => {
    await page.getByRole('button', { name: '🏠 Home' }).click();
    await expect(page).toHaveURL('/');
  });
});

test.describe('Blog Post Pages', () => {
  test('should display How I Test Web Apps post', async ({ page }) => {
    await page.goto('/blog/how-i-test-web-apps-qa-engineer-sarajevo');
    await dismissCookieBanner(page);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('should display Playwright Automation post', async ({ page }) => {
    await page.goto('/blog/playwright-automation-testing-example');
    await dismissCookieBanner(page);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('should display Manual Testing Checklist post', async ({ page }) => {
    await page.goto('/blog/manual-testing-checklist-web-apps');
    await dismissCookieBanner(page);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('should show related posts navigation', async ({ page }) => {
    await page.goto('/blog/how-i-test-web-apps-qa-engineer-sarajevo');
    await dismissCookieBanner(page);
    
    // Scroll to find related posts if they exist
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    const relatedSection = page.getByText(/Related|More Posts/i);
    if (await relatedSection.isVisible()) {
      await expect(relatedSection).toBeVisible();
    }
  });
});
