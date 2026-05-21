import { test, expect } from '@playwright/test';

const WINDOWS_URL = 'https://the-internet.herokuapp.com/windows';

test.describe('Windows - Navigation Edge Cases', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(WINDOWS_URL);
  });

  test('should handle rapid consecutive clicks', async ({ context, page }) => {
    const windows:any[] = [];
    
    // Trigger rapid clicks
    const clickPromises = [];
    for (let i = 0; i < 3; i++) {
      clickPromises.push(
        Promise.all([
          context.waitForEvent('page'),
          page.click('a[href*="windows/new"]', { force: true }),
        ]).then(([newPage]) => {
          windows.push(newPage);
          return newPage;
        })
      );
    }

    await Promise.all(clickPromises);

    // Verify all windows opened
    expect(windows.length).toBeGreaterThan(0);

    // Verify each window has correct content
    for (const win of windows) {
      await win.waitForLoadState('networkidle');
      const heading = await win.locator('h1').textContent();
      expect(heading?.toLowerCase()).toContain('new window');
    }

    // Clean up
    for (const win of windows) {
      await win.close();
    }
  });

  test('should handle new window with navigation', async ({ context, page }) => {
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);

    await newPage.waitForLoadState('networkidle');

    // Verify new window loaded successfully
    expect(newPage.url()).toContain('/windows/new');

    // Navigate within the new window
    const links = await newPage.locator('a').count();
    expect(links).toBeGreaterThan(0);

    await newPage.close();
  });

  test('should handle closing new window and opening another', async ({ context, page }) => {
    // Open first window
    const [newPage1] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);

    await newPage1.waitForLoadState('networkidle');
    await expect(newPage1.locator('h1')).toHaveText(/new window/i);

    // Close first window
    await newPage1.close();

    // Open second window
    const [newPage2] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);

    await newPage2.waitForLoadState('networkidle');
    await expect(newPage2.locator('h1')).toHaveText(/new window/i);

    await newPage2.close();
  });

  test('should preserve original page state across multiple windows', async ({ context, page }) => {
    const originalUrl = page.url();
    const originalContent = await page.locator('body').innerText();

    const [newPage1] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);

    const [newPage2] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);

    // Verify original page unchanged
    expect(page.url()).toBe(originalUrl);
    const currentContent = await page.locator('body').innerText();
    expect(currentContent).toContain(originalContent.substring(0, 100));

    // Clean up
    await newPage1.close();
    await newPage2.close();
  });

  test('should handle new window page visibility correctly', async ({ context, page }) => {
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);

    await newPage.waitForLoadState('domcontentloaded');

    // Verify page is visible
    const isVisible = await newPage.locator('h1').isVisible();
    expect(isVisible).toBe(true);

    // Verify no error elements
    const errorMessages = await newPage.locator('.error').count();
    expect(errorMessages).toBe(0);

    await newPage.close();
  });
});
