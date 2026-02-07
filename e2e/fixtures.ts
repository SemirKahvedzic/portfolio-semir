import { test as base, expect } from '@playwright/test';

// Extend the base test to handle cookie banner
export const test = base.extend({
  page: async ({ page }, use) => {
    // Navigate and dismiss cookie banner if present
    page.on('load', async () => {
      try {
        // Wait a bit for cookie banner to appear
        await page.waitForTimeout(500);
        
        // Try to find and click accept/agree button on cookie banner
        const acceptButton = page.locator('[class*="cookie"] button, [id*="cookie"] button, [class*="consent"] button, button:has-text("Accept"), button:has-text("Agree"), button:has-text("OK"), button:has-text("Got it")').first();
        
        if (await acceptButton.isVisible({ timeout: 1000 }).catch(() => false)) {
          await acceptButton.click();
          await page.waitForTimeout(300);
        }
      } catch {
        // Cookie banner not present or already dismissed
      }
    });
    
    await use(page);
  },
});

export { expect };

// Helper function to dismiss cookie banner manually
export async function dismissCookieBanner(page: import('@playwright/test').Page) {
  try {
    // Look for Silktide consent manager or generic cookie banners
    const selectors = [
      '#silktide-consent-manager button[class*="accept"]',
      '#silktide-consent-manager button:has-text("Accept")',
      '[class*="silktide"] button:has-text("Accept")',
      '[class*="cookie-banner"] button:has-text("Accept")',
      '[class*="cookie-consent"] button:has-text("Accept")',
      'button:has-text("Accept All")',
      'button:has-text("Accept Cookies")',
      'button:has-text("I Agree")',
    ];
    
    for (const selector of selectors) {
      const button = page.locator(selector).first();
      if (await button.isVisible({ timeout: 500 }).catch(() => false)) {
        await button.click();
        await page.waitForTimeout(300);
        return true;
      }
    }
  } catch {
    // Banner not found or already dismissed
  }
  return false;
}
