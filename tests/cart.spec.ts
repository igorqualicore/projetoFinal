import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test.describe('Carrinho de Compras', () => {
  test('Adicionar produto ao carrinho', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    await homePage.navigateTo('/shop');
    await homePage.navigateToFirstProduct();
    await productPage.addToCart();
    await cartPage.navigateTo('/cart');
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBeGreaterThan(0);
  });

  test('Remover produto do carrinho', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    await homePage.navigateTo('/shop');
    await homePage.navigateToFirstProduct();
    await productPage.addToCart();
    await cartPage.navigateTo('/cart');
    const countBefore = await cartPage.getCartItemCount();
    await cartPage.removeItem();
    await page.waitForLoadState('domcontentloaded');
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBeLessThan(countBefore);
  });
});
