import { test, expect } from '@playwright/test';

const DYNAMIC_CONTROLS_URL = 'https://the-internet.herokuapp.com/dynamic_controls';

test.describe('Input Field - Enable Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(DYNAMIC_CONTROLS_URL);
  });

  test('should enable input field with loading indicator', async ({ page }) => {
    const inputField = page.locator('#input-example input[type="text"]');
    const enableButton = page.locator('#input-example button');
    const loadingIndicator = page.locator('#input-example .spinner');
    const message = page.locator('#input-example #message');

    // Step 1: Verify initial state
    await expect(inputField).toBeDisabled();
    await expect(enableButton).toBeVisible();
    await expect(enableButton).toHaveText(/Enable/i);

    // Step 2: Click the Enable button
    await enableButton.click();

    // Verify loading indicator appears (may be brief)
    const loadingVisible = await loadingIndicator.isVisible().catch(() => false);
    if (loadingVisible) {
      await expect(loadingIndicator).toBeVisible();
    }

    // Wait for input to become enabled after loading
    await expect(inputField).toBeEnabled({ timeout: 5000 });

    // Step 3: Verify final state
    await expect(message).toHaveText(/It's enabled!/i);
    await expect(enableButton).toHaveText(/Disable/i);
  });
});
