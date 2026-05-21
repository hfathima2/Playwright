import { test, expect } from '@playwright/test';

const DYNAMIC_CONTROLS_URL = 'https://the-internet.herokuapp.com/dynamic_controls';

test.describe('Checkbox - Rapid Click Edge Cases', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(DYNAMIC_CONTROLS_URL);
  });

  test('should handle multiple rapid clicks on Remove button', async ({ page }) => {
    const checkboxSection = page.locator('#checkbox');
    const removeButton = page.locator('#checkbox-example button');

    // Step 1: Verify initial state
    await expect(checkboxSection).toBeVisible();
    await expect(removeButton).toHaveText(/Remove/i);

    // Step 2: Click Remove button multiple times rapidly
    await removeButton.click();
    await removeButton.click();
    await removeButton.click();

    // Step 3: Wait for final state
    await expect(checkboxSection).toBeHidden({ timeout: 5000 });
    await expect(removeButton).toHaveText(/Add/i);
  });

  test('should handle multiple rapid clicks on Add button', async ({ page }) => {
    const checkboxSection = page.locator('#checkbox');
    const toggleButton = page.locator('#checkbox-example button');

    // Remove the checkbox first
    await toggleButton.click();
    await expect(checkboxSection).toBeHidden({ timeout: 5000 });
    await expect(toggleButton).toHaveText(/Add/i);

    // Click Add button multiple times rapidly
    await toggleButton.click();
    await toggleButton.click();
    await toggleButton.click();

    // Verify no crashes and final state is correct
    await expect(checkboxSection).toBeVisible({ timeout: 5000 });
    await expect(toggleButton).toHaveText(/Remove/i);
  });
});
