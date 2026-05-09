import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Busca de Produto', () => {
  test('Busca por produto existente', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigateTo('/shop');
    await homePage.searchProduct('tablet');
    // Assert: Verificar se produtos são exibidos
    await expect(homePage.productList.first()).toBeVisible();
  });
});