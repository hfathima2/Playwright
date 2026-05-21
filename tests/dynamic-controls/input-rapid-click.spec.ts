import { test, expect } from '@playwright/test';

const DYNAMIC_CONTROLS_URL = 'https://the-internet.herokuapp.com/dynamic_controls';

test.describe('Input Field - Rapid Click Edge Cases', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(DYNAMIC_CONTROLS_URL);
  });

  test('should handle multiple rapid clicks on Enable button', async ({ page }) => {
    const inputField = page.locator('#input-example input[type="text"]');
    const enableButton = page.locator('#input-example button');

    // Step 1: Verify initial state
    await expect(inputField).toBeDisabled();
    await expect(enableButton).toHaveText(/Enable/i);

    // Step 2: Click Enable button multiple times rapidly
    await enableButton.click();
    await enableButton.click();
    await enableButton.click();

    // Step 3: Wait for final state
    await expect(inputField).toBeEnabled({ timeout: 5000 });
    await expect(enableButton).toHaveText(/Disable/i);
  });

  test('should handle multiple rapid clicks on Disable button', async ({ page }) => {
    const inputField = page.locator('#input-example input[type="text"]');
    const toggleButton = page.locator('#input-example button');

    // Enable the input field first
    await toggleButton.click();
    await expect(inputField).toBeEnabled({ timeout: 5000 });
    await expect(toggleButton).toHaveText(/Disable/i);

    // Click Disable button multiple times rapidly
    await toggleButton.click();
    await toggleButton.click();
    await toggleButton.click();

    // Verify no crashes and final state is correct
    await expect(inputField).toBeDisabled({ timeout: 5000 });
    await expect(toggleButton).toHaveText(/Enable/i);
  });
});
