import { test, expect } from '@playwright/test';

const DYNAMIC_CONTROLS_URL = 'https://the-internet.herokuapp.com/dynamic_controls';

test.describe('Input Field - State Mismatch Edge Cases', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(DYNAMIC_CONTROLS_URL);
  });

  test('should handle enabling already enabled input', async ({ page }) => {
    const inputField = page.locator('#input-example input[type="text"]');
    const enableButton = page.locator('#input-example button');
    const message = page.locator('#input-example #message');

    // Step 1: Enable the input field
    await enableButton.click();
    await expect(inputField).toBeEnabled({ timeout: 5000 });
    await expect(message).toHaveText(/It's enabled!/i);

    // Step 2: Attempt to enable already enabled input
    const initialMessage = await message.textContent();
    await enableButton.click();
    await page.waitForTimeout(500);

    // Step 3: Verify no error occurs and state remains consistent
    await expect(inputField).toBeDisabled();
    // Button should be in 'Enable' state
    await expect(enableButton).toHaveText(/Enable/i);
  });

  test('should handle disabling already disabled input', async ({ page }) => {
    const inputField = page.locator('#input-example input[type="text"]');
    const toggleButton = page.locator('#input-example button');
    const message = page.locator('#input-example #message');

    // Step 1: Verify input is disabled initially
    await expect(inputField).toBeDisabled();
    await expect(message).not.toHaveText(/It's disabled!/i);

    // Step 2: Attempt to disable already disabled input
    const initialMessage = await message.textContent();
    await toggleButton.click();
    
    // This should enable it
    await expect(inputField).toBeEnabled({ timeout: 5000 });

    // Disable it back
    await toggleButton.click();
    await expect(inputField).toBeDisabled({ timeout: 5000 });

    // Step 3: Verify no error occurs and state remains consistent
    await expect(message).toHaveText(/It's disabled!/i);
    await expect(toggleButton).toHaveText(/Enable/i);
  });
});
