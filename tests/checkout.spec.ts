import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test.describe('Finalização de Compra', () => {
  test('Fluxo completo de compra', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    await homePage.navigateTo('/shop');
    await homePage.navigateToFirstProduct();
    await productPage.addToCart();
    await cartPage.navigateTo('/cart');
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/checkout/);
  });
});
