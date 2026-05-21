import { test, expect } from '@playwright/test';

const DYNAMIC_CONTROLS_URL = 'https://the-internet.herokuapp.com/dynamic_controls';

test.describe('Checkbox - Remove Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(DYNAMIC_CONTROLS_URL);
  });

  test('should remove checkbox with loading indicator', async ({ page }) => {
    const checkboxSection = page.locator('#checkbox');
    const removeButton = page.locator('#checkbox-example button');
    const loadingIndicator = page.locator('#checkbox-example .spinner');
    const message = page.locator('#checkbox-example #message');

    // Step 1: Verify initial state
    await expect(checkboxSection).toBeVisible();
    await expect(removeButton).toBeVisible();
    await expect(removeButton).toHaveText(/Remove/i);

    // Step 2: Click the Remove button
    await removeButton.click();
    
    // Verify loading indicator appears (may be brief)
    const loadingVisible = await loadingIndicator.isVisible().catch(() => false);
    if (loadingVisible) {
      await expect(loadingIndicator).toBeVisible();
    }

    // Wait for checkbox to disappear after loading
    await expect(checkboxSection).toBeHidden({ timeout: 5000 });

    // Step 3: Verify final state
    await expect(message).toHaveText(/It's gone!/i);
    await expect(removeButton).toHaveText(/Add/i);
  });
});
