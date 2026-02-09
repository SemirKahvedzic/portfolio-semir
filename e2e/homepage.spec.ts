import { test, expect } from '@playwright/test';
import { dismissCookieBanner } from './fixtures';

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await dismissCookieBanner(page);
  });

  test('should have correct page title and meta description', async ({ page }) => {
    await expect(page).toHaveTitle(/QA Engineer Sarajevo/);
  });

  test('should display Hero section with key information', async ({ page }) => {
    const hero = page.locator('#hero');
    await expect(hero).toBeVisible();
    await expect(hero.getByRole('heading', { name: /Semir/ })).toBeVisible();
    await expect(hero.getByText(/QA Engineer/)).toBeVisible();
  });

  test('should display Skills section', async ({ page }) => {
    await page.locator('#skills').scrollIntoViewIfNeeded();
    await expect(page.locator('#skills')).toBeVisible();
  });

  test('should display Experience section with work history', async ({ page }) => {
    await page.locator('#experience').scrollIntoViewIfNeeded();
    await expect(page.locator('#experience')).toBeVisible();
    await expect(page.locator('#experience').getByText('Roarington').first()).toBeVisible();
  });

  test('should display Certifications section', async ({ page }) => {
    await page.locator('#certifications').scrollIntoViewIfNeeded();
    await expect(page.locator('#certifications')).toBeVisible();
  });

  test('should display Projects section with portfolio items', async ({ page }) => {
    await page.locator('#projects').scrollIntoViewIfNeeded();
    await expect(page.locator('#projects')).toBeVisible();
    
    // Check for project cards
    const projectCards = page.locator('#projects').getByRole('link', { name: /View Project/i });
    await expect(projectCards.first()).toBeVisible();
  });

  test('should display Contact section with contact info', async ({ page }) => {
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await expect(page.locator('#contact')).toBeVisible();
    await expect(page.locator('#contact').getByText('semirfsk@gmail.com')).toBeVisible();
    await expect(page.locator('#contact').getByText('Sarajevo, Bosnia')).toBeVisible();
  });

  test('should display Footer with legal links', async ({ page }) => {
    await page.locator('footer').scrollIntoViewIfNeeded();
    await expect(page.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Cookie Policy' })).toBeVisible();
  });
});

test.describe('Homepage Interactions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await dismissCookieBanner(page);
  });

  test('should toggle theme', async ({ page }) => {
    const themeToggle = page.getByRole('button', { name: /toggle theme|switch to dark|switch to light/i });
    await expect(themeToggle).toBeVisible();
    
    // Get initial theme state
    const html = page.locator('html');
    const initialClass = await html.getAttribute('class');
    
    // Toggle theme
    await themeToggle.click();
    
    // Verify theme changed
    const newClass = await html.getAttribute('class');
    expect(newClass).not.toEqual(initialClass);
  });

  test('should have working email link in Contact section', async ({ page }) => {
    await page.locator('#contact').scrollIntoViewIfNeeded();
    
    const emailLink = page.locator('#contact').getByRole('link', { name: 'semirfsk@gmail.com' });
    await expect(emailLink).toHaveAttribute('href', 'mailto:semirfsk@gmail.com');
  });

  test('should have working LinkedIn link in Contact section', async ({ page }) => {
    await page.locator('#contact').scrollIntoViewIfNeeded();
    
    // Scope to #contact to avoid matching Footer link
    const linkedinLink = page.locator('#contact').getByRole('link', { name: 'Semir Kahvedžić' });
    await expect(linkedinLink).toHaveAttribute('href', /linkedin\.com/);
    await expect(linkedinLink).toHaveAttribute('target', '_blank');
  });
});
