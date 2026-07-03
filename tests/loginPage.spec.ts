import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
});

test('Fazer login com sucesso', async ({page}) => {
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
}); 

test('Fazer login com user e senha incorreto', async ({page}) => {
    await page.locator('#user-name').fill('teste');
    await page.locator('#password').fill('teste');
    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service')
}); 

test('Fazer login com campos vazios', async ({page}) => {
    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username is required')
}); 