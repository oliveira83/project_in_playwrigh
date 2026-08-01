import { test, expect } from '../fixtures/test.fixture';
import { users } from '../test-data/users';


test.beforeEach(async ({loginPage}) => {
    await loginPage.goto();
});

test('Fazer login com sucesso', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);
    await expect(inventoryPage.title).toHaveText('Products');
}); 

test('Fazer login com user e senha incorreto', async ({ loginPage }) => {
    await loginPage.login(users.wrong);
    await expect(loginPage.error).toContainText('Epic sadface: Username and password do not match any user in this service');
}); 

test('Fazer login com campos vazios', async ({ loginPage }) => {
    await loginPage.login(users.empty);
    await expect(loginPage.error).toContainText('Epic sadface: Username is required');
}); 
