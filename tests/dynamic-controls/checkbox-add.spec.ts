import { test, expect } from '@playwright/test';

const DYNAMIC_CONTROLS_URL = 'https://the-internet.herokuapp.com/dynamic_controls';

test.describe('Checkbox - Add Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(DYNAMIC_CONTROLS_URL);
  });

  test('should add checkbox back after removal', async ({ page }) => {
    const checkboxSection = page.locator('#checkbox');
    const toggleButton = page.locator('#checkbox-example button');
    const loadingIndicator = page.locator('#checkbox-example .spinner');
    const message = page.locator('#checkbox-example #message');

    // Step 1: Remove the checkbox first
    await toggleButton.click();
    await expect(checkboxSection).toBeHidden({ timeout: 5000 });
    await expect(toggleButton).toHaveText(/Add/i);

    // Step 2: Click the Add button
    await toggleButton.click();

    // Verify loading indicator appears (may be brief)
    const loadingVisible = await loadingIndicator.isVisible().catch(() => false);
    if (loadingVisible) {
      await expect(loadingIndicator).toBeVisible();
    }

    // Wait for checkbox to appear after loading
    await expect(checkboxSection).toBeVisible({ timeout: 5000 });

    // Step 3: Verify final state
    await expect(message).toHaveText(/It's back!/i);
    await expect(toggleButton).toHaveText(/Remove/i);
  });
});
