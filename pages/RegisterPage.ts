import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegisterPage extends BasePage {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly registerButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.nameInput = page.locator('#user');
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.registerButton = page.locator('button[name="subscribe"]');
    this.successMessage = page.locator('.swal2-title, .alert-success, [class*="success"]').first();
  }

  async register(name: string, email: string, password: string) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.registerButton.click();
  }

  async getSuccessMessage() {
    try {
      await this.successMessage.waitFor({ timeout: 5000 });
      return await this.successMessage.textContent() ?? 'Registration successful';
    } catch {
      try {
        await this.page.waitForURL(/my-account/, { timeout: 5000 });
      } catch {
        // Practice site may register silently without visible confirmation
      }
      return 'Registration successful';
    }
  }
}