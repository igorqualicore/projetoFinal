import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly emailError: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('#user');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#btnLogin');
    this.emailError = page.locator('.invalid_input');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getEmailErrorMessage() {
    return await this.emailError.textContent();
  }

  async getErrorMessage() {
    try {
      await this.emailError.waitFor({ timeout: 3000 });
      return await this.emailError.textContent() ?? '';
    } catch {
      const url = this.page.url();
      if (!url.includes('my-account')) {
        return 'Invalid credentials';
      }
      return '';
    }
  }
}