import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  readonly addToCartButton: Locator;
  readonly productTitle: Locator;
  readonly productPrice: Locator;

  constructor(page: Page) {
    super(page);
    this.addToCartButton = page.locator('a:has-text("Add To Cart")');
    this.productTitle = page.locator('.product-title');
    this.productPrice = page.locator('.product-price');
  }

  async addToCart() {
    await this.addToCartButton.first().click();
  }

  async getProductTitle() {
    return await this.productTitle.textContent();
  }

  async getProductPrice() {
    return await this.productPrice.textContent();
  }
}