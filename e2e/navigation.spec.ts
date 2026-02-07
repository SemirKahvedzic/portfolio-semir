import { test, expect } from '@playwright/test';
import { dismissCookieBanner } from './fixtures';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await dismissCookieBanner(page);
  });

  test('should display navigation bar', async ({ page }) => {
    await expect(page.locator('nav')).toBeVisible();
    await expect(page.getByRole('button', { name: 'SK' })).toBeVisible();
  });

  test('should navigate to all main sections on homepage', async ({ page }) => {
    // Click Experience nav item
    await page.getByRole('button', { name: '💼 Experience' }).click();
    await expect(page.locator('#experience')).toBeInViewport();

    // Click Certs nav item
    await page.getByRole('button', { name: '🏆 Certs' }).click();
    await expect(page.locator('#certifications')).toBeInViewport();

    // Click Projects nav item
    await page.getByRole('button', { name: '🚀 Projects' }).click();
    await expect(page.locator('#projects')).toBeInViewport();

    // Click Contact nav item
    await page.getByRole('button', { name: '📬 Contact' }).click();
    await expect(page.locator('#contact')).toBeInViewport();

    // Click Home to return to top
    await page.getByRole('button', { name: '🏠 Home' }).click();
    await expect(page.locator('#hero')).toBeInViewport();
  });

  test('should navigate to Blog page', async ({ page }) => {
    await page.getByRole('button', { name: '📝 Blog' }).click();
    await expect(page).toHaveURL('/blog');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Blog');
  });

  test('should navigate to Services page', async ({ page }) => {
    await page.getByRole('button', { name: '🛠️ Services' }).click();
    await expect(page).toHaveURL('/qa-testing-sarajevo');
  });

  test('should navigate to About page', async ({ page }) => {
    await page.getByRole('button', { name: '👤 About' }).click();
    await expect(page).toHaveURL('/qa-engineer-sarajevo');
  });

  test('should have working Book a Call button', async ({ page }) => {
    const bookCallLink = page.getByRole('link', { name: /Book a Call/i }).first();
    await expect(bookCallLink).toHaveAttribute('href', 'https://cal.com/semir-kahvedzic-kmfakz');
    await expect(bookCallLink).toHaveAttribute('target', '_blank');
  });
});

test.describe('Mobile Navigation', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('should open and close mobile menu', async ({ page }) => {
    await page.goto('/');
    await dismissCookieBanner(page);
    
    // Open mobile menu
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.getByRole('button', { name: '🏠 Home' })).toBeVisible();
    
    // Close mobile menu
    await page.getByRole('button', { name: 'Close menu' }).click();
    await expect(page.getByRole('button', { name: '🏠 Home' })).not.toBeVisible();
  });

  test('should navigate via mobile menu', async ({ page }) => {
    await page.goto('/');
    await dismissCookieBanner(page);
    
    // Open menu and click Blog
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.getByRole('button', { name: '📝 Blog' }).click();
    
    await expect(page).toHaveURL('/blog');
  });
});
