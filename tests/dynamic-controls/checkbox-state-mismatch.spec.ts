import { test, expect } from '@playwright/test';

const DYNAMIC_CONTROLS_URL = 'https://the-internet.herokuapp.com/dynamic_controls';

test.describe('Checkbox - State Mismatch Edge Cases', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(DYNAMIC_CONTROLS_URL);
  });

  test('should handle removing already removed checkbox', async ({ page }) => {
    const checkboxSection = page.locator('#checkbox');
    const removeButton = page.locator('#checkbox-example button');
    const message = page.locator('#checkbox-example #message');

    // Step 1: Remove the checkbox
    await removeButton.click();
    await expect(checkboxSection).toBeHidden({ timeout: 5000 });
    await expect(message).toHaveText(/It's gone!/i);

    // Step 2: Attempt to remove already removed checkbox
    const initialMessage = await message.textContent();
    await removeButton.click();
    await page.waitForTimeout(500);

    // Step 3: Verify no error occurs and state remains consistent
    await expect(checkboxSection).toBeHidden();
    // Button should remain in 'Add' state
    await expect(removeButton).toHaveText(/Add/i);
  });

   test('should handle adding already present checkbox', async ({ page }) => {
    const checkboxSection = page.locator('#checkbox');
    const toggleButton = page.locator('#checkbox-example button');
    const message = page.locator('#checkbox-example #message');

    // Step 1: Verify checkbox is present initially
    await expect(checkboxSection).toBeVisible();

    // Step 2: Attempt to add already present checkbox
    await toggleButton.click();
    
    // This should remove it
    await expect(checkboxSection).toBeHidden({ timeout: 5000 });

    // Add it back
    await toggleButton.click();
    await expect(checkboxSection).toBeVisible({ timeout: 5000 });

    // Step 3: Verify no error occurs and state remains consistent
    await expect(message).toHaveText(/It's back!/i);
    await expect(toggleButton).toHaveText(/Remove/i);
  });
});
