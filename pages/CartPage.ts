import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly removeItemButton: Locator;
  readonly checkoutButton: Locator;
  readonly totalPrice: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('table tbody tr');
    this.removeItemButton = page.locator('table tbody tr td:first-child');
    this.checkoutButton = page.locator('a:has-text("Proceed to Checkout")');
    this.totalPrice = page.locator('.total-price');
  }

  async removeItem(index: number = 0) {
    await this.removeItemButton.nth(index).click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.first().click();
  }

  async getTotalPrice() {
    return await this.totalPrice.textContent();
  }

  async getCartItemCount() {
    try {
      await this.cartItems.first().waitFor({ state: 'visible', timeout: 10000 });
    } catch {
      return 0;
    }
    return await this.cartItems.count();
  }
}
