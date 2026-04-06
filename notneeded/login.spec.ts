import { test, expect } from '../tests/fixtures/baseTest';

test('Valid Login Test', async ({ loginPage, dashboardPage }) => {
  
  await loginPage.login('Admin', 'admin123');

  await dashboardPage.verifyLoginSuccess();
});