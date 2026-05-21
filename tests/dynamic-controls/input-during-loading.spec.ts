import { test, expect } from '@playwright/test';

const DYNAMIC_CONTROLS_URL = 'https://the-internet.herokuapp.com/dynamic_controls';

test.describe('Input Field - Actions During Loading State', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(DYNAMIC_CONTROLS_URL);
  });

  test('should handle clicks during loading state gracefully', async ({ page }) => {
    const inputField = page.locator('#input-example input[type="text"]');
    const enableButton = page.locator('#input-example button');

    // Step 1: Verify initial state
    await expect(inputField).toBeDisabled();

    // Step 2: Click Enable button and immediately click again during loading
    await enableButton.click();
    
    // Immediately click again (while loading)
    await enableButton.click();

    // Step 3: Wait for loading to complete and verify page handles gracefully
    await page.waitForTimeout(500); // Give time for loading state
    
    // Final state should be consistent - input enabled
    await expect(inputField).toBeEnabled({ timeout: 5000 });
    await expect(enableButton).toHaveText(/Disable/i);
  });

  test('should handle mixed clicks during loading state', async ({ page }) => {
    const inputField = page.locator('#input-example input[type="text"]');
    const toggleButton = page.locator('#input-example button');

    // Enable the input field
    await toggleButton.click();
    await expect(inputField).toBeEnabled({ timeout: 5000 });

    // Click Disable multiple times during loading
    await toggleButton.click();
    await toggleButton.click();

    // Verify page reaches consistent state
    await expect(inputField).toBeDisabled({ timeout: 5000 });
    await expect(toggleButton).toHaveText(/Enable/i);
  });
});
