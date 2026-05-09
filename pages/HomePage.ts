import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly loginLink: Locator;
  readonly registerLink: Locator;
  readonly productCards: Locator;
  readonly productList: Locator;
  readonly firstProductLink: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('input[type="search"]');
    this.searchButton = page.locator('button.btn-main-search');
    this.loginLink = page.locator('a[href="/login"]').first();
    this.registerLink = page.locator('a[href="/register"]').first();
    this.productCards = page.locator('.product_wrappers_one');
    this.productList = page.locator('.product_wrappers_one a[href^="/product-details-"]');
    this.firstProductLink = page.locator('.product_wrappers_one a[href^="/product-details-"]').first();
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchInput.press('Enter');
  }

  async navigateToFirstProduct() {
    const href = await this.productList.first().getAttribute('href');
    if (href) await this.page.goto(href);
  }

  async goToLogin() {
    await this.loginLink.click();
  }

  async goToRegister() {
    await this.registerLink.click();
  }
}