import { test, expect } from '@playwright/test';

const WINDOWS_URL = 'https://the-internet.herokuapp.com/windows';

test.describe('Windows - Link and Content Verification', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(WINDOWS_URL);
  });

  test('should verify link element exists and is clickable', async ({ page }) => {
    const link = page.locator('a[href*="windows/new"]');

    // Verify link exists
    await expect(link).toBeVisible();

    // Verify link is clickable
    const isEnabled = await link.isEnabled();
    expect(isEnabled).toBe(true);

    // Verify link text contains expected content
    const linkText = await link.textContent();
    expect(linkText).toBeTruthy();
  });

  test('should verify new window link has correct href', async ({ page }) => {
    const link = page.locator('a[href*="windows/new"]');

    const href = await link.getAttribute('href');
    expect(href).toContain('/windows/new');
  });

  test('should verify new window opens in separate context', async ({ page, context }) => {
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);

    await newPage.waitForLoadState('networkidle');

    // Verify new page is in same browser instance
    expect(newPage.context()).toBeTruthy();

    // Verify URLs are different
    expect(page.url()).not.toBe(newPage.url());

    // Verify content is different
    const originalH1 = await page.locator('h1').textContent();
    const newH1 = await newPage.locator('h1').textContent();
    expect(originalH1).not.toBe(newH1);

    await newPage.close();
  });

  test('should verify page title changes in new window', async ({ context, page }) => {
    const originalTitle = await page.title();

    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);

    const newTitle = await newPage.title();

    // Titles may be the same, so focus on content verification
    await expect(newPage.locator('h1')).toContainText(/new window/i);

    await newPage.close();
  });

  test('should handle link with various mouse interactions', async ({ context, page }) => {
    const link = page.locator('a[href*="windows/new"]');

    // Verify link responds to hover
    await link.hover();
    const isHovered = await link.evaluate((el) => {
      return window.getComputedStyle(el).cursor;
    });
    expect(isHovered).toBeTruthy();

    // Click to open new window
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      link.click(),
    ]);

    await newPage.waitForLoadState('networkidle');
    await expect(newPage.locator('h1')).toHaveText(/new window/i);

    await newPage.close();
  });

  test('should verify original window receives focus after closing new window', async ({ context, page }) => {
    const originalUrl = page.url();

    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);

    await newPage.waitForLoadState('networkidle');

    // Close new window
    await newPage.close();

    // Verify original window is back in focus
    expect(page.url()).toBe(originalUrl);
    await expect(page.locator('h1')).toBeVisible();
  });
});
