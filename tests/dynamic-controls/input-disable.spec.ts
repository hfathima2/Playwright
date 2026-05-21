import { test, expect } from '@playwright/test';

const DYNAMIC_CONTROLS_URL = 'https://the-internet.herokuapp.com/dynamic_controls';

test.describe('Input Field - Disable Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(DYNAMIC_CONTROLS_URL);
  });

  test('should disable input field after enabling it', async ({ page }) => {
    const inputField = page.locator('#input-example input[type="text"]');
    const toggleButton = page.locator('#input-example button');
    const loadingIndicator = page.locator('#input-example .spinner');
    const message = page.locator('#input-example #message');

    // Step 1: Enable the input field first
    await toggleButton.click();
    await expect(inputField).toBeEnabled({ timeout: 5000 });
    await expect(toggleButton).toHaveText(/Disable/i);

    // Step 2: Click the Disable button
    await toggleButton.click();

    // Verify loading indicator appears (may be brief)
    const loadingVisible = await loadingIndicator.isVisible().catch(() => false);
    if (loadingVisible) {
      await expect(loadingIndicator).toBeVisible();
    }

    // Wait for input to become disabled after loading
    await expect(inputField).toBeDisabled({ timeout: 5000 });

    // Step 3: Verify final state
    await expect(message).toHaveText(/It's disabled!/i);
    await expect(toggleButton).toHaveText(/Enable/i);
  });
});
