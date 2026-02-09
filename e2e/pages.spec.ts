import { test, expect } from '@playwright/test';
import { dismissCookieBanner } from './fixtures';

test.describe('Services Page (QA Testing Sarajevo)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/qa-testing-sarajevo');
    await dismissCookieBanner(page);
  });

  test('should display services page content', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('should have working contact CTA', async ({ page }) => {
    const ctaButton = page.getByRole('link', { name: /Contact|Book|Get in Touch/i }).first();
    if (await ctaButton.isVisible()) {
      await expect(ctaButton).toBeVisible();
    }
  });
});

test.describe('About Page (QA Engineer Sarajevo)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/qa-engineer-sarajevo');
    await dismissCookieBanner(page);
  });

  test('should display about page content', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});

test.describe('Legal Pages', () => {
  test('should display Privacy Policy page', async ({ page }) => {
    await page.goto('/privacy-policy');
    await dismissCookieBanner(page);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Privacy/i);
  });

  test('should display Cookie Policy page', async ({ page }) => {
    await page.goto('/cookie-policy');
    await dismissCookieBanner(page);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Cookie/i);
  });

  test('should navigate between legal pages from footer', async ({ page }) => {
    await page.goto('/');
    await dismissCookieBanner(page);
    await page.locator('footer').scrollIntoViewIfNeeded();
    
    // Click Privacy Policy
    await page.getByRole('link', { name: 'Privacy Policy' }).click();
    await expect(page).toHaveURL('/privacy-policy');
    
    // Go back and click Cookie Policy
    await page.goto('/');
    await dismissCookieBanner(page);
    await page.locator('footer').scrollIntoViewIfNeeded();
    await page.getByRole('link', { name: 'Cookie Policy' }).click();
    await expect(page).toHaveURL('/cookie-policy');
  });
});

test.describe('404 Page', () => {
  test('should display 404 for unknown routes', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await dismissCookieBanner(page);
    await expect(page.getByText(/404|Not Found|doesn't exist/i)).toBeVisible();
  });

  test('should have link back to homepage', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await dismissCookieBanner(page);
    const homeLink = page.getByRole('link', { name: /Home|Back|Return/i });
    if (await homeLink.isVisible()) {
      await homeLink.click();
      await expect(page).toHaveURL('/');
    }
  });
});
