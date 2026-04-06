import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

// Define fixture types
type MyFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
};

// Extend Playwright test
export const test = base.extend<MyFixtures>({

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();  // setup
    await use(loginPage);    // provide to test
    // no cleanup needed
  },

  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

});

export { expect } from '@playwright/test';