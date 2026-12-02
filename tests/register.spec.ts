import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { HomePage } from '../pages/HomePage';
import { userData } from '../fixtures/userData';

test.describe('Cadastro de Usuário', () => {
  test('Cadastro com sucesso', async ({ page }) => {
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);
    const email = `test.user.${Date.now()}@example.com`;
    await homePage.navigateTo('/');
    await homePage.goToRegister();
    await registerPage.register(userData.newUser.name, email, userData.newUser.password);
    await expect(registerPage.successTitle).toHaveText('Cadastro realizado!');
    await expect(page).toHaveURL(/my-account/);
  });
});
