import { test, expect } from '@playwright/test';

const WINDOWS_URL = 'https://the-internet.herokuapp.com/windows';

test.describe('Windows - New Window Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(WINDOWS_URL);
  });

  test('should open new window when clicking the link', async ({ context, page }) => {
    // Get the current window count
    const initialPage = page;
    
    // Wait for new page (window) to open when clicking the link
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);

    // Verify new window opened
    await expect(newPage).toBeTruthy();
    
    // Verify new window URL
    expect(newPage.url()).toContain('/windows/new');
    
    // Verify new window title
    await expect(newPage.locator('h3')).toHaveText(/new window/i);
    
    // Verify original window is still accessible
    await expect(initialPage.locator('h3')).toHaveText(/Opening a new window/i);

    await newPage.close();
  });

  test('should have correct title in new window', async ({ context, page }) => {
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);

    // Verify page title
    const title = await newPage.title();
    expect(title).toBeTruthy();
    
    // Verify heading content
    const heading = await newPage.locator('h1').textContent();
    expect(heading?.toLowerCase()).toContain('new window');

    await newPage.close();
  });

  test('should maintain original window state after opening new window', async ({ context, page }) => {
    const originalContent = await page.locator('h1').textContent();
    const originalUrl = page.url();

    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);

    await newPage.waitForLoadState('networkidle');

    // Verify original window content unchanged
    expect(await page.locator('h1').textContent()).toBe(originalContent);
    expect(page.url()).toBe(originalUrl);

    await newPage.close();
  });

  test('should handle multiple clicks opening multiple windows', async ({ context, page }) => {
    const windows = [];

    // Open first window
    const [newPage1] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);
    windows.push(newPage1);

    await newPage1.waitForLoadState('networkidle');

    // Open second window
    const [newPage2] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);
    windows.push(newPage2);

    await newPage2.waitForLoadState('networkidle');

    // Verify both windows are open and have correct content
    expect(windows).toHaveLength(2);
    await expect(newPage1.locator('h1')).toHaveText(/new window/i);
    await expect(newPage2.locator('h1')).toHaveText(/new window/i);

    // Clean up
    for (const win of windows) {
      await win.close();
    }
  });

  test('should allow returning to original window after new window opens', async ({ context, page }) => {
    const originalTitle = await page.locator('h1').textContent();

    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click('a[href*="windows/new"]'),
    ]);

    await newPage.waitForLoadState('networkidle');
    await expect(newPage.locator('h1')).toHaveText(/new window/i);

    // Close new window
    await newPage.close();

    // Verify original window is still active and unchanged
    await expect(page.locator('h1')).toHaveText(originalTitle || '');
    expect(page.url()).toContain('/windows');
  });
});
