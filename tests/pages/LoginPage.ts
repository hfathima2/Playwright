import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    console.log("first page");
  }

  async login(username: string, password: string) {
    await this.page.locator("[name='username']").fill(username);
    await this.page.getByLabel("[name='password']").fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}