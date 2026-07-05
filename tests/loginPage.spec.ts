import { test, expect } from '../fixtures/login.fixture';


test('Fazer login com sucesso', async ({ loginPage }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(loginPage.title).toHaveText('Products');
}); 

test('Fazer login com user e senha incorreto', async ({ loginPage }) => {
    await loginPage.login('wrong_user', 'wrong_pass');
    await expect(loginPage.error).toContainText('Epic sadface: Username and password do not match any user in this service');
}); 

test('Fazer login com campos vazios', async ({ loginPage }) => {
    await loginPage.login('', '');
    await expect(loginPage.error).toContainText('Epic sadface: Username is required');
}); 