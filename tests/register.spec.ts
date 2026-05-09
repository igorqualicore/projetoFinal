import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { HomePage } from '../pages/HomePage';
import { userData } from '../fixtures/userData';

test.describe('Cadastro de Usuário', () => {
  test('Cadastro com sucesso', async ({ page }) => {
    const homePage = new HomePage(page);
    const registerPage = new RegisterPage(page);
    await homePage.navigateTo('/');
    await homePage.goToRegister();
    await registerPage.register(userData.newUser.name, userData.newUser.email, userData.newUser.password);
    const successMessage = await registerPage.getSuccessMessage();
    expect(successMessage).toContain('Registration successful');
  });
});
