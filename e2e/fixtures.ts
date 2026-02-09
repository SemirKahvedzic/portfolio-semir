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
export async function dismissCookieBanner(
  page: import('@playwright/test').Page,
  options?: { timeoutMs?: number }
) {
  const timeoutMs = options?.timeoutMs ?? 8000;
  const deadline = Date.now() + timeoutMs;

  const acceptText = /(accept(\s+all)?|allow(\s+all)?|agree|i\s+agree|ok(ay)?|got\s+it|pri(h)?vati|slažem\s+se|slazem\s+se|u\s+redu)/i;

  const tryClick = async (locator: import('@playwright/test').Locator) => {
    try {
      const el = locator.first();
      const visible = await el.isVisible({ timeout: 300 }).catch(() => false);
      if (!visible) return false;

      await el.scrollIntoViewIfNeeded().catch(() => {});
      await el.click({ timeout: 1500, force: true }).catch(async () => {
        // Some banners intercept pointer events; try a direct click event as fallback.
        await el.dispatchEvent('click').catch(() => {});
      });
      return true;
    } catch {
      return false;
    }
  };

  const containerSelectors = [
    '#silktide-consent-manager',
    '[id*="silktide" i][id*="consent" i]',
    '[class*="silktide" i][class*="consent" i]',
    '[class*="cookie" i][class*="banner" i]',
    '[class*="cookie" i][class*="consent" i]',
    '[data-testid*="cookie" i]',
  ];

  try {
    // Poll because the banner is often injected async (GTM).
    while (Date.now() < deadline) {
      // 1) Prefer clicking inside a detected banner container.
      for (const selector of containerSelectors) {
        const container = page.locator(selector).first();
        const containerVisible = await container.isVisible({ timeout: 200 }).catch(() => false);
        if (!containerVisible) continue;

        const clicked =
          (await tryClick(container.getByRole('button', { name: acceptText }))) ||
          (await tryClick(container.locator('button', { hasText: acceptText }))) ||
          (await tryClick(container.locator('button[class*="accept" i], button[id*="accept" i]')));

        if (clicked) {
          // Give it a moment to dismiss.
          await container.waitFor({ state: 'hidden', timeout: 2000 }).catch(() => {});
          await page.waitForTimeout(150);
          return true;
        }
      }

      // 2) Fallback: global click (some banners render outside obvious containers).
      const clickedGlobal =
        (await tryClick(page.getByRole('button', { name: acceptText }))) ||
        (await tryClick(page.locator('button', { hasText: acceptText })));

      if (clickedGlobal) {
        await page.waitForTimeout(150);
        return true;
      }

      // 3) Last resort: pre-seed consent keys (if the CMP honors them) and reload once.
      // Do this only near the end to avoid slowing down every test run.
      if (Date.now() > deadline - 2000) {
        await page
          .evaluate(() => {
            try {
              localStorage.setItem('silktideCookieChoice_necessary', 'true');
              localStorage.setItem('silktideCookieChoice_analytics', 'true');
              localStorage.setItem('silktideCookieChoice_marketing', 'true');
            } catch {
              // ignore
            }
          })
          .catch(() => {});

        await page.reload({ waitUntil: 'domcontentloaded' }).catch(() => {});
      }

      await page.waitForTimeout(250);
    }
  } catch {
    // Banner not found or already dismissed
  }

  return false;
}

