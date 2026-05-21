import { test, expect } from '@playwright/test';

const DYNAMIC_CONTROLS_URL = 'https://the-internet.herokuapp.com/dynamic_controls';

test.describe('Checkbox - Actions During Loading State', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(DYNAMIC_CONTROLS_URL);
  });

  test('should handle clicks during loading state gracefully', async ({ page }) => {
    const checkboxSection = page.locator('#checkbox');
    const removeButton = page.locator('#checkbox-example button');
    const message = page.locator('#checkbox-example #message');

    // Step 1: Verify initial state
    await expect(checkboxSection).toBeVisible();

    // Step 2: Click Remove button and immediately click again during loading
    await removeButton.click();
    
    // Immediately click again (while loading)
    await removeButton.click();

    // Step 3: Wait for loading to complete and verify page handles gracefully
    await page.waitForTimeout(500); // Give time for loading state
    
    // Final state should be consistent - checkbox removed
    await expect(checkboxSection).toBeHidden({ timeout: 5000 });
    await expect(removeButton).toHaveText(/Add/i);
  });

  test('should handle mixed clicks during loading state', async ({ page }) => {
    const checkboxSection = page.locator('#checkbox');
    const toggleButton = page.locator('#checkbox-example button');

    // Remove the checkbox
    await toggleButton.click();
    await expect(checkboxSection).toBeHidden({ timeout: 5000 });

    // Click Add multiple times during loading
    await toggleButton.click();
    await toggleButton.click();

    // Verify page reaches consistent state
    await expect(checkboxSection).toBeVisible({ timeout: 5000 });
    await expect(toggleButton).toHaveText(/Remove/i);
  });
});
