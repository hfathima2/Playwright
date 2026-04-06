import { Page, expect } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async verifyLoginSuccess() {
    await expect(this.page.locator('h1')).toHaveText('Dashboard');
  }
}