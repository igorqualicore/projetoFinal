import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { userData } from '../fixtures/userData';

test.describe('Login Tests', () => {
  test('Login com sucesso', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    await homePage.navigateTo('/');
    await homePage.goToLogin();
    await loginPage.login(userData.validUser.email, userData.validUser.password);
    // Assert: Verificar se login foi bem-sucedido, e.g., redirecionamento ou mensagem
    await expect(page).toHaveURL(/my-account/);
  });

  test('Login com falha', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    await homePage.navigateTo('/');
    await homePage.goToLogin();
    await loginPage.login(userData.invalidUser.email, userData.invalidUser.password);
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('inválido');
  });
});